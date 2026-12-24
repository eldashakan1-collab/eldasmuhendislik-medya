// node araclar/takvim_test.js <icerik.jsonl> <seriler.json> [degisiklik json: {"reels/s-montaj":{"haftalik":1}}] [ISO simdi]
const fs=require('fs'),h=fs.readFileSync(__dirname+'/../onay-takvimi/index.html','utf8');
const kod=h.slice(h.indexOf('/* TAKVIM-PLANLA başlangıç'),h.indexOf('/* TAKVIM-PLANLA bitiş'));
const api=new Function(kod+';return{planla,planImza,planAnahtar,gunNo}')();
const items=fs.readFileSync(process.argv[2],'utf8').split('\n').flatMap(l=>{try{const d=JSON.parse(l);return d.data&&d.data.tarih?[{_id:d.id,...d.data}]:[]}catch(e){return[]}});
let S=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));const deg=JSON.parse(process.argv[4]||'{}'),simdi=new Date(process.argv[5]||Date.now());
const eski=api.planImza(S);for(const k in deg){if(deg[k]===null)S=S.filter(x=>x.key!==k);else{const x=S.find(x=>x.key===k);x?Object.assign(x,deg[k]):S.push({key:k,akis:k.split('/')[0],aktif:true,tur:'',baslik:k,...deg[k]})}}
const yeni=api.planImza(S),D=new Set([...new Set([...Object.keys(eski),...Object.keys(yeni)])].filter(k=>eski[k]!==yeni[k]));
const p=api.planla({items,seriler:S,degisen:D,simdi});
const ad=id=>items.find(x=>x._id===id);
p.tasima.forEach(t=>console.log('TAŞI',ad(t.id).tarih,ad(t.id).saat,'→',t.tarih,t.saat,ad(t.id).tur,ad(t.id).baslik));p.pasif.forEach(i=>console.log('PASİF',i));p.bosluk.forEach(b=>console.log('BOŞ',b.tarih,b.saat,b.akis,b.tur,b.baslik));p.uyari.forEach(u=>console.log('UYARI',u));
// denetim: aynı akışta aynı gün iki içerik yok
const m=new Map(p.tasima.map(t=>[t.id,t])),c={};items.filter(i=>!p.pasif.includes(i._id)&&i.tarih>=simdi.toISOString().slice(0,10)).forEach(i=>{const t=(m.get(i._id)||i).tarih,k=api.planAnahtar(i).split('/')[0]+t;c[k]=(c[k]||0)+1});p.bosluk.forEach(b=>{const k=b.akis+b.tarih;c[k]=(c[k]||0)+1});
const cak=Object.entries(c).filter(x=>x[1]>1);console.log('ÇAKIŞMA:',cak.length?cak:'yok');if(process.env.JSON)console.log(JSON.stringify({imza:yeni,bosluk:p.bosluk}));
