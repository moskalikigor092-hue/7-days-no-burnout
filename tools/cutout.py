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
