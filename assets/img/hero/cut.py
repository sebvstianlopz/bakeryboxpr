import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, out = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H, W, _ = im.shape
# background model: quadratic surface fitted to a border band of pixels, per channel
yy, xx = np.mgrid[0:H, 0:W]; xs, ys = xx / W, yy / H
band = np.zeros((H, W), bool); b = 40
band[:b] = band[-b:] = True; band[:, :b] = band[:, -b:] = True
A = np.stack([np.ones_like(xs), xs, ys, xs*xs, ys*ys, xs*ys], -1)
bg = np.zeros_like(im)
for c in range(3):
    coef, *_ = np.linalg.lstsq(A[band], im[..., c][band], rcond=None)
    bg[..., c] = A @ coef
d = np.sqrt(((im - bg) ** 2).sum(-1))
print('bg corner', bg[5,5], 'bg centre', bg[H//2, W//2], 'd p50/p99 on band', np.percentile(d[band], [50, 99]))
t0, t1 = 10.0, 34.0
a = np.clip((d - t0) / (t1 - t0), 0, 1)
# solid core: fill holes inside the cake so glaze highlights never go see-through
core = ndi.binary_fill_holes(a > 0.6)
core = ndi.binary_opening(core, iterations=1)
a = np.where(core, 1.0, a)
a = ndi.gaussian_filter(a, 0.6)
a[a < 0.04] = 0
# colour decontamination: remove the cream that bled into soft edges
af = np.maximum(a[..., None], 1e-3)
fg = np.clip((im - (1 - af) * bg) / af, 0, 255)
fg = np.where(a[..., None] > 0.98, im, fg)
# split into pieces: two biggest components are the halves, the rest are crumbs
lab, n = ndi.label(a > 0.5)
sizes = ndi.sum(np.ones_like(lab), lab, range(1, n + 1))
order = np.argsort(sizes)[::-1] + 1
h1, h2 = order[0], order[1]
cx = lambda k: ndi.center_of_mass(lab == k)[1]
left, right = (h1, h2) if cx(h1) < cx(h2) else (h2, h1)
# give every soft-edge pixel the label of its nearest solid piece
_, (iy, ix) = ndi.distance_transform_edt(lab == 0, return_indices=True)
near = lab[iy, ix]
masks = {'left': near == left, 'right': near == right, 'crumbs': (near != left) & (near != right)}
ys_, xs_ = np.nonzero(a > 0.04)
pad = 24
y0, y1 = max(ys_.min() - pad, 0), min(ys_.max() + pad, H); x0, x1 = max(xs_.min() - pad, 0), min(xs_.max() + pad, W)
print('crop', x0, y0, x1, y1, 'size', x1 - x0, y1 - y0, 'pieces', n, 'half sizes', sizes[left-1], sizes[right-1])
for name, m in masks.items():
    rgba = np.dstack([fg, (a * m * 255)]).astype(np.uint8)[y0:y1, x0:x1]
    Image.fromarray(rgba, 'RGBA').save(f'{out}/{name}.png', optimize=True)
# where the halves' cut faces are, to know how far to close the gap
L = (near == left) & (a > .5); R = (near == right) & (a > .5)
rows = range(y0, y1)
gaps = [(np.nonzero(R[y])[0].min() - np.nonzero(L[y])[0].max()) for y in rows if L[y].any() and R[y].any()]
print('min gap between halves (px):', min(gaps), 'median', int(np.median(gaps)))
