# tests/validate_manifests.py

# License: Apache License 2.0
# Author: Muhammad Anan Osman

'''
Provides code-level testing evidence without pretending that 
the validator represents a full automated accessibility test.
'''

# Import necessary libraries
from pathlib import Path
import pandas as pd

# Define required paths and files

ROOT = Path(__file__).resolve().parents[1]
MANIFEST_DIR = ROOT / 'data' / 'manifests'
OUTPUT_TABLES_DIR = ROOT / 'outputs' / 'tables'

component_manifest_path = MANIFEST_DIR / 'component_manifest.csv'
semantic_pairs_path = MANIFEST_DIR / 'semantic_colour_pairs.csv'
redundant_cues_path = MANIFEST_DIR / 'redundant_cue_coding.csv'
audit_styles_path = OUTPUT_TABLES_DIR / 'audit_component_computed_styles.csv'

required_files = [
    component_manifest_path,
    semantic_pairs_path,
    redundant_cues_path,
    audit_styles_path,
]

for path in required_files:
    assert path.exists(), f'Missing required file: {path}'

components = pd.read_csv(component_manifest_path)
pairs = pd.read_csv(semantic_pairs_path)
cues = pd.read_csv(redundant_cues_path)
styles = pd.read_csv(audit_styles_path)

required_component_columns = { # Define required component columns
    'component_id', 'library', 'library_version', 'component_category',
    'variant', 'state', 'page_url', 'selector', 'screenshot_filename'
}
missing = required_component_columns - set(components.columns)
assert not missing, f'component_manifest.csv missing columns: {missing}'

# Uniqueness test
assert components['component_id'].is_unique, 'component_id values must be unique.'
assert pairs['pair_id'].is_unique, 'pair_id values must be unique.'
assert cues['pair_id'].is_unique, 'redundant cue pair_id values must be unique.'

component_ids = set(components['component_id'])
pair_component_ids = set(pairs['component_id'])
style_component_ids = set(styles['component_id'])
cue_pair_ids = set(cues['pair_id'])
pair_ids = set(pairs['pair_id'])

assert pair_component_ids <= component_ids, 'Some semantic pairs reference components not in component_manifest.csv.'
assert component_ids <= style_component_ids, 'Some final components were not captured in audit_component_computed_styles.csv.'
assert pair_ids == cue_pair_ids, 'redundant_cue_coding.csv must contain exactly one row for every semantic colour pair.'

assert len(components) == 26, f'Expected 26 final components, found {len(components)}.'
assert len(pairs) == 28, f'Expected 28 semantic colour pairs, found {len(pairs)}.'

allowed_binary = {'yes', 'no'}
for column in ['redundant_text', 'redundant_icon', 'redundant_shape_or_border']:
    bad = set(cues[column].dropna().astype(str).str.lower()) - allowed_binary
    assert not bad, f'{column} contains values outside yes/no: {bad}'

allowed_colour_dependence = {'yes', 'no', 'partial'}
bad_colour_dep = set(cues['meaning_depends_on_colour'].dropna().astype(str).str.lower()) - allowed_colour_dependence
assert not bad_colour_dep, f'meaning_depends_on_colour contains invalid values: {bad_colour_dep}'

print('Manifest validation passed:')
print(f'- components: {len(components)}')
print(f'- semantic colour pairs: {len(pairs)}')
print(f'- redundant cue rows: {len(cues)}')
print(f'- captured final style rows: {len(styles)}')
