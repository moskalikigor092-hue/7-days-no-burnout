# Скачивает фото предметов с Unsplash, вырезает фон (rembg) и сохраняет PNG/WebP с прозрачностью
import sys, io, urllib.request
from PIL import Image
from rembg import remove, new_session
sess = new_session("isnet-general-use")
for line in open("tools/objects.txt"):
    if not line.strip(): continue
    name, pid = line.split()
    url = f"https://images.unsplash.com/{pid}?w=1600&q=90&fm=jpg"
    raw = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})).read()
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    out = remove(im, session=sess, post_process_mask=True)
    bbox = out.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    out = out.crop(bbox)
    out.thumbnail((1000, 1000), Image.LANCZOS)
    out.save(f"img/obj/{name}.png", optimize=True)
    out.save(f"img/obj/{name}.webp", quality=88, method=6)
    print(name, out.size)

# экран телефона: фиолетово-персиковый градиент и надпись «ФОКУС 25:00»
import numpy as np
from PIL import ImageDraw, ImageFont
im = Image.open("img/obj/phone.png").convert("RGBA"); a = np.array(im).astype(float)
h, w = a.shape[:2]
mask = (a[..., 0] > 225) & (a[..., 1] > 225) & (a[..., 2] > 225) & (a[..., 3] > 200)
ys = np.linspace(0, 1, h)[:, None] * np.ones((1, w))
top = np.array([106, 61, 240]); bot = np.array([255, 178, 125])
grad = top[None, None, :] * (1 - ys[..., None]) + bot[None, None, :] * ys[..., None]
a[..., :3][mask] = grad[mask]
out = Image.fromarray(a.astype("uint8"), "RGBA"); d = ImageDraw.Draw(out)
f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", int(w * 0.13))
yy, xx = np.where(mask); cx = (xx.min() + xx.max()) / 2; cy = (yy.min() + yy.max()) / 2
for i, t in enumerate(["ФОКУС", "25:00"]):
    bb = d.textbbox((0, 0), t, font=f)
    d.text((cx - (bb[2] - bb[0]) / 2, cy - int(w * 0.2) + i * int(w * 0.22)), t, font=f, fill=(255, 255, 255, 255))
out.save("img/obj/phone.png", optimize=True); out.save("img/obj/phone.webp", quality=88, method=6)
