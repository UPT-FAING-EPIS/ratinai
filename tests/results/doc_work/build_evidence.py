from pathlib import Path
import json
import re
from PIL import Image, ImageDraw, ImageFont

root = Path(r'D:\CICLO 10\ratinai\tests\results\doc_work')
results = root.parent
font = ImageFont.truetype(r'C:\Windows\Fonts\consola.ttf', 20)
bold = ImageFont.truetype(r'C:\Windows\Fonts\consolab.ttf', 23)

def render(name, title, lines, note):
    lines = [re.sub(r'\x1b\[[0-9;]*m', '', x).rstrip() for x in lines]
    lines = [x[:104] for x in lines if x.strip()]
    height = 100 + len(lines) * 27 + 55
    canvas = Image.new('RGB', (1320, max(230, height)), '#101827')
    draw = ImageDraw.Draw(canvas)
    draw.text((32, 24), title, font=bold, fill='#ffffff')
    draw.line((32, 63, 1288, 63), fill='#526071', width=1)
    for n, line in enumerate(lines):
        color = '#8ee2ad' if ('OK (' in line or 'passed!' in line or 'PASS ' in line or 'Passing:' in line) else '#e7edf5'
        draw.text((35, 78 + n * 27), line, font=font, fill=color)
    draw.text((32, max(230, height) - 36), note, font=font, fill='#b7c7d9')
    path = root / name
    canvas.save(path, optimize=True)
    return path

for n in range(1, 14):
    rf = f'RF{n:02}'
    path = root / f'{rf}_unit.log'
    text = path.read_text(encoding='utf-8', errors='replace')
    chosen = [x for x in text.splitlines() if x.strip() and (x.startswith('PHPUnit') or x.startswith('Time:') or x.startswith('OK (') or x.startswith('PASS ') or x.startswith('Test Suites:') or x.startswith('Tests:') or x.startswith('Ran all test'))]
    render(f'{rf}_UT_evidencia.png', f'{rf}  Prueba unitaria', chosen, 'Fuente: salida CLI real, 21/11/2026')

path = root / 'RF06_cypress.log'
if path.exists():
    text = path.read_text(encoding='utf-8', errors='replace')
    chosen = [x.strip() for x in text.splitlines() if 'abre el detalle' in x or 'passing (' in x or 'All specs passed' in x or 'RF06_TestFuncional' in x or 'Failing:' in x]
    render('RF06_FT_evidencia.png', 'RF06  Prueba funcional Cypress', chosen[:9], 'Fuente: salida CLI real, 21/11/2026')

for n in [3, 4, 6, 7, 10]:
    rf = f'RF{n:02}'
    data = json.loads((results / f'2026-11-21_{rf}_smoke.json').read_text(encoding='utf-8-sig'))
    m = data['metrics']
    checks = m[f'{rf.lower()}_correcto']
    latency = m[f'{rf.lower()}_operacion_ms']['p(95)']
    lines = [
        f'Operaciones correctas: {checks["passes"]} de {checks["passes"] + checks["fails"]}',
        f'p95 de la operacion: {latency:.2f} ms',
        'Carga: 1 usuario virtual, 3 iteraciones',
        'Alcance: sondeo de humo, no ensayo de carga final',
    ]
    render(f'{rf}_PT_evidencia.png', f'{rf}  Resumen de k6', lines, 'Fuente: JSON exportado por k6, 21/11/2026')
