from pathlib import Path
import sys
from PIL import Image, ImageDraw

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(r'D:\CICLO 10\ratinai\tests\results\doc_work\rendered')
pages = sorted(root.glob('page-*.png'))
for start in range(0, len(pages), 12):
    subset = pages[start:start+12]
    sheet = Image.new('RGB', (1300, 1740), '#e5e5e5')
    draw = ImageDraw.Draw(sheet)
    for i, path in enumerate(subset):
        im = Image.open(path).convert('RGB')
        im.thumbnail((306, 390))
        x = (i % 4) * 325 + 9
        y = (i // 4) * 580 + 30
        sheet.paste(im, (x, y))
        draw.text((x, y-20), path.stem, fill='black')
    sheet.save(root / f'contact_{start//12+1}.png')
print(len(pages), 'pages', (len(pages)+11)//12, 'sheets')
