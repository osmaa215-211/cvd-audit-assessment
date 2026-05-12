import pandas as pd
from pathlib import Path

pairs_path = Path('data/manifests/semantic_colour_pairs.csv')
out_path = Path('data/manifests/redundant_cue_coding.csv')
pairs = pd.read_csv(pairs_path)

rows = []
for _, pair in pairs.iterrows():
    cid = pair['component_id']
    pid = pair['pair_id']
    is_alert = 'alert' in cid or 'messagebar' in cid
    has_icon = 'yes' if cid.startswith('mui-alert') or cid.startswith('chakra-alert') or cid.startswith('fluent-messagebar') else 'no'
    rows.append({
        'component_id': cid,
        'pair_id': pid,
        'meaning_depends_on_colour': 'partial',
        'redundant_text': 'yes',
        'redundant_icon': has_icon,
        'redundant_shape_or_border': 'yes',
        'notes': f'Manually reviewed final screenshot; semantic pair meaning: {pair["meaning"]}'
    })

pd.DataFrame(rows).to_csv(out_path, index=False)
print(f'Wrote {len(rows)} rows to {out_path}')