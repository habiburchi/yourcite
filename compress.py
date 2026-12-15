from PIL import Image
from pathlib import Path

keep = """1c8b43c3b755df49 91f80302bca80cb8 959ae0ae9938b176 7ab367f07bdcc652
bf94ef99937cc290 c57db92a6c6d23fa 89be6667e116bfbb f6c33b6b9dd2f2ab
8b3a29fe5e1555eb 8a571c08a6808be9 f8e289f92d81a739 fe2957305effae4b
4407afd4d601c6a0 bbf69a51fbb12266 bf0cb91f5142c1c8 f06dff1a3c2d64b6""".split()

for name in keep:
    p = Path("public/assets") / f"{name}.png"
    im = Image.open(p)
    im.thumbnail((1200, 1200), Image.LANCZOS)
    im.save(p, optimize=True)
    print(name, p.stat().st_size // 1024, "KB")