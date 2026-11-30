from pathlib import Path
root=Path(__file__).resolve().parents[1]
template=(root/'src/page.template.html').read_text(encoding='utf-8')
engine=(root/'src/engine.js').read_text(encoding='utf-8')
demo=(root/'data/demo.json').read_text(encoding='utf-8')
(root/'index.html').write_text(template.replace('/*ENGINE*/',engine).replace('/*DEMO*/',demo.replace('<','\\u003c')),encoding='utf-8')
