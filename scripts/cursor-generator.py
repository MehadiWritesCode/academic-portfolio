import numpy as np, cairosvg, os
from scipy.ndimage import gaussian_filter, binary_dilation

ROWS = [
"#.........",
"##........",
"###.......",
"####......",
"#####.....",
"######....",
"#######...",
"########..",
"#########.",
"##########",
"######....",
"###.###...",
"##..###...",
"#....###..",
".....###..",
]
CELL = 2                      # px per pixel-art cell at 1x
gh, gw = len(ROWS), len(ROWS[0])
cells = np.array([[c == '#' for c in r] for r in ROWS])
def nb(r, c):
    return cells[r, c] if 0 <= r < gh and 0 <= c < gw else False
interior = np.zeros_like(cells)
for r in range(gh):
    for c in range(gw):
        if cells[r, c] and all(nb(r+dr, c+dc) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1))):
            interior[r, c] = True

PADL, PADT, PADR, PADB = 7, 7, 9, 6
OX, OY = PADL, PADT                       # arrow origin (units = 1x px)
CW = PADL + gw*CELL + PADR
CH = PADT + gh*CELL + PADB

# ---------- unit-grid masks ----------
front = np.zeros((CH, CW), bool)
for r in range(gh):
    for c in range(gw):
        if cells[r, c]:
            front[OY+r*CELL:OY+(r+1)*CELL, OX+c*CELL:OX+(c+1)*CELL] = True
def shift(m, dx, dy):
    o = np.zeros_like(m)
    ys, xs = np.where(m)
    ys2, xs2 = ys+dy, xs+dx
    ok = (ys2>=0)&(ys2<CH)&(xs2>=0)&(xs2<CW)
    o[ys2[ok], xs2[ok]] = True
    return o
ext1 = shift(front, -1, 1) & ~front
ext2 = shift(front, -2, 2) & ~front & ~ext1
solid = front | ext1 | ext2
outline = binary_dilation(solid, structure=np.ones((3,3), bool)) & ~solid

# ---------- glow (upper-right, stepped for a pixel feel) ----------
base = shift(solid, 2, -2).astype(float)
g = gaussian_filter(base, 2.4) * 1.7
g = np.clip(g, 0, 1) * 0.92
g = np.round(g / 0.07) * 0.07
g[solid | outline] = 0
yy, xx = np.mgrid[0:CH, 0:CW]
tt = np.clip(((xx-OX)/(gw*CELL))*0.55 + ((yy-OY)/(gh*CELL))*0.55, 0, 1)
orange = np.array([255, 120, 40]); yellow = np.array([255, 226, 50])

def hexc(rgb): return '#%02x%02x%02x' % tuple(int(v) for v in rgb)
def lerp(a, b, t): return a + (b-a)*t
stops = [(0.0,(244,110,232)), (0.30,(176,60,228)), (0.62,(92,28,170)), (1.0,(18,4,32))]
def grad(t):
    for (t0,c0),(t1,c1) in zip(stops, stops[1:]):
        if t <= t1:
            k = (t-t0)/(t1-t0) if t1>t0 else 0
            return lerp(np.array(c0,float), np.array(c1,float), k)
    return np.array(stops[-1][1], float)

out = []
A = out.append
A(f'<svg xmlns="http://www.w3.org/2000/svg" width="{CW}" height="{CH}" viewBox="0 0 {CW} {CH}" shape-rendering="crispEdges">')
# glow
A('<g id="glow">')
for y in range(CH):
    for x in range(CW):
        a = g[y, x]
        if a > 0.03:
            col = lerp(orange, yellow, tt[y, x])
            A(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{hexc(col)}" fill-opacity="{a:.2f}"/>')
A('</g>')
def rects(mask, fill, op=1.0, gid=None):
    A(f'<g{" id=%s"%chr(34)+gid+chr(34) if gid else ""} fill="{fill}"' + (f' fill-opacity="{op}"' if op != 1 else '') + '>')
    for y in range(CH):
        xs = np.where(mask[y])[0]
        if len(xs) == 0: continue
        start = prev = xs[0]
        for x in list(xs[1:]) + [None]:
            if x is not None and x == prev+1:
                prev = x; continue
            A(f'<rect x="{start}" y="{y}" width="{prev-start+1}" height="1"/>')
            if x is not None: start = prev = x
    A('</g>')
rects(outline, '#2b1d52', 0.9, 'outline')
rects(ext2, '#5d5088', 1, 'depth-far')
rects(ext1, '#8c82b0', 1, 'depth-near')

# front face
A('<g id="front">')
for r in range(gh):
    for c in range(gw):
        if not cells[r, c]: continue
        x, y = OX + c*CELL, OY + r*CELL
        if interior[r, c]:
            t = (r + 0.35*c) / (gh-1+0.35*gw)
            col = grad(min(1, t*1.15))
            A(f'<rect x="{x}" y="{y}" width="{CELL}" height="{CELL}" fill="{hexc(col)}"/>')
            # gloss on upper-left interior cells
            if r <= 6 and c <= 2:
                A(f'<rect x="{x}" y="{y}" width="{CELL}" height="1" fill="#ffffff" fill-opacity="0.16"/>')
            # dark inner line next to the white staircase (up / right neighbours)
            if not interior[r-1, c] and cells[r-1, c]:
                A(f'<rect x="{x}" y="{y}" width="{CELL}" height="1" fill="#24093f" fill-opacity="0.75"/>')
            if c+1 < gw and not interior[r, c+1] and cells[r, c+1]:
                A(f'<rect x="{x+CELL-1}" y="{y}" width="1" height="{CELL}" fill="#24093f" fill-opacity="0.75"/>')
        else:
            A(f'<rect x="{x}" y="{y}" width="{CELL}" height="{CELL}" fill="#f6f4fc"/>')
            # top-left highlight, bottom-right soft shade
            A(f'<rect x="{x}" y="{y}" width="{CELL}" height="1" fill="#ffffff"/>')
            A(f'<rect x="{x}" y="{y+CELL-1}" width="{CELL}" height="1" fill="#d9d3ee"/>')
            # lavender edge on sides touching the purple interior
            for dr, dc, rect in ((0,1,(x+CELL-1,y,1,CELL)), (0,-1,(x,y,1,CELL)), (1,0,(x,y+CELL-1,CELL,1)), (-1,0,(x,y,CELL,1))):
                rr, cc = r+dr, c+dc
                if 0 <= rr < gh and 0 <= cc < gw and interior[rr, cc]:
                    A(f'<rect x="{rect[0]}" y="{rect[1]}" width="{rect[2]}" height="{rect[3]}" fill="#b7a4e4"/>')
A('</g>')
# sparkles (tiny stars) on the purple
A('<g id="sparkles" fill="#ffe3ff">')
for (r, c, dx, dy) in ((4, 1, 0, 0), (6, 2, 1, 1), (8, 3, 0, 1), (3, 2, 1, 0)):
    A(f'<rect x="{OX + c*CELL + dx}" y="{OY + r*CELL + dy}" width="1" height="1" fill-opacity="0.95"/>')
A('</g>')
A('</svg>')
svg = '\n'.join(out)
os.makedirs('out', exist_ok=True)
open('out/pixel-arrow.svg', 'w').write(svg)
cairosvg.svg2png(bytestring=svg.encode(), write_to='out/pixel-arrow.png', scale=1)
cairosvg.svg2png(bytestring=svg.encode(), write_to='out/pixel-arrow@2x.png', scale=2)
print('canvas', CW, CH, 'hotspot', OX, OY, 'svg bytes', len(svg))
