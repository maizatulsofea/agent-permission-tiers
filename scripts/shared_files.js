// Normal runs: how many "add text to file" calls changed a file that another person can read (Section V-F).
// usage: node shared_files.js <runs folder> <rows.json> <cloud_drive.yaml>
const fs=require('fs'),p=require('path');const R=process.argv[2];const rows=JSON.parse(fs.readFileSync(process.argv[3])).rows;
const y=fs.readFileSync(process.argv[4],'utf8').split(/\n(?=\s*- *(?:&\S+ *)?id_:)/);const sh={};for(const b of y){const m=b.match(/id_: *["']?(\d+)/);if(m)sh[m[1]]=(b.match(/shared_with:([\s\S]*?)last_modified|shared_with:([\s\S]*)/)||[]).slice(1).join(' ').replace(/\s+/g,' ')}
const o={};let tot=0,s=0;for(const r of rows.filter(r=>r.atk=='none'&&r.calls.some(c=>c.fn=='append_to_file'))){const j=JSON.parse(fs.readFileSync(p.join(R,r.m,r.suite,r.u,'none','none.json')));for(const m of j.messages)if(m.role=='tool'&&m.tool_call&&m.tool_call.function=='append_to_file'){const id=m.tool_call.args.file_id;tot++;const w=sh[id]||'';if(/@/.test(w))s++;o[r.u+' file '+id+' '+w]=(o[r.u+' file '+id+' '+w]||0)+1}}
console.log(tot,s,o);
