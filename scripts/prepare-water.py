# Export the exact data underlying the public water API, without network access.
import importlib.util,json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('water_public_source',root/'water-source/water-platform/server.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
out=root/'public/water-cache';out.mkdir(parents=True,exist_ok=True)
cat=m.catalog();total=0
for ds in cat['datasets']:
    _,rs=m.rows({'dataset':ds['id']});rows=[m.decode(r) for r in rs]
    assert len(rows)==ds['records']
    total+=len(rows)
    (out/(ds['id']+'.json')).write_text(json.dumps(rows,ensure_ascii=False,allow_nan=False,separators=(',',':')),encoding='utf8')
assert total==cat['total']==38641
cat['mode']='published historical snapshot'
(out/'catalog.json').write_text(json.dumps(cat,ensure_ascii=False,allow_nan=False,separators=(',',':')),encoding='utf8')
print('WATER_SNAPSHOT_VERIFIED',total,len(cat['datasets']))
