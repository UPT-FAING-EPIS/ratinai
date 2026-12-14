from pathlib import Path
from docx import Document
from PIL import Image, ImageDraw
from io import BytesIO

root = Path(r'C:\Users\Gabriela\Downloads')
out = Path(r'D:\CICLO 10\ratinai\tests\results\doc_work')
out.mkdir(parents=True, exist_ok=True)
files = {
    'rf02': root / 'Casos de Prueba - UT02 - FT02- AT02.docx',
    'rf06': root / 'Casos de Prueba - UT06 - FT06- AT06.docx',
    'rf07': root / 'Casos de Prueba - UT07 - FT07- AT07.docx',
    'rf08': root / 'Casos de Prueba - UT08 - FT08- AT08.docx',
}
for key, path in files.items():
    d = Document(path)
    pictures = []
    for i, (rid, rel) in enumerate(d.part.rels.items()):
        if 'image' not in rel.reltype:
            continue
        try:
            im = Image.open(BytesIO(rel.target_part.blob)).convert('RGB')
        except Exception:
            continue
        dest = out / f'{key}_{i:02}.png'
        im.save(dest)
        pictures.append((i, im, dest))
    w, h = 1600, ((len(pictures) + 3) // 4) * 290
    sheet = Image.new('RGB', (w, h), 'white')
    draw = ImageDraw.Draw(sheet)
    for n, (i, im, dest) in enumerate(pictures):
        thumb = im.copy()
        thumb.thumbnail((375, 250))
        x = (n % 4) * 400 + 12
        y = (n // 4) * 290 + 25
        sheet.paste(thumb, (x, y))
        draw.text((x, y - 18), f'{dest.name} {im.size}', fill='black')
    sheet.save(out / f'{key}_contact.png')
    print(key, len(pictures), [(p[2].name, p[1].size) for p in pictures])
