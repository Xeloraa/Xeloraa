"""Generate the little Lissajous drawing used in the profile README."""
from math import sin, pi
from pathlib import Path

def curve(a, b, phase):
    points = []
    for i in range(721):
        t = 2 * pi * i / 720
        x = 120 + 90 * sin(a * t + phase)
        y = 76 + 55 * sin(b * t)
        points.append(f"{x:.2f},{y:.2f}")
    return "M" + " L".join(points)

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 164" width="240" height="164" role="img">
<title>Lissajous curve, frequency ratio 3:2</title>
<g stroke="#87939c" stroke-width=".65" opacity=".45" fill="none">
<path d="M20 76H220 M120 12V140" stroke-dasharray="2 4"/>
<rect x="30" y="21" width="180" height="110" rx="0" stroke-dasharray="1 5"/>
</g>
<path d="{curve(3, 2, pi/4)}" fill="none" stroke="#a47b91" stroke-width="1.35" stroke-linejoin="round"/>
<g fill="#87939c" font-family="monospace" font-size="9"><text x="30" y="151">3:2</text><text x="210" y="151" text-anchor="end">phase = π/4</text></g>
</svg>
'''
target = Path(__file__).resolve().parent.parent / "assets" / "curve.svg"
target.parent.mkdir(parents=True, exist_ok=True)
target.write_text(svg, encoding="utf-8")
