// Despacho de piezas: varias listas de troquelados, paletas, pendientes y Packing List (Excel).
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){console.warn('LS',e);return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------- idioma ---------- */
const EN={'Despacho':'Shipping','Despacho de piezas':'Piece shipping',
 'Carga las listas de troquelados de los proyectos y escanea los QR de las piezas con la cámara o con la pistola.':'Load the projects\' stamp lists and scan the piece QR codes with the camera or the scanner gun.',
 'Cargar listas de troquelados (Excel)':'Load stamp lists (Excel)','Puedes elegir varios Excel a la vez (uno por proyecto). Quedan guardados en este teléfono.':'You can pick several Excel files at once (one per project). They stay saved on this phone.',
 'Instalar app en este teléfono':'Install app on this phone','En iPhone/iPad: toca Compartir (cuadro con flecha) → «Agregar a inicio».':'On iPhone/iPad: tap Share (box with arrow) → «Add to Home Screen».',
 'Paleta actual':'Current pallet','Nueva paleta':'New pallet','Número de paleta':'Pallet number','Tipo de bulto':'Package type','Peso bruto (lb)':'Gross weight (lb)',
 'Largo (in)':'Length (in)','Ancho (in)':'Width (in)','Alto (in)':'Height (in)','Pistola o código (Enter)':'Scanner gun or code (Enter)',
 'Escanear con cámara':'Scan with camera','Agregar pieza extra':'Add extra piece','Piezas escaneadas':'Pieces scanned','Faltan por escanear':'Left to scan','Líneas completas':'Lines complete','Peso (lb)':'Weight (lb)',
 'Deshacer último':'Undo last','Excel de despacho del proyecto':'Project shipping Excel','Compartir o guardar Excel':'Share or save Excel','Abrir Excel':'Open Excel',
 'Si no aparece en Descargas, usa «Compartir o guardar Excel» para mandarlo por correo, Teams o WhatsApp, o guardarlo en Archivos o Drive.':'If it doesn\'t show in Downloads, use «Share or save Excel» to send it by email, Teams or WhatsApp, or save it to Files or Drive.',
 'Pendientes por escanear':'Pending to scan','Buscar troquel, marca o descripción':'Search stamp, mark or description','Escaneos de la paleta':'Pallet scans','Paletas':'Pallets','Packing List':'Packing List',
 'Nuevo Packing List':'New Packing List','El PL queda abierto: puedes seguir agregando paletas y piezas y volver a generarlo (Rev 1, Rev 2…). Al cerrarlo ya no se le agrega nada.':'The PL stays open: you can keep adding pallets and pieces and generate it again (Rev 1, Rev 2…). Once closed nothing else is added.',
 'PL cerrados':'Closed PLs','Todo se guarda en este teléfono.':'Everything is saved on this phone.','Cerrar cámara':'Close camera','De la lista':'From the list','Manual':'Manual',
 'Material (troquel o código)':'Material (stamp or code)','Proyecto':'Project','Descripción':'Description','Cantidad':'Quantity','Unidad':'Unit','Peso c/u (lb)':'Weight each (lb)','Agregar a la paleta':'Add to pallet','Cerrar':'Close',
 'OK':'OK','Ya se despacharon todas':'All already shipped','No está en la lista':'Not in the list','Esta pieza ya se escaneó':'This piece was already scanned','de':'of','en':'in',
 'Esta pieza es del proyecto':'This piece belongs to project','carga su lista de troquelados':'load its stamp list','Agregada a mano':'Added by hand','Pieza manual':'Manual piece',
 'No se encontró una lista de troquelados en':'No stamp list found in','No se pudo abrir la cámara.':'Could not open the camera.',
 'líneas':'lines','línea':'line','piezas':'pieces','faltan':'left','Paleta':'Pallet','Total despachado':'Total shipped','Total paleta':'Pallet total',
 'Escanea este QR para ver la lista completa de la paleta.':'Scan this QR to see the full pallet list.','Ver lista de la paleta':'See pallet list','Compartir QR':'Share QR',
 'Tocar otra vez para quitar':'Tap again to remove','Tocar otra vez para borrar':'Tap again to delete','Borrar paleta':'Delete pallet','Listas cargadas':'Lists loaded',
 'Esta paleta está en un PL cerrado. Elige o crea otra paleta.':'This pallet is in a closed PL. Choose or create another pallet.',
 'Este PL es de un solo proyecto':'This PL is single-project','y la pieza es de':'and the piece is from','La paleta tiene piezas de otro proyecto.':'The pallet has pieces from another project.',
 'Sin paletas todavía.':'No pallets yet.','sin PL':'no PL','Abierto':'Open','Cerrado':'Closed','No. de PL':'PL No.','Fecha del PL':'PL date','Origen':'Origin','Destino':'Destination','Estatus':'Status',
 'Collection date':'Collection date','Tránsito':'Transit','ETD':'ETD','ETA':'ETA','PO':'PO','BOL':'BOL','Booking':'Booking','Proyectos':'Projects','Varios proyectos':'Several projects','Un proyecto':'One project',
 'Paletas de este PL':'Pallets in this PL','Generar PL (Excel)':'Generate PL (Excel)','Cerrar PL':'Close PL','Reabrir':'Reopen','Descargar':'Download','Borrar PL':'Delete PL',
 'Generado':'Generated','Aún no se genera':'Not generated yet','cambios desde la última versión':'changes since the last version','en otro PL':'in another PL','vacía':'empty',
 'Elige al menos una paleta con piezas.':'Choose at least one pallet with pieces.','Excel listo':'Excel ready','Lista':'List','DESPACHO':'SHIPPING','Resumen':'Summary',
 'FECHA':'DATE','HORA':'TIME','ESTADO':'STATUS','QR':'QR','DIBUJO':'DRAWING','NO. PALETA':'PALLET NO.','HOJA':'SHEET','DESPACHADO':'SHIPPED','PENDIENTE':'PENDING',
 'Nada pendiente.':'Nothing pending.','Sin resultados.':'No results.','Carga primero la lista de troquelados.':'Load the stamp list first.','Escribe la descripción.':'Type the description.',
 'proyecto':'project','Proyecto actual':'Current project','paleta':'pallet','Archivo':'File','Reemplazada':'Replaced','Cargada':'Loaded',
};
let lang=(()=>{try{const q=new URLSearchParams(location.search).get('lang');if(q)return q==='en'?'en':'es';return localStorage.getItem('lang')==='en'?'en':'es'}catch(e){return 'es'}})();
const t=s=>lang==='en'&&EN[s]!=null?EN[s]:s;
function paintLang(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===lang)));document.title=t('Despacho');
  $('pendQ').placeholder=t('Buscar troquel, marca o descripción'); $('exQ').placeholder=t('Buscar troquel, marca o descripción'); fillTypes(); render();}
document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem('lang',lang)}catch(e){}paintLang();});

/* ---------- estado ---------- */
const tok=s=>String(s??'').trim().replace(/[^A-Za-z0-9._~-]+/g,'_');
const up=s=>tok(s).toUpperCase();
const K={lists:'d2:lists',scans:'d2:scans',pals:'d2:pals',pls:'d2:pls',cur:'d2:cur'};
let LISTS=LS.get(K.lists)||{};        // key → {key,project,name,file,headers,lines:[{sheet,unit,v,mk,st,pz,pi,pn,qty,wt,sa,img,small}]}
let S=LS.get(K.scans)||[];             // [{id,ts,key,code,li,status,pal,n,man?}]
let PALS=LS.get(K.pals)||[];           // [{id,no,type,L,W,H,gross,ts}]
let PLS=LS.get(K.pls)||[];             // [{id,no,date,orig,dest,est,coll,tran,etd,eta,po,bol,book,multi,key,pals,state,rev,gen,nw,sig,genAt}]
let CUR=LS.get(K.cur)||{key:'',pal:''};
const IMGS={};                         // key → Map(imgId → {ext,b64,cx,cy})
const saveS=()=>LS.set(K.scans,S), savePals=()=>LS.set(K.pals,PALS), savePLs=()=>LS.set(K.pls,PLS), saveCur=()=>LS.set(K.cur,CUR);
function saveLists(){ if(!LS.set(K.lists,LISTS)) show('bad','No hay espacio para guardar las listas en este teléfono. Quita una lista que ya no uses.'); }
const L=()=>LISTS[CUR.key]||null;
const keys=()=>Object.keys(LISTS).sort();

/* ---------- IndexedDB (dibujos) ---------- */
const IDB={db:null,open(){ return this.db||(this.db=new Promise((ok,ko)=>{ try{ const r=indexedDB.open('despacho',1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>ok(r.result); r.onerror=()=>ko(r.error); }catch(e){ ko(e); } })); },
  async put(k,v){ try{ const d=await this.open(); await new Promise((ok,ko)=>{ const tx=d.transaction('kv','readwrite'); tx.objectStore('kv').put(v,k); tx.oncomplete=ok; tx.onerror=()=>ko(tx.error); }); }catch(e){ console.warn('idb',e); } },
  async get(k){ try{ const d=await this.open(); return await new Promise((ok,ko)=>{ const r=d.transaction('kv').objectStore('kv').get(k); r.onsuccess=()=>ok(r.result); r.onerror=()=>ko(r.error); }); }catch(e){ return null; } },
  async del(k){ try{ const d=await this.open(); await new Promise(ok=>{ const tx=d.transaction('kv','readwrite'); tx.objectStore('kv').delete(k); tx.oncomplete=ok; tx.onerror=ok; }); }catch(e){} } };

/* ---------- pasar los datos de la versión anterior (una sola lista) ---------- */
(async function migrate(){
  const old=LS.get('desp:list'); if(!old||Object.keys(LISTS).length) return;
  const key=up(old.project||old.name||'PROYECTO');
  old.lines.forEach(l=>{ l.unit=l.unit||''; l.pz=l.pz||''; l.small=false; });
  LISTS[key]={key,project:old.project||key,name:old.name||'',file:old.file||'',headers:old.headers,lines:old.lines};
  const byNo=new Map(); (LS.get('desp:scans')||[]).forEach(s=>{ const no=String(s.truck||'1'); if(!byNo.has(no)){ const p={id:uid(),no,type:'Pallet / Skid',L:'',W:'',H:'',gross:'',ts:s.ts}; byNo.set(no,p); PALS.push(p); }
    S.push({id:uid(),ts:s.ts,key,code:s.code,li:s.li,status:s.status==='bad-proj'?'nolist':s.status,pal:byNo.get(no).id,n:1}); });
  CUR={key,pal:PALS.length?PALS[PALS.length-1].id:''};
  saveLists(); saveS(); savePals(); saveCur();
  const im=await IDB.get('imgs'); if(im) await IDB.put('imgs:'+key,im);
  LS.del('desp:list'); LS.del('desp:scans'); LS.del('desp:truck'); render();
})();

/* ---------- leer Excel de troquelados (por pestañas o en una sola pestaña con bloques) ---------- */
const HDR=[['stamp',/^(STAMP|TROQUEL|SPOOL)/],['sno',/^(S\.?\s*NO|NO\.?$|#)/],['mark',/^(MARK|MARCA|PIEZA|PIECE)/],['qty',/^(QTY|CANT)/],['desc',/^(DESCRIP)/],
  ['tipo2',/^(SIMPLE|WELDED|COMPU)/],['tipo',/^(TIPO|TYPE)$/],['coat',/^(COATING|GRADE|RECUBR)/],['len',/^(LENGTH|LARGO|LONG)/],['wt',/^(WEIGHT|PESO)/],['sa',/^(SURFACE|SUPERF)/],['dwg',/^(DRAWING|DIBUJO|PLANO|QR)/]];
const kind0=h=>{const u=String(h||'').trim().toUpperCase();for(const [k,re] of HDR) if(re.test(u)) return k;return null;};
// en la lista nueva hay «PIEZA» (1 de 4) y «MARK»: la que dice MARK/MARCA es la marca y PIEZA es el número de pieza
function rowKinds(r){ const ks=r.map(kind0); const marks=ks.map((k,i)=>k==='mark'?i:-1).filter(i=>i>=0);
  if(marks.length>1){ const real=marks.find(i=>/^(MARK|MARCA)/i.test(String(r[i]).trim())); marks.forEach(i=>{ if(i!==real) ks[i]='pz'; }); } return ks; }
const kind=h=>{ const k=kind0(h); return k; };
function colIdx(ref){const m=/^([A-Z]+)/.exec(ref);let n=0;for(const c of m[1]) n=n*26+c.charCodeAt(0)-64;return n-1;}
const tags=(doc,n)=>Array.from(doc.getElementsByTagNameNS('*',n));
async function readXlsx(buf){ const IMGF=new Map();
  const z=await JSZip.loadAsync(buf), P=new DOMParser(), xml=async p=>{const f=z.file(p);return f?P.parseFromString(await f.async('string'),'application/xml'):null;};
  const sst=[]; const ss=await xml('xl/sharedStrings.xml'); if(ss) tags(ss,'si').forEach(si=>sst.push(tags(si,'t').map(x=>x.textContent).join('')));
  const wb=await xml('xl/workbook.xml'), rel=await xml('xl/_rels/workbook.xml.rels'), R={};
  tags(rel,'Relationship').forEach(r=>R[r.getAttribute('Id')]=r.getAttribute('Target'));
  const out=[];
  for(const s of tags(wb,'sheet')){
    const rid=s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||s.getAttribute('r:id');
    let tg=R[rid]||''; tg=tg.replace(/^\/?xl\//,'').replace(/^\//,''); const d=await xml('xl/'+tg); if(!d) continue;
    const rows=[]; let rseq=0; tags(d,'row').forEach(r=>{const ri=r.getAttribute('r')?+r.getAttribute('r')-1:rseq; rseq=ri+1; const row=rows[ri]=[];
      let seq=0; tags(r,'c').forEach(c=>{const ty=c.getAttribute('t'), v=tags(c,'v')[0], rr=c.getAttribute('r'), ci=rr?colIdx(rr):seq; seq=ci+1; let val='';
        if(ty==='s') val=v?sst[+v.textContent]??'':''; else if(ty==='inlineStr') val=tags(c,'t').map(x=>x.textContent).join(''); else if(ty==='b') val=v&&v.textContent==='1';
        else if(ty==='str'||ty==='e') val=v?v.textContent:''; else val=v?(isNaN(+v.textContent)?v.textContent:+v.textContent):'';
        row[ci]=val;});});
    const pics=[]; try{ const sp='xl/'+tg, sr=await xml(sp.replace(/([^/]+)$/,'_rels/$1.rels'));
      if(sr) for(const rr of tags(sr,'Relationship')){ if(!/drawing$/.test(rr.getAttribute('Type'))) continue;
        const dp=new URL(rr.getAttribute('Target'),'http://x/'+sp).pathname.slice(1), dd=await xml(dp), dr=await xml(dp.replace(/([^/]+)$/,'_rels/$1.rels')); if(!dd||!dr) continue; const M={};
        tags(dr,'Relationship').forEach(x=>M[x.getAttribute('Id')]=new URL(x.getAttribute('Target'),'http://x/'+dp).pathname.slice(1));
        for(const an of [...tags(dd,'oneCellAnchor'),...tags(dd,'twoCellAnchor')]){ const fr=tags(an,'from')[0], bl=tags(an,'blip')[0], ex=tags(an,'ext')[0]; if(!fr||!bl) continue;
          const emb=bl.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','embed')||bl.getAttribute('r:embed'), mp=M[emb]; if(!mp||!z.file(mp)) continue;
          pics.push({row:+tags(fr,'row')[0].textContent,col:+tags(fr,'col')[0].textContent,path:mp,cx:ex?+ex.getAttribute('cx'):0,cy:ex?+ex.getAttribute('cy'):0}); } } }catch(e){ console.warn('dibujos',e); }
    out.push({name:s.getAttribute('name'),rows,pics});}
  return {sheets:out,img:async p=>{ if(!IMGF.has(p)) IMGF.set(p,await z.file(p).async('base64')); return IMGF.get(p); }};}
async function parseList(book,file){
  const IMG=new Map(); let project='',name='',headers=null; const lines=[];
  for(const sh of book.sheets){
    // código y nombre: título «US.069.1 Steam Turbine — LISTA DE TROQUELADOS» o «US.069.1   W8X10»
    sh.rows.slice(0,4).forEach(r=>(r||[]).forEach(v=>{ const s=String(v??'').trim(); if(!s) return;
      const n=/^(\S+)\s+(.*?)\s*[—-]\s*(LISTA DE TROQUELADOS|STAMP LIST)/i.exec(s); if(n&&!project){ project=n[1]; name=n[2].trim(); return; }
      const m=/^(US\.?\d{3}\S*)/i.exec(s); if(m&&!project) project=m[1]; }));
    let map=null, ks=null, unit='', title='';
    for(let i=0;i<sh.rows.length;i++){ const r=sh.rows[i]||[];
      const rk=rowKinds(r);
      if(rk.includes('mark')&&rk.includes('stamp')){ map=r; ks=rk;
        // el título del bloque va justo arriba: «US.069.1   U1 · W8X10»
        const tr=sh.rows[i-1]||[]; title=String(tr.find(x=>x!==''&&x!=null)??'').trim().replace(/^\S+\s{2,}/,''); const um=/^(.+?)\s·\s/.exec(title); unit=um?um[1].trim():'';
        if(!headers) headers=[]; map.forEach((h,ci)=>{ const k=ks[ci]; if(!String(h??'').trim()||!k||k==='dwg') return; const hh=String(h).trim(); if(!headers.some(x=>x.k===k)) headers.push({h:hh,k}); });
        continue; }
      if(!map) continue;
      const g=k=>{ const ci=ks.indexOf(k); return ci>=0?r[ci]:''; };
      const mk=g('mark'); if(mk===''||mk==null) continue;
      if(r.some(c=>/^\s*TOTAL\b/i.test(String(c??'')))) continue;
      const v={}; ks.forEach((k,ci)=>{ if(k&&k!=='dwg') v[k]=r[ci]??''; });
      const dc=ks.findIndex((k,ci)=>k==='dwg'&&/^(DRAWING|DIBUJO|PLANO)/i.test(String(map[ci]||'').trim())), pc=(sh.pics||[]).find(x=>x.row===i&&(dc<0?true:x.col===dc));
      let img=null; if(pc){ img='i'+IMG.size; IMG.set(img,{ext:/\.jpe?g$/i.test(pc.path)?'jpeg':'png',b64:await book.img(pc.path),cx:pc.cx||800100,cy:pc.cy||457200}); }
      const q=+g('qty'), pz=String(g('pz')??'').trim(), pm=/^(\d+)\s*(?:de|of|\/)\s*(\d+)$/i.exec(pz);
      lines.push({sheet:title||sh.name,unit,v,mk:up(mk),st:up(g('stamp')),pz,pi:pm?+pm[1]:0,pn:pm?+pm[2]:0,qty:isFinite(q)&&q>0?q:1,wt:+g('wt')||0,sa:+g('sa')||0,img,small:pz==='—'||pz==='-'});
    }
  }
  if(!lines.length) return null;
  if(!project) project=String(file||'').replace(/\.[^.]+$/,'');
  return {list:{key:up(project),project,name,file,headers:(headers||[]).map(x=>x.h),hk:(headers||[]).map(x=>x.k),lines},IMG};}
$('file').onchange=async e=>{ const fs=[...e.target.files]; e.target.value=''; if(!fs.length) return; const done=[], bad=[];
  for(const f of fs){ try{ const r=await parseList(await readXlsx(await f.arrayBuffer()),f.name); if(!r){ bad.push(f.name); continue; }
      const k=r.list.key, was=!!LISTS[k]; LISTS[k]=r.list; IMGS[k]=r.IMG; await IDB.put('imgs:'+k,[...r.IMG.entries()]); relink(k); done.push(`${r.list.project} (${t(was?'Reemplazada':'Cargada')})`); CUR.key=k;
    }catch(err){ console.error(err); bad.push(f.name+': '+(err.message||err)); } }
  saveLists(); saveCur(); render();
  if(bad.length) show('bad',t('No se encontró una lista de troquelados en')+': '+bad.join(' · ')+(done.length?' — '+t('Listas cargadas')+': '+done.join(', '):''));
  else show('ok',t('Listas cargadas')+': '+done.join(', ')); $('gun').focus(); };
// al recargar una lista, los escaneos de ese proyecto se vuelven a ubicar en sus líneas
function relink(k){ S.forEach(s=>{ if(s.key!==k||s.status==='man'||s.status==='dup') return; s.li=-1; });
  S.forEach(s=>{ if(s.key!==k||s.status==='man'||s.status==='dup') return; const li=find(k,parse(s.code)); s.li=li; s.status=li<0?'bad':(shipped(k,li)>=LISTS[k].lines[li].qty?'warn':'ok'); }); saveS(); }
const hv=(l,k,list)=>{ list=list||L(); if(!l) return ''; if(l.v&&k in l.v) return l.v[k]; if(list&&list.headers){ const h=list.headers.find(x=>kind(x)===k); if(h&&l.v&&h in l.v) return l.v[h]; } return ''; };

/* ---------- escanear ---------- */
function parse(code){ code=String(code||'').trim(); let proj='';
  try{ if(/^https?:\/\//i.test(code)){ const u=new URL(code), seg=decodeURIComponent(u.pathname.split('/').filter(Boolean)[0]||''); if(seg&&!/^(visor|despacho|paleta|proyecto)$/i.test(seg)) proj=up(seg); } }catch(e){}
  const h=code.indexOf('#'); const body=h>=0?code.slice(h+1):code;
  const p=decodeURIComponent(body.replace(/\+/g,' ')).split('~'); const pc=/^\d+-\d+$/.test(p[3]||'')?p[3]:''; return {proj,mk:up(p[0]||''),st:up(p[1]||''),unit:p[2]||'',pc}; }
function listFor(proj){ if(!proj) return CUR.key&&LISTS[CUR.key]?CUR.key:''; if(LISTS[proj]) return proj;
  const c=keys().filter(k=>proj.startsWith(k)||k.startsWith(proj)); return c.length===1?c[0]:''; }
const good=s=>s.status==='ok'||s.status==='warn'||s.status==='man';
const nOf=s=>+s.n||1;
const shipped=(k,li)=>S.reduce((a,s)=>a+(s.key===k&&s.li===li&&(s.status==='ok'||s.status==='warn')?nOf(s):0),0);
const pieceKey=(k,p)=>p.pc?[k,p.mk,p.st,up(p.unit),p.pc].join('|'):'';
function find(k,p){ const ls=LISTS[k]; if(!ls) return -1; let idx=[]; ls.lines.forEach((l,i)=>{ if(l.mk===p.mk&&(!p.st||l.st===p.st)) idx.push(i); });
  if(!idx.length&&p.st) ls.lines.forEach((l,i)=>{ if(l.st===p.st) idx.push(i); });
  if(!idx.length) ls.lines.forEach((l,i)=>{ if(l.mk===p.mk) idx.push(i); });
  if(!idx.length) return -1;
  if(p.unit){ const u=up(p.unit), x=idx.filter(i=>up(ls.lines[i].unit)===u); if(x.length) idx=x; }
  if(p.pc){ const [a,b]=p.pc.split('-').map(Number), x=idx.find(i=>ls.lines[i].pi===a&&(!ls.lines[i].pn||ls.lines[i].pn===b)); if(x!=null) return x; }
  return idx.find(i=>shipped(k,i)<ls.lines[i].qty)??idx[0]; }
const palOf=id=>PALS.find(p=>p.id===id)||null;
const plOfPal=id=>PLS.find(x=>x.pals.includes(id))||null;
const palLocked=id=>{ const x=plOfPal(id); return !!x&&x.state==='closed'; };
const palScans=id=>S.filter(s=>s.pal===id);
const palProjs=id=>[...new Set(palScans(id).filter(good).map(s=>s.key))];
function nextNo(){ let m=0; PALS.forEach(p=>{ const n=parseInt(p.no,10); if(isFinite(n)&&n>m) m=n; }); return String(m+1); }
function newPal(){ const p={id:uid(),no:nextNo(),type:'Pallet / Skid',L:'',W:'',H:'',gross:'',ts:Date.now()}; PALS.push(p); CUR.pal=p.id; savePals(); saveCur(); render(); return p; }
function activePal(){ let p=palOf(CUR.pal); if(!p) p=newPal(); return p; }
// revisa si la pieza puede ir en la paleta (PL cerrado o PL de un solo proyecto)
function palBlock(pal,key){ if(palLocked(pal.id)) return t('Esta paleta está en un PL cerrado. Elige o crea otra paleta.');
  const x=plOfPal(pal.id); if(x&&!x.multi&&x.key&&key&&x.key!==key) return `${t('Este PL es de un solo proyecto')} (${projName(x.key)}) ${t('y la pieza es de')} ${projName(key)}.`; return ''; }
const projName=k=>LISTS[k]?LISTS[k].project:k;
let lastCode='',lastAt=0;
function scan(code,fromCam){
  code=String(code||'').trim(); if(!code) return null; const now=Date.now();
  if(fromCam&&code===lastCode&&now-lastAt<2500) return null; lastCode=code; lastAt=now;
  const p=parse(code), k=listFor(p.proj), pal=activePal();
  if(!k){ const txt=p.proj?`${t('Esta pieza es del proyecto')} ${p.proj}: ${t('carga su lista de troquelados')}.`:t('Carga primero la lista de troquelados.'); show('bad',txt,code); feedback('bad'); return {cls:'bad',txt}; }
  const blk=palBlock(pal,k); if(blk){ show('bad',blk,code); feedback('bad'); return {cls:'bad',txt:blk}; }
  if(k!==CUR.key){ CUR.key=k; saveCur(); }
  const pk=pieceKey(k,p);
  if(pk){ const prev=S.find(s=>s.status!=='dup'&&good(s)&&s.key===k&&s.code&&pieceKey(k,parse(s.code))===pk);
    if(prev){ const pp=palOf(prev.pal), pl=plOfPal(prev.pal); const txt=`${t('Esta pieza ya se escaneó')} — ${p.st||p.mk} · ${p.pc.replace('-',' '+t('de')+' ')} · ${t('Paleta')} ${pp?pp.no:'—'}${pl?' · '+(pl.no||'PL'):''}`;
      show('warn',txt,code); feedback('warn'); return {cls:'warn',txt}; } }
  const ls=LISTS[k], li=find(k,p); let status, n=1;
  if(li<0) status='bad'; else { const l=ls.lines[li], rem=l.qty-shipped(k,li); if(l.small&&!p.pc&&rem>1) n=rem; status=rem<=0?'warn':'ok'; }
  S.push({id:uid(),ts:now,key:k,code,li,status,pal:pal.id,n}); saveS(); render();
  const l=li>=0?ls.lines[li]:null, desc=l?[l.st,l.mk,hv(l,'desc',ls),l.pz&&l.pz!=='—'?l.pz:''].filter(Boolean).join(' · '):p.mk;
  const txt=status==='ok'?`${t('OK')} — ${desc}${n>1?` (${n} ${t('piezas')})`:l.pi?'':` (${shipped(k,li)} ${t('de')} ${l.qty})`} · ${t('Paleta')} ${pal.no||'—'}`:status==='warn'?`${t('Ya se despacharon todas')} — ${desc} (${shipped(k,li)} ${t('de')} ${l.qty})`:`${t('No está en la lista')} — ${p.st||p.mk}`;
  const cls=status==='ok'?'ok':status==='warn'?'warn':'bad';
  show(cls,txt,code); feedback(cls); return {cls,txt}; }
function show(cls,txt,code){ const m=$('msg'); m.className=cls; m.innerHTML=esc(txt)+(code?'<small>'+esc(code)+'</small>':''); }
let AC=null;
function feedback(cls){ try{ navigator.vibrate&&navigator.vibrate(cls==='ok'?80:[120,80,120]); }catch(e){}
  try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const o=AC.createOscillator(), g=AC.createGain(); o.frequency.value=cls==='ok'?1200:cls==='warn'?600:300; g.gain.value=.15; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+(cls==='ok'?.12:.3)); }catch(e){} }
$('gun').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); scan(e.target.value,false); e.target.value=''; } });
$('undo').onclick=()=>{ for(let i=S.length-1;i>=0;i--){ if(!palLocked(S[i].pal)){ S.splice(i,1); saveS(); render(); $('msg').className=''; return; } } };
$('tb').onclick=e=>{ const b=e.target.closest('[data-del]'); if(!b) return; const i=S.findIndex(s=>s.id===b.dataset.del); if(i<0||palLocked(S[i].pal)) return; S.splice(i,1); saveS(); render(); };
$('tb').onchange=e=>{ const x=e.target.closest('[data-nq]'); if(!x) return; const s=S.find(s=>s.id===x.dataset.nq); if(!s||palLocked(s.pal)) return; const v=parseFloat(x.value); if(isFinite(v)&&v>0){ s.n=v; saveS(); render(); } };

/* ---------- paleta actual ---------- */
const TYPES=['Pallet / Skid','Box','Crate','Bundle','Loose'], TYPES_ES={'Pallet / Skid':'Paleta / Skid','Box':'Caja','Crate':'Huacal','Bundle':'Atado','Loose':'Suelto'};
function fillTypes(){ $('pType').innerHTML=TYPES.map(x=>`<option value="${esc(x)}">${esc(lang==='en'?x:TYPES_ES[x]+' ('+x+')')}</option>`).join(''); }
$('palSel').onchange=e=>{ CUR.pal=e.target.value; saveCur(); render(); };
$('palNew').onclick=()=>{ newPal(); $('pNo').focus(); };
[['pNo','no'],['pType','type'],['pGross','gross'],['pL','L'],['pW','W'],['pH','H']].forEach(([id,f])=>{ $(id).addEventListener(id==='pType'?'change':'input',e=>{ const p=palOf(CUR.pal); if(!p||palLocked(p.id)) return; p[f]=e.target.value; savePals(); renderPalInfo(); renderPalSel(); clearTimeout(rpT); rpT=setTimeout(()=>{ renderPals(); renderPLs(); },600); }); });
let rpT=0;
const num=v=>{ const x=parseFloat(v); return isFinite(x)?x:0; };
const cbm=p=>Math.round(num(p.L)*num(p.W)*num(p.H)*0.000016387064*100)/100;
const palLabel=p=>(String(p.type||'').split(/[ /]/)[0]||'Pallet').toUpperCase()+' #'+(p.no||'—');
function palTot(id){ let n=0,w=0,a=0,lines=new Set(); palScans(id).filter(good).forEach(s=>{ const q=nOf(s); n+=q;
    if(s.status==='man'){ w+=num(s.man.wt)*q; lines.add(s.id); } else { const l=LISTS[s.key]&&LISTS[s.key].lines[s.li]; if(l){ w+=l.wt*q; a+=l.sa*q; } lines.add(s.key+'|'+s.li); } });
  return {n,w,a,lines:lines.size}; }
function renderPalSel(){ const open=PALS.filter(p=>!palLocked(p.id)); if(CUR.pal&&!open.some(p=>p.id===CUR.pal)) CUR.pal=open.length?open[open.length-1].id:'';
  $('palSel').innerHTML=open.length?open.map(p=>{ const pl=plOfPal(p.id); return `<option value="${p.id}"${p.id===CUR.pal?' selected':''}>${esc(t('Paleta')+' '+(p.no||'—'))} · ${palTot(p.id).n} ${esc(t('piezas'))}${pl?' · '+esc(pl.no||'PL'):''}</option>`; }).join(''):`<option value="">—</option>`; }
function renderPalInfo(){ const p=palOf(CUR.pal); const dis=!p;
  ['pNo','pType','pGross','pL','pW','pH'].forEach(id=>$(id).disabled=dis);
  if(!p){ $('palInfo').textContent=''; return; }
  if(document.activeElement!==$('pNo')) $('pNo').value=p.no||''; $('pType').value=p.type||TYPES[0];
  [['pGross','gross'],['pL','L'],['pW','W'],['pH','H']].forEach(([id,f])=>{ if(document.activeElement!==$(id)) $(id).value=p[f]??''; });
  const T=palTot(p.id), pl=plOfPal(p.id), pr=palProjs(p.id).map(projName);
  $('palInfo').textContent=[`CBM ${cbm(p).toFixed(2)} m³`,`${T.n} ${t('piezas')}`,`${Math.round(T.w).toLocaleString()} lb (${t('piezas')})`,pr.length?pr.join(', '):'',pl?`${pl.no||'PL'} (${t(pl.state==='closed'?'Cerrado':'Abierto')})`:t('sin PL')].filter(Boolean).join(' · '); }

/* ---------- pieza extra ---------- */
let exMode='list';
$('extraBtn').onclick=()=>{ const p=activePal(); const b=palBlock(p,''); if(b){ show('bad',b); return; } $('exPal').textContent=t('Paleta')+' '+(p.no||'—'); $('extra').classList.add('on'); $('mProj').value=L()?L().project:''; $('exQ').value=''; setEx(exMode); renderEx(); };
$('exClose').onclick=()=>$('extra').classList.remove('on');
$('extra').onclick=e=>{ if(e.target===$('extra')) $('extra').classList.remove('on'); };
function setEx(m){ exMode=m; document.querySelectorAll('[data-ex]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ex===m))); $('exList').hidden=m!=='list'; $('exMan').hidden=m!=='man'; }
document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{ setEx(b.dataset.ex); renderEx(); });
$('exQ').oninput=()=>renderEx();
const lineTxt=(l,ls)=>[l.st,l.mk!==l.st?l.mk:'',hv(l,'desc',ls),hv(l,'len',ls),l.pz&&l.pz!=='—'?l.pz:'',l.unit].filter(x=>x!==''&&x!=null).join(' · ');
const match=(l,ls,q)=>!q||lineTxt(l,ls).toUpperCase().includes(q)||String(l.sheet).toUpperCase().includes(q);
function renderEx(){ $('projList').innerHTML=keys().map(k=>`<option value="${esc(LISTS[k].project)}">`).join(''); if(exMode!=='list') return;
  const ls=L(); if(!ls){ $('exRes').innerHTML=`<div>${esc(t('Carga primero la lista de troquelados.'))}</div>`; return; }
  const q=$('exQ').value.trim().toUpperCase(), out=[];
  for(let i=0;i<ls.lines.length&&out.length<80;i++){ const l=ls.lines[i], f=l.qty-shipped(ls.key,i); if(f<=0||!match(l,ls,q)) continue;
    out.push(`<button type="button" data-add="${i}"><span>${esc(lineTxt(l,ls))}</span><span class="q">${f}</span></button>`); }
  $('exRes').innerHTML=out.join('')||`<div>${esc(q?t('Sin resultados.'):t('Nada pendiente.'))}</div>`; }
$('exRes').onclick=e=>{ const b=e.target.closest('[data-add]'); if(!b) return; const ls=L(), li=+b.dataset.add, l=ls.lines[li], pal=activePal(); const blk=palBlock(pal,ls.key); if(blk){ show('bad',blk); return; }
  const rem=l.qty-shipped(ls.key,li), n=l.small&&rem>1?rem:1;
  S.push({id:uid(),ts:Date.now(),key:ls.key,code:'',li,status:'ok',pal:pal.id,n,hand:true}); saveS(); render(); renderEx();
  show('ok',`${t('Agregada a mano')} — ${lineTxt(l,ls)} (${n})`); feedback('ok'); };
$('mAdd').onclick=()=>{ const desc=$('mDesc').value.trim(); if(!desc){ show('bad',t('Escribe la descripción.')); $('mDesc').focus(); return; }
  const pal=activePal(), pj=$('mProj').value.trim(), k=keys().find(x=>up(LISTS[x].project)===up(pj))||up(pj); const blk=palBlock(pal,k); if(blk){ show('bad',blk); return; }
  const q=parseFloat($('mQty').value)||1;
  S.push({id:uid(),ts:Date.now(),key:k,code:'',li:-1,status:'man',pal:pal.id,n:q,man:{mat:$('mMat').value.trim(),desc,proj:pj,unit:$('mUnit').value.trim()||'EA',wt:parseFloat($('mWt').value)||0}}); saveS();
  show('ok',`${t('Pieza manual')} — ${desc} (${q} ${$('mUnit').value.trim()||'EA'})`); feedback('ok'); ['mMat','mDesc','mWt'].forEach(id=>$(id).value=''); $('mQty').value=1; $('extra').classList.remove('on'); render(); };

/* ---------- cámara ---------- */
let stream=null, raf=0, det=null; const cv=document.createElement('canvas'), cx=cv.getContext('2d',{willReadFrequently:true});
async function camOpen(){ try{ stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false}); }
  catch(e){ show('bad',t('No se pudo abrir la cámara.')+' '+(e.message||'')); return; }
  const v=$('vid'); v.srcObject=stream; await v.play().catch(()=>{}); $('cam').classList.add('on'); $('camMsg').className='';
  try{ if('BarcodeDetector' in window&&(await BarcodeDetector.getSupportedFormats()).includes('qr_code')) det=new BarcodeDetector({formats:['qr_code']}); }catch(e){ det=null; }
  let busy=false, last=0;
  const loop=async ts=>{ raf=requestAnimationFrame(loop); if(busy||ts-last<120||v.readyState<2) return; last=ts; busy=true;
    try{ let txt=null;
      if(det){ const r=await det.detect(v); if(r&&r[0]) txt=r[0].rawValue; }
      else{ const w=v.videoWidth,h=v.videoHeight,s=Math.min(1,720/Math.max(w,h)); cv.width=w*s|0; cv.height=h*s|0; cx.drawImage(v,0,0,cv.width,cv.height);
        const d=cx.getImageData(0,0,cv.width,cv.height); const r=jsQR(d.data,cv.width,cv.height,{inversionAttempts:'dontInvert'}); if(r) txt=r.data; }
      if(txt){ const r=scan(txt,true); if(r){ const m=$('camMsg'); m.className=r.cls; m.textContent=r.txt; clearTimeout(m._t); m._t=setTimeout(()=>m.className='',1800); } }
    }catch(e){} busy=false; };
  raf=requestAnimationFrame(loop); }
function camClose(){ cancelAnimationFrame(raf); if(stream) stream.getTracks().forEach(x=>x.stop()); stream=null; $('cam').classList.remove('on'); }
$('camBtn').onclick=()=>{ activePal(); camOpen(); }; $('camClose').onclick=camClose;

/* ---------- QR de la paleta (lista comprimida en el enlace) ---------- */
const PAL_URL='https://lndusa-visor.github.io/paleta/';
const b64u=u8=>{ let b=''; for(let i=0;i<u8.length;i+=0x8000) b+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000)); return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
// líneas de una paleta: piezas de la lista juntas por línea; las manuales cada una en su renglón
function palLines(id){ const m=new Map(), out=[];
  palScans(id).filter(good).sort((a,b)=>a.ts-b.ts).forEach(s=>{ if(s.status==='man'){ out.push({man:true,s,ids:[s.id],q:nOf(s),key:s.key}); return; }
    const ls=LISTS[s.key], l=ls&&ls.lines[s.li]; if(!l) return; const k=s.key+'|'+l.st+'|'+l.mk+'|'+l.unit;
    if(!m.has(k)){ const o={man:false,key:s.key,ls,l,ids:[],q:0}; m.set(k,o); out.push(o); } const o=m.get(k); o.ids.push(s.id); o.q+=nOf(s); });
  return out; }
async function palLink(p){
  const LN=palLines(p.id), pr=[...new Set(LN.map(x=>x.key))];
  const marks=LN.filter(x=>!x.man).map(x=>String(hv(x.l,'mark',x.ls)||'')); let px=marks.length?marks[0]:''; marks.forEach(m=>{ while(px&&!m.startsWith(px)) px=px.slice(0,-1); }); px=px.replace(/[^_-]*$/,'');
  const rows=LN.map(x=>x.man?[x.s.man.mat||'','',x.q,x.s.man.desc,'',Math.round(num(x.s.man.wt)*x.q*10)/10,0,'','',pr.length>1?projName(x.key):'']
    :[String(hv(x.l,'stamp',x.ls)||''),String(hv(x.l,'mark',x.ls)||'').slice(px.length),x.q,String(hv(x.l,'desc',x.ls)||''),String(hv(x.l,'len',x.ls)||''),Math.round(x.l.wt*x.q*10)/10,Math.round(x.l.sa*x.q*100)/100,String(hv(x.l,'tipo2',x.ls)||''),String(hv(x.l,'coat',x.ls)||''),pr.length>1?projName(x.key):'']);
  const sc=palScans(p.id), last=sc.length?sc[sc.length-1].ts:Date.now();
  const json=JSON.stringify({v:1,p:pr.map(projName).join(', '),n:pr.length===1&&LISTS[pr[0]]?LISTS[pr[0]].name||'':'',pl:p.no||'',d:new Date(last).toISOString().slice(0,16)+'Z',px,r:rows});
  let enc='';
  try{ if(typeof CompressionStream!=='undefined'){ const st=new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw')); enc='z'+b64u(new Uint8Array(await new Response(st).arrayBuffer())); } }catch(e){ enc=''; }
  if(!enc) enc='u'+b64u(new TextEncoder().encode(json));
  return PAL_URL+'#'+enc; }
const qrCache=new Map();
function qrPng(text,px){ const k=text+'|'+px; if(qrCache.has(k)) return qrCache.get(k); const q=qrcode(0,'M'); q.addData(unescape(encodeURIComponent(text)),'Byte'); q.make(); const sz=q.getModuleCount(), qz=2, n=sz+2*qz, s=Math.max(1,Math.floor(px/n));
  const c=document.createElement('canvas'); c.width=c.height=n*s; const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.fillStyle='#000';
  for(let r=0;r<sz;r++) for(let cc=0;cc<sz;cc++) if(q.isDark(r,cc)) g.fillRect((cc+qz)*s,(r+qz)*s,s,s);
  const u=c.toDataURL('image/png'); qrCache.set(k,u); return u; }

/* ---------- pantalla ---------- */
const fmt=(n,d=0)=>Number(n||0).toLocaleString(lang==='en'?'en-US':'es-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const stTxt=s=>s==='dup'?t('Esta pieza ya se escaneó'):s==='ok'?t('OK'):s==='warn'?t('Ya se despacharon todas'):s==='man'?t('Manual'):s==='nolist'?t('carga su lista de troquelados'):t('No está en la lista');
const stCls=s=>s==='ok'||s==='man'?'st-ok':s==='warn'?'st-warn':'st-bad';
function projStats(k){ const ls=LISTS[k]; if(!ls) return {n:0,f:0,done:0,w:0,tot:0}; let n=0,w=0,f=0,done=0,tot=0;
  const sh=new Array(ls.lines.length).fill(0); S.forEach(s=>{ if(s.key===k&&s.li>=0&&(s.status==='ok'||s.status==='warn')){ sh[s.li]+=nOf(s); } });
  ls.lines.forEach((l,i)=>{ tot+=l.qty; n+=Math.min(sh[i],l.qty); w+=l.wt*Math.min(sh[i],l.qty); f+=Math.max(0,l.qty-sh[i]); if(sh[i]>=l.qty) done++; });
  return {n,f,done,w,tot,sh}; }
function renderProjs(){ $('projs').innerHTML=keys().map(k=>{ const st=projStats(k), ls=LISTS[k];
  return `<span class="chip" role="button" tabindex="0" data-pk="${esc(k)}" aria-pressed="${k===CUR.key}">${esc(ls.project)}<small>${esc(t('faltan'))} ${fmt(st.f)} / ${fmt(st.tot)}</small><span class="x" data-rm="${esc(k)}" title="✕">✕</span></span>`; }).join(''); }
let rmAt=0, rmK='';
$('projs').onclick=e=>{ const x=e.target.closest('[data-rm]'); if(x){ const k=x.dataset.rm; if(rmK!==k||Date.now()-rmAt>3000){ rmK=k; rmAt=Date.now(); show('warn',`${t('Tocar otra vez para quitar')}: ${projName(k)}`); return; }
    delete LISTS[k]; IDB.del('imgs:'+k); delete IMGS[k]; if(CUR.key===k) CUR.key=keys()[0]||''; saveLists(); saveCur(); rmK=''; $('msg').className=''; render(); return; }
  const c=e.target.closest('[data-pk]'); if(c){ CUR.key=c.dataset.pk; saveCur(); render(); } };
function render(){
  if(!$('tb')) return;
  renderProjs(); const has=keys().length>0||S.length>0||PALS.length>0;
  $('work').hidden=!has; if(!has) return;
  if(CUR.key&&!LISTS[CUR.key]) CUR.key=keys()[0]||'';
  const ls=L();
  $('title').textContent=ls?[ls.project,ls.name].filter(Boolean).join(' · '):t('Despacho de piezas');
  renderPalSel(); renderPalInfo();
  const st=projStats(CUR.key);
  $('curProj').textContent=ls?`${t('Proyecto actual')}: ${ls.project} · ${ls.file||''}`:'';
  $('sN').textContent=fmt(st.n); $('sF').textContent=fmt(st.f); $('sL').textContent=ls?`${st.done} / ${ls.lines.length}`:'0 / 0'; $('sW').textContent=fmt(st.w);
  renderPend(); renderScans(); renderPals(); renderPLs(); }
function renderPend(){ const ls=L(); $('pendSum').textContent=`${t('Pendientes por escanear')}${ls?' · '+ls.project:''} (${fmt(projStats(CUR.key).f)})`;
  if(!ls){ $('pend').innerHTML=''; return; } const q=$('pendQ').value.trim().toUpperCase(), st=projStats(ls.key), out=[]; let last='';
  for(let i=0;i<ls.lines.length&&out.length<500;i++){ const l=ls.lines[i], f=l.qty-st.sh[i]; if(f<=0||!match(l,ls,q)) continue;
    if(l.sheet!==last){ last=l.sheet; out.push(`<div style="background:var(--bg)"><b>${esc(l.sheet)}</b></div>`); }
    out.push(`<div><span><b>${esc(l.st)}</b> ${esc([l.mk!==l.st?l.mk:'',hv(l,'desc',ls),hv(l,'len',ls),l.pz&&l.pz!=='—'?l.pz:''].filter(Boolean).join(' · '))}</span><span class="q">${f}${l.qty>1?' / '+l.qty:''}</span></div>`); }
  $('pend').innerHTML=out.join('')||`<div>${esc(q?t('Sin resultados.'):t('Nada pendiente.'))}</div>`; }
$('pendQ').oninput=()=>renderPend();
function renderScans(){ const p=palOf(CUR.pal), sc=p?palScans(p.id):[]; $('scanSum').textContent=`${t('Escaneos de la paleta')} ${p?p.no:''} (${sc.length})`;
  const lock=p&&palLocked(p.id);
  $('th').innerHTML='<tr>'+['#',t('Proyecto'),'STAMP','MARK',t('Cantidad'),t('Descripción'),t('ESTADO'),t('HORA'),''].map(h=>`<th>${esc(h)}</th>`).join('')+'</tr>';
  const rows=[]; for(let i=sc.length-1;i>=0&&rows.length<300;i--){ const s=sc[i], ls=LISTS[s.key], l=ls&&s.li>=0?ls.lines[s.li]:null, q=parse(s.code);
    const st=s.man?s.man.mat:l?l.st:q.st, mk=s.man?'':l?l.mk:q.mk, ds=s.man?s.man.desc:l?[hv(l,'desc',ls),l.pz&&l.pz!=='—'?l.pz:''].filter(Boolean).join(' · '):'';
    const nq=(s.man||(l&&l.small))&&!lock?`<input class="nq" type="number" min="0" step="any" data-nq="${s.id}" value="${nOf(s)}">`:fmt(nOf(s),2);
    rows.push(`<tr><td>${i+1}</td><td>${esc(projName(s.key))}</td><td>${esc(st)}</td><td>${esc(mk)}</td><td>${nq}</td><td style="white-space:normal;min-width:160px">${esc(ds)}</td><td class="${stCls(s.status)}">${esc(stTxt(s.status))}</td><td>${esc(new Date(s.ts).toLocaleTimeString(lang==='en'?'en-US':'es-US',{hour:'2-digit',minute:'2-digit'}))}</td><td>${lock?'':`<button class="x" type="button" data-del="${s.id}" aria-label="✕">✕</button>`}</td></tr>`); }
  $('tb').innerHTML=rows.join(''); }
let palSeq=0;
async function renderPals(){ const my=++palSeq, box=$('pals'); if(!PALS.length){ box.innerHTML=`<p class="mut">${esc(t('Sin paletas todavía.'))}</p>`; return; }
  const parts=[]; let gn=0,gw=0,ga=0;
  for(const p of PALS.slice().reverse()){ const T=palTot(p.id), pl=plOfPal(p.id), lock=palLocked(p.id); gn+=T.n; gw+=T.w; ga+=T.a;
    let qrH=''; if(T.n){ const link=await palLink(p); if(my!==palSeq) return; qrH=`<div class="palq"><img alt="QR" src="${qrPng(link,320)}"><div><p class="mut" style="margin:0 0 8px">${esc(t('Escanea este QR para ver la lista completa de la paleta.'))}</p>
      <a class="btn" href="${esc(link)}" target="_blank" rel="noopener">${esc(t('Ver lista de la paleta'))}</a> <button class="btn" type="button" data-share="${p.id}">${esc(t('Compartir QR'))}</button></div></div>`; }
    parts.push(`<div class="card pal"><div class="palh">${esc(palLabel(p))} ${pl?`<span class="tag ${lock?'lock':'open'}">${esc(pl.no||'PL')}</span>`:''}${p.id===CUR.pal?' <span class="tag open">●</span>':''}</div>
      <p class="mut small" style="margin:0 0 8px">${esc([TYPES_ES[p.type]&&lang!=='en'?TYPES_ES[p.type]:p.type,(num(p.L)||num(p.W)||num(p.H))?`${p.L||0} × ${p.W||0} × ${p.H||0} in`:'',`CBM ${cbm(p).toFixed(2)} m³`,num(p.gross)?`${fmt(num(p.gross))} lb ${t('Peso bruto (lb)').replace(/ \(lb\)/,'').toLowerCase()}`:'',palProjs(p.id).map(projName).join(', ')].filter(Boolean).join(' · '))}</p>
      <div class="palt"><div><b>${fmt(T.n)}</b><span>${esc(t('piezas'))}</span></div><div><b>${fmt(T.w)}</b><span>lb</span></div><div><b>${fmt(T.a,1)}</b><span>ft²</span></div></div>${qrH}
      <div class="row" style="margin-top:10px">${lock?'':`<button class="btn" type="button" data-use="${p.id}">${esc(t('Paleta actual'))}</button>`}${!T.n&&!pl?` <button class="btn" type="button" data-delpal="${p.id}">${esc(t('Borrar paleta'))}</button>`:''}</div></div>`); }
  parts.push(`<div class="card pal tot"><div class="palh">${esc(t('Total despachado'))}</div><div class="palt"><div><b>${fmt(gn)}</b><span>${esc(t('piezas'))}</span></div><div><b>${fmt(gw)}</b><span>lb</span></div><div><b>${fmt(ga,1)}</b><span>ft²</span></div></div></div>`);
  box.innerHTML=parts.join(''); }
$('pals').onclick=async e=>{
  const u=e.target.closest('[data-use]'); if(u){ CUR.pal=u.dataset.use; saveCur(); render(); $('palCard').scrollIntoView({behavior:'smooth'}); return; }
  const d=e.target.closest('[data-delpal]'); if(d){ PALS=PALS.filter(p=>p.id!==d.dataset.delpal); if(CUR.pal===d.dataset.delpal) CUR.pal=''; savePals(); saveCur(); render(); return; }
  const b=e.target.closest('[data-share]'); if(!b) return; const p=palOf(b.dataset.share); if(!p) return;
  const link=await palLink(p), png=qrPng(link,640), blob=await (await fetch(png)).blob(), f=new File([blob],`${t('Paleta')}_${String(p.no||'').replace(/[^\w.-]+/g,'_')}.png`,{type:'image/png'});
  try{ if(navigator.canShare&&navigator.canShare({files:[f]})) await navigator.share({files:[f],title:f.name,text:link}); else { const a=document.createElement('a'); a.href=png; a.download=f.name; a.click(); } }catch(err){} };

/* ---------- Packing List ---------- */
const today=()=>{ const d=new Date(), p=n=>String(n).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`; };
const usDate=s=>{ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||'')); return m?`${m[2]}/${m[3]}/${m[1]}`:(s||''); };
$('plNew').onclick=()=>{ const x={id:uid(),no:'',date:today(),orig:'LND',dest:'',est:'Ready To Ship',coll:'',tran:'',etd:'',eta:'',po:'',bol:'',book:'',multi:true,key:CUR.key||'',pals:[],state:'open',rev:-1,gen:[],nw:[],sig:'',genAt:0};
  PLS.push(x); savePLs(); openPL=x.id; renderPLs(); setTimeout(()=>{ const el=document.querySelector(`[data-plid="${x.id}"] [data-f="no"]`); if(el){ el.scrollIntoView({behavior:'smooth',block:'center'}); el.focus(); } },50); };
let openPL='';
const F=[['no','No. de PL','text'],['date','Fecha del PL','date'],['orig','Origen','text'],['dest','Destino','text'],['est','Estatus','text'],['coll','Collection date','date'],['tran','Tránsito','text'],['etd','ETD','date'],['eta','ETA','date'],['po','PO','text'],['bol','BOL','text'],['book','Booking','text']];
const plScans=x=>S.filter(s=>x.pals.includes(s.pal)&&good(s));
const plProjs=x=>[...new Set(plScans(x).map(s=>s.key))];
function plCard(x){ const closed=x.state==='closed', dis=closed?' disabled':'', pr=plProjs(x).map(projName);
  const sig=plSig(x), changed=x.rev>=0&&sig!==x.sig;
  const palRows=PALS.filter(p=>{ const o=plOfPal(p.id); return !o||o.id===x.id; }).map(p=>{ const T=palTot(p.id), on=x.pals.includes(p.id);
    return `<label><input type="checkbox" data-pp="${p.id}"${on?' checked':''}${dis}> <span>${esc(palLabel(p))} · ${T.n} ${esc(t('piezas'))} · ${esc(palProjs(p.id).map(projName).join(', ')||t('vacía'))}</span></label>`; }).join('')||`<p class="mut">${esc(t('Sin paletas todavía.'))}</p>`;
  return `<details class="card plbox" data-plid="${x.id}"${openPL===x.id?' open':''}><summary>${esc(x.no||'PL')} <span class="tag ${closed?'closed':'open'}">${esc(t(closed?'Cerrado':'Abierto'))}</span>${x.rev>0?` <span class="tag">Rev ${x.rev}</span>`:''}</summary>
   <p class="mut small" style="margin:8px 0">${esc([`${x.pals.length} ${t('Paletas').toLowerCase()}`,`${plScans(x).reduce((a,s)=>a+nOf(s),0)} ${t('piezas')}`,pr.join(', '),x.genAt?`${t('Generado')} ${new Date(x.genAt).toLocaleString(lang==='en'?'en-US':'es-US',{dateStyle:'short',timeStyle:'short'})}`:t('Aún no se genera'),changed?`⚠ ${t('cambios desde la última versión')}`:''].filter(Boolean).join(' · '))}</p>
   <div class="seg"><button type="button" data-multi="0" aria-pressed="${!x.multi}"${dis}>${esc(t('Un proyecto'))}</button><button type="button" data-multi="1" aria-pressed="${!!x.multi}"${dis}>${esc(t('Varios proyectos'))}</button></div>
   ${x.multi?'':`<label class="f" style="margin-top:8px"><span>${esc(t('Proyecto'))}</span><select data-f="key"${dis}>${keys().map(k=>`<option value="${esc(k)}"${k===x.key?' selected':''}>${esc(projName(k))}</option>`).join('')}</select></label>`}
   <div class="g2" style="margin-top:8px">${F.map(([f,lab,ty])=>`<label class="f"><span>${esc(t(lab))}</span><input type="${ty}" data-f="${f}" value="${esc(x[f]||'')}"${dis} autocomplete="off"></label>`).join('')}</div>
   <p class="eyebrow" style="margin-top:12px">${esc(t('Paletas de este PL'))}</p><div class="plpals">${palRows}</div>
   <div class="row">${closed?`<button class="btn pri" type="button" data-gen="1">${esc(t('Descargar'))}</button><button class="btn" type="button" data-reopen="1">${esc(t('Reabrir'))}</button>`
     :`<button class="btn pri big" type="button" data-gen="1">${esc(t('Generar PL (Excel)'))}</button><button class="btn" type="button" data-close="1">${esc(t('Cerrar PL'))}</button>${x.rev<0?`<button class="btn" type="button" data-delpl="1">${esc(t('Borrar PL'))}</button>`:''}`}</div></details>`; }
function renderPLs(){ const op=PLS.filter(x=>x.state!=='closed'), cl=PLS.filter(x=>x.state==='closed');
  $('pls').innerHTML=op.slice().reverse().map(plCard).join(''); $('plsC').innerHTML=cl.slice().reverse().map(plCard).join('');
  $('plClosedSum').textContent=`${t('PL cerrados')} (${cl.length})`; $('plClosedBox').hidden=!cl.length; }
const plById=id=>PLS.find(x=>x.id===id);
function onPL(e){ const box=e.target.closest('[data-plid]'); if(!box) return; const x=plById(box.dataset.plid); if(!x) return;
  if(e.type==='toggle'){ return; }
  const inp=e.target.closest('[data-f]');
  if(inp&&(e.type==='input'||e.type==='change')){ if(x.state==='closed') return; x[inp.dataset.f]=inp.value; savePLs(); if(inp.dataset.f==='key'&&e.type==='change'){ openPL=x.id; renderPLs(); } else if(inp.dataset.f==='no'){ const sm=box.querySelector('summary'); if(sm&&sm.firstChild) sm.firstChild.textContent=(x.no||'PL')+' '; } return; }
  if(e.type!=='click') return;
  const pp=e.target.closest('[data-pp]'); if(pp){ if(x.state==='closed'){ e.preventDefault(); return; } const id=pp.dataset.pp;
    if(pp.checked){ if(!x.multi&&x.key){ const other=palProjs(id).filter(k=>k!==x.key); if(other.length){ e.preventDefault(); pp.checked=false; show('bad',t('La paleta tiene piezas de otro proyecto.')+` (${other.map(projName).join(', ')})`); return; } } if(!x.pals.includes(id)) x.pals.push(id); }
    else x.pals=x.pals.filter(p=>p!==id);
    savePLs(); openPL=x.id; setTimeout(()=>{ renderPLs(); renderPals(); renderPalSel(); renderPalInfo(); },0); return; }
  const mu=e.target.closest('[data-multi]'); if(mu&&x.state!=='closed'){ x.multi=mu.dataset.multi==='1'; if(!x.multi&&!x.key) x.key=plProjs(x)[0]||CUR.key; savePLs(); openPL=x.id; renderPLs(); return; }
  if(e.target.closest('[data-gen]')){ genPL(x).catch(err=>{ console.error(err); show('bad',String(err.message||err)); }); return; }
  if(e.target.closest('[data-close]')){ x.state='closed'; savePLs(); openPL=''; render(); return; }
  if(e.target.closest('[data-reopen]')){ x.state='open'; savePLs(); openPL=x.id; render(); return; }
  const dl=e.target.closest('[data-delpl]'); if(dl){ if(Date.now()-(dl._at||0)>3000){ dl._at=Date.now(); dl.textContent=t('Tocar otra vez para borrar'); return; } PLS=PLS.filter(y=>y.id!==x.id); savePLs(); render(); } }
['click','input','change'].forEach(ev=>{ $('pls').addEventListener(ev,onPL); $('plsC').addEventListener(ev,onPL); });
document.addEventListener('toggle',e=>{ const b=e.target; if(b&&b.dataset&&b.dataset.plid){ if(b.open) openPL=b.dataset.plid; else if(openPL===b.dataset.plid) openPL=''; } },true);
const plSig=x=>x.pals.map(id=>{ const p=palOf(id)||{}; return [id,p.no,p.type,p.L,p.W,p.H,p.gross].join(',')+':'+palScans(id).filter(good).map(s=>s.id+'x'+nOf(s)).join('.'); }).join('|');

/* ---------- Excel (escritor) ---------- */
const xe=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'');
const colL=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=(i-1)/26|0;}return s;};
function cell(r,c,v,st,f){ const ref=colL(c)+(r+1), sa=st?` s="${st}"`:'';
  if(f!=null){ const isNum=typeof v==='number'&&isFinite(v); return `<c r="${ref}"${sa}${isNum?'':' t="str"'}><f>${xe(f)}</f><v>${isNum?v:xe(v??'')}</v></c>`; }
  if(v===''||v==null) return st?`<c r="${ref}"${sa}/>`:'';
  if(typeof v==='number'&&isFinite(v)) return `<c r="${ref}"${sa}><v>${v}</v></c>`; return `<c r="${ref}"${sa} t="inlineStr"><is><t xml:space="preserve">${xe(v)}</t></is></c>`; }
function sheetXml(rows,{cols,heights,freeze,filter,drawing,merge,portrait,brk,margins}){
  let x=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>`;
  x+=`<sheetViews><sheetView workbookViewId="0"${portrait?' showGridLines="0"':''}>${freeze?`<pane ySplit="${freeze}" topLeftCell="A${freeze+1}" activePane="bottomLeft" state="frozen"/>`:''}</sheetView></sheetViews>`;
  if(cols) x+='<cols>'+cols.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')+'</cols>';
  x+='<sheetData>'+rows.map((r,ri)=>`<row r="${ri+1}"${heights&&heights[ri]?` ht="${heights[ri]}" customHeight="1"`:''}>${(r||[]).map((c,ci)=>c==null?'':typeof c==='object'&&!Array.isArray(c)?cell(ri,ci,c.v,c.s,c.f):cell(ri,ci,c,0)).join('')}</row>`).join('')+'</sheetData>';
  if(filter) x+=`<autoFilter ref="${filter}"/>`;
  if(merge&&merge.length) x+=`<mergeCells count="${merge.length}">${merge.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>`;
  x+=`<pageMargins left="${margins||0.3}" right="${margins||0.3}" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="1" orientation="${portrait?'portrait':'landscape'}" fitToWidth="1" fitToHeight="0"/>`;
  if(brk&&brk.length) x+=`<rowBreaks count="${brk.length}" manualBreakCount="${brk.length}">${brk.map(r=>`<brk id="${r}" max="16383" man="1"/>`).join('')}</rowBreaks>`;
  if(drawing) x+='<drawing r:id="rId1"/>'; return x+'</worksheet>'; }
const CT=(n,extra='')=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${Array.from({length:n},(_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${extra}</Types>`;
const RELS0='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
function wbXml(names,defs){ return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${names.map((n,i)=>`<sheet name="${xe(n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets>${defs?`<definedNames>${defs}</definedNames>`:''}<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`; }
const wbRels=n=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${Array.from({length:n},(_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${n+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
let lastUrl=null,lastFile=null;
async function deliver(z,fn){ const blob=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',compression:'DEFLATE'});
  if(lastUrl) URL.revokeObjectURL(lastUrl); lastUrl=URL.createObjectURL(blob); lastFile=new File([blob],fn,{type:blob.type});
  const a=document.createElement('a'); a.href=lastUrl; a.download=fn; document.body.appendChild(a); a.click(); setTimeout(()=>a.remove(),1000);
  $('dlName').textContent=t('Excel listo')+': '+fn; const o=$('openBtn'); o.href=lastUrl; o.download=fn;
  $('shareBtn').hidden=!(navigator.canShare&&navigator.canShare({files:[lastFile]})); $('dlCard').hidden=false; $('dlCard').scrollIntoView({behavior:'smooth',block:'center'}); window.__lastBlob=blob; return fn; }
$('shareBtn').onclick=async()=>{ if(!lastFile) return; try{ await navigator.share({files:[lastFile],title:lastFile.name}); }catch(e){ if(e&&e.name!=='AbortError') show('bad',String(e.message||e)); } };

/* ---------- PL en Excel (formato LND Shipping Tracker, editable con fórmulas) ---------- */
// estilos del PL
const PL_STYLES=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="3"><numFmt numFmtId="164" formatCode="#,##0.00"/><numFmt numFmtId="165" formatCode="#,##0&quot; EA&quot;"/><numFmt numFmtId="166" formatCode="#,##0.##"/></numFmts>
<fonts count="13"><font><sz val="10"/><name val="Arial"/></font>
<font><b/><sz val="9"/><color rgb="FFB5342A"/><name val="Arial"/></font>
<font><b/><sz val="20"/><color rgb="FF1D2326"/><name val="Arial"/></font>
<font><sz val="10"/><color rgb="FF5D6A71"/><name val="Arial"/></font>
<font><sz val="8"/><color rgb="FF5D6A71"/><name val="Arial"/></font>
<font><b/><sz val="11"/><color rgb="FF1D2326"/><name val="Arial"/></font>
<font><b/><sz val="16"/><color rgb="FF1D2326"/><name val="Arial"/></font>
<font><b/><sz val="9"/><color rgb="FF5D6A71"/><name val="Arial"/></font>
<font><b/><sz val="10"/><color rgb="FF1D2326"/><name val="Arial"/></font>
<font><b/><sz val="10"/><color rgb="FFB5342A"/><name val="Arial"/></font>
<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>
<font><i/><sz val="8"/><color rgb="FF5D6A71"/><name val="Arial"/></font>
<font><b/><sz val="12"/><color rgb="FFB5342A"/><name val="Arial"/></font></fonts>
<fills count="9"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFF5F6F7"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFEEF1F3"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFFBEDEB"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFFFF2CC"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFF3F4F5"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FF1D2326"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFFFFBE6"/></patternFill></fill></fills>
<borders count="6"><border/>
<border><left style="thin"><color rgb="FFB0B7BB"/></left><right style="thin"><color rgb="FFB0B7BB"/></right><top style="thin"><color rgb="FFB0B7BB"/></top><bottom style="thin"><color rgb="FFB0B7BB"/></bottom></border>
<border><bottom style="thin"><color rgb="FFD5DBDF"/></bottom></border>
<border><left style="thick"><color rgb="FFB5342A"/></left></border>
<border><top style="thin"><color rgb="FF1D2326"/></top></border>
<border><top style="thick"><color rgb="FFB5342A"/></top></border></borders>
<cellStyleXfs count="1"><xf/></cellStyleXfs>
<cellXfs count="33">
<xf/>
<xf fontId="1" applyFont="1"/>
<xf fontId="2" applyFont="1"/>
<xf fontId="3" applyFont="1"/>
<xf fontId="4" applyFont="1" applyAlignment="1"><alignment vertical="bottom"/></xf>
<xf fontId="5" borderId="2" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
<xf fontId="4" fillId="2" borderId="3" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="bottom" indent="1" wrapText="1"/></xf>
<xf fontId="6" fillId="2" borderId="3" numFmtId="3" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
<xf fontId="6" fillId="2" borderId="3" numFmtId="164" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
<xf fontId="7" applyFont="1"/>
<xf fontId="7" fillId="3" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf fontId="9" fillId="4" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf borderId="2" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf borderId="2" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf borderId="2" numFmtId="166" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
<xf fillId="5" borderId="2" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf fillId="5" borderId="2" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf fillId="5" borderId="2" numFmtId="166" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
<xf fontId="8" fillId="6" borderId="2" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
<xf fontId="8" fillId="6" borderId="2" numFmtId="165" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
<xf fontId="10" fillId="7" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf fontId="10" fillId="7" numFmtId="165" applyFont="1" applyFill="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
<xf fontId="11" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
<xf fontId="3" borderId="4" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf>
<xf fontId="4" applyFont="1" applyAlignment="1"><alignment horizontal="right"/></xf>
<xf borderId="2" fillId="8" applyBorder="1" applyFill="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
<xf fontId="10" fillId="7" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf borderId="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf borderId="1" numFmtId="2" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf borderId="1" numFmtId="3" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf borderId="1" fillId="8" numFmtId="166" applyBorder="1" applyFill="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf fontId="6" fillId="2" borderId="3" numFmtId="165" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
<xf fontId="12" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
async function genPL(x){
  const pals=x.pals.map(palOf).filter(Boolean).filter(p=>palTot(p.id).n>0||num(p.gross)>0);
  if(!pals.length){ show('bad',t('Elige al menos una paleta con piezas.')); return; }
  // revisión: si cambió algo desde la última vez sube la Rev y se resalta lo nuevo
  const ids=plScans(x).map(s=>s.id), sig=plSig(x);
  if(x.state!=='closed'){ if(x.rev<0){ x.rev=0; x.nw=[]; } else if(sig!==x.sig){ x.rev++; x.nw=ids.filter(i=>!x.gen.includes(i)); } x.gen=ids; x.sig=sig; x.genAt=Date.now(); savePLs(); }
  const E=lang==='en', W=(es,en)=>E?en:es, SH=E?'PACKAGES':'BULTOS';
  const NW=new Set(x.nw||[]), pr=plProjs(x).map(projName), plno=x.no||'PL';
  // ---------- hoja BULTOS (dimensiones y peso editables; CBM y kg con fórmula) ----------
  const B=[(E?['PACKAGE','TYPE','LENGTH (in)','WIDTH (in)','HEIGHT (in)','CBM (m³)','GROSS WEIGHT (lb)','GROSS WEIGHT (kg)','LINES','QUANTITY']:['BULTO','TIPO','LARGO (in)','ANCHO (in)','ALTO (in)','CBM (m³)','PESO BRUTO (lb)','PESO BRUTO (kg)','LÍNEAS','CANTIDAD']).map(v=>({v,s:26}))];
  // ---------- hoja PL ----------
  const R=[], M=[], H={}; const NC=8;
  const put=(r,c,v)=>{ (R[r]=R[r]||[])[c]=v; };
  put(0,0,{v:'PACKING LIST · LND SHIPPING TRACKER',s:1}); put(1,0,{v:plno,s:2}); H[1]=30; if(x.rev>0) put(1,7,{v:'Rev '+x.rev,s:32});
  put(2,0,{v:`${x.orig||'—'} → ${x.dest||'—'} · PL Date ${usDate(x.date)||'—'}`,s:3});
  const grp=[[0,1],[2,3],[4,5],[6,7]], fields=[[['PL DATE',usDate(x.date)],[W('ORIGEN','ORIGIN'),x.orig],[W('DESTINO','DESTINATION'),x.dest],[W('ESTATUS','STATUS'),x.est]],[['COLLECTION DATE',usDate(x.coll)],[W('TRÁNSITO','TRANSIT'),x.tran],['ETD',usDate(x.etd)],['ETA',usDate(x.eta)]],[[W('PROYECTO(S)','PROJECT(S)'),pr.join(', ')],['PO',x.po],['BOL',x.bol],['BOOKING',x.book]]];
  let r=4; fields.forEach(fr=>{ fr.forEach(([lab,val],gi)=>{ const [a,b]=grp[gi]; put(r,a,{v:lab,s:4}); put(r+1,a,{v:val||'—',s:5}); for(let c=a+1;c<=b;c++) put(r+1,c,{v:'',s:5}); if(b>a){ M.push(`${colL(a)}${r+1}:${colL(b)}${r+1}`,`${colL(a)}${r+2}:${colL(b)}${r+2}`); } }); H[r]=14; H[r+1]=20; r+=2; });
  r++; const kr=r; H[kr]=24; H[kr+1]=28; r+=3;
  put(r,0,{v:W('DETALLE POR BULTO','DETAIL BY PACKAGE'),s:9}); r++;
  const hdrRow=r; (E?['Item','Material','Description','Project','PO','Heat / Serial','Unit','Quantity']:['Item','Material','Descripción','Proyecto','PO','Heat / Serial','Unidad','Cantidad']).forEach((h,c)=>put(r,c,{v:h,s:10})); H[r]=18; r++;
  let item=0; const subRows=[], itemRanges=[]; let totN=0,totL=0,totCbm=0,totLb=0;
  pals.forEach((p,pi)=>{ const br=pi+2, LN=palLines(p.id), lab=palLabel(p), c=cbm(p), lb=num(p.gross);
    const pr0=r; R[r]=[]; for(let c2=0;c2<NC;c2++) put(r,c2,{v:'',s:11});
    const txt=`${lab} · ${p.type||''} · ${num(p.L)} × ${num(p.W)} × ${num(p.H)} in · CBM ${c.toFixed(2)} m³ · ${W('Peso Bruto','Gross Weight')} ${fmtUS(lb)} lb / ${fmtUS(Math.round(lb*0.4536))} kg`;
    put(r,0,{v:txt,s:11,f:`${SH}!A${br}&" · "&${SH}!B${br}&" · "&${SH}!C${br}&" × "&${SH}!D${br}&" × "&${SH}!E${br}&" in · CBM "&TEXT(${SH}!F${br},"0.00")&" m³ · ${W('Peso Bruto','Gross Weight')} "&TEXT(${SH}!G${br},"#,##0")&" lb / "&TEXT(${SH}!H${br},"#,##0")&" kg"`});
    M.push(`A${r+1}:H${r+1}`); H[r]=20; r++;
    const first=r; let n=0;
    LN.forEach(o=>{ item++; const isNew=o.ids.some(id=>NW.has(id)), sl=isNew?15:12, sc=isNew?16:13, sn=isNew?17:14;
      let mat,desc,proj,unit;
      if(o.man){ mat=o.s.man.mat||''; desc=o.s.man.desc; proj=o.s.man.proj||projName(o.key); unit=o.s.man.unit||'EA'; }
      else { const l=o.l, ls=o.ls; mat=l.st; desc=[l.mk!==l.st?l.mk:'',hv(l,'desc',ls),hv(l,'len',ls)].filter(v=>v!==''&&v!=null).join(' · '); proj=ls.project; unit='EA'; }
      R[r]=[{v:item,s:sc},{v:mat,s:sl},{v:desc,s:sl},{v:proj,s:sc},{v:'',s:sc},{v:'',s:sc},{v:unit,s:sc},{v:o.q,s:sn}]; n+=o.q; r++; });
    for(let k=0;k<2;k++){ R[r]=[{v:'',s:25},{v:'',s:25},{v:'',s:25},{v:'',s:25},{v:'',s:25},{v:'',s:25},{v:'',s:25},{v:'',s:25}]; r++; }   // filas libres para agregar a mano
    const last=r-1; itemRanges.push([first,last]);
    R[r]=[{v:`Subtotal ${lab} · ${LN.length} ${LN.length===1?W('línea','line'):W('líneas','lines')}`,s:18,f:`"Subtotal "&${SH}!A${br}&" · "&${SH}!I${br}&IF(${SH}!I${br}=1," ${W('línea','line')}"," ${W('líneas','lines')}")`},{v:'',s:18},{v:'',s:18},{v:'',s:18},{v:'',s:18},{v:'',s:18},{v:'',s:18},{v:n,s:19,f:`${SH}!J${br}`}];
    M.push(`A${r+1}:G${r+1}`); subRows.push(r); r++;
    B.push([{v:lab,s:27},{v:p.type||'',s:27},{v:num(p.L),s:30},{v:num(p.W),s:30},{v:num(p.H),s:30},{v:c,s:28,f:`ROUND(C${br}*D${br}*E${br}*0.000016387064,2)`},{v:lb,s:30},{v:Math.round(lb*0.4536),s:29,f:`ROUND(G${br}*0.4536,0)`},
      {v:LN.length,s:29,f:`COUNT(PL!H${first+1}:H${last+1})`},{v:n,s:29,f:`SUM(PL!H${first+1}:H${last+1})`}]);
    totN+=n; totL+=LN.length; totCbm+=c; totLb+=lb; });
  const nb=pals.length, bl=nb+1, bt=nb+2;
  B.push([{v:'TOTAL',s:26},{v:'',s:26},{v:'',s:26},{v:'',s:26},{v:'',s:26},{v:Math.round(totCbm*100)/100,s:28,f:`SUM(F2:F${bl})`},{v:totLb,s:29,f:`SUM(G2:G${bl})`},{v:Math.round(totLb*0.4536),s:29,f:`SUM(H2:H${bl})`},{v:totL,s:29,f:`SUM(I2:I${bl})`},{v:totN,s:29,f:`SUM(J2:J${bl})`}]);
  // cuadros de resumen
  const K=[[W('BULTOS','PACKAGES'),nb,7,`COUNTA(${SH}!A2:A${bl})`,[0,1]],[W('LÍNEAS','LINES'),totL,7,`${SH}!I${bt}`,[2,2]],[W('CANTIDAD TOTAL','TOTAL QUANTITY'),totN,31,`${SH}!J${bt}`,[3,3]],['CBM (M³)',Math.round(totCbm*100)/100,8,`${SH}!F${bt}`,[4,4]],[W('PESO BRUTO (LB)','GROSS WEIGHT (LB)'),totLb,7,`${SH}!G${bt}`,[5,6]],[W('PESO BRUTO (KG)','GROSS WEIGHT (KG)'),Math.round(totLb*0.4536),7,`${SH}!H${bt}`,[7,7]]];
  K.forEach(([lab,v,st,f,[a,b]])=>{ put(kr,a,{v:lab,s:6}); put(kr+1,a,{v,s:st,f}); for(let c=a+1;c<=b;c++){ put(kr,c,{v:'',s:6}); put(kr+1,c,{v:'',s:st}); } if(b>a) M.push(`${colL(a)}${kr+1}:${colL(b)}${kr+1}`,`${colL(a)}${kr+2}:${colL(b)}${kr+2}`); });
  // total
  R[r]=[{v:`Total ${plno} · ${nb} ${nb===1?W('bulto','package'):W('bultos','packages')} · ${totL} ${W('líneas','lines')} · CBM ${totCbm.toFixed(2)} m³ · ${W('Peso Bruto','Gross Weight')} ${fmtUS(totLb)} lb / ${fmtUS(Math.round(totLb*0.4536))} kg`,s:20,
    f:`"Total ${plno.replace(/"/g,'""')} · "&COUNTA(${SH}!A2:A${bl})&IF(COUNTA(${SH}!A2:A${bl})=1," ${W('bulto','package')}"," ${W('bultos','packages')}")&" · "&${SH}!I${bt}&" ${W('líneas','lines')} · CBM "&TEXT(${SH}!F${bt},"0.00")&" m³ · ${W('Peso Bruto','Gross Weight')} "&TEXT(${SH}!G${bt},"#,##0")&" lb / "&TEXT(${SH}!H${bt},"#,##0")&" kg"`},
    {v:'',s:20},{v:'',s:20},{v:'',s:20},{v:'',s:20},{v:'',s:20},{v:'',s:20},{v:totN,s:21,f:`${SH}!J${bt}`}];
  M.push(`A${r+1}:G${r+1}`); H[r]=22; r++;
  put(r,0,{v:W('CBM y peso bruto se cuentan una sola vez por bulto (kg = lb × 0.4536). Dimensiones y peso bruto se cambian en la hoja BULTOS; las filas amarillas libres sirven para agregar piezas a mano.','CBM and gross weight are counted once per package (kg = lb × 0.4536). Dimensions and gross weight are changed in the PACKAGES sheet; the blank yellow rows are for adding pieces by hand.')+(x.rev>0&&NW.size?W(` Rev ${x.rev}: en amarillo lo agregado desde la versión anterior.`,` Rev ${x.rev}: added since the previous version in yellow.`):''),s:22}); M.push(`A${r+1}:H${r+1}`); H[r]=26; r+=3;
  [[0,1,W('Preparado por','Prepared by')],[3,4,W('Revisado por','Reviewed by')],[6,7,W('Recibido por','Received by')]].forEach(([a,b,lab])=>{ put(r,a,{v:lab,s:23}); for(let c=a+1;c<=b;c++) put(r,c,{v:'',s:23}); M.push(`${colL(a)}${r+1}:${colL(b)}${r+1}`); }); r+=2;
  put(r,0,{v:'LND | CONFIDENTIAL',s:4}); const now=new Date(); put(r,7,{v:`${W('Generado','Generated')} ${now.toLocaleDateString('en-US')} ${now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})}`,s:24});
  for(let i=0;i<R.length;i++) if(!R[i]) R[i]=[];
  const z=new JSZip();
  z.file('[Content_Types].xml',CT(2)); z.file('_rels/.rels',RELS0);
  z.file('xl/workbook.xml',wbXml(['PL',SH],`<definedName name="_xlnm.Print_Titles" localSheetId="0">PL!$${hdrRow+1}:$${hdrRow+1}</definedName><definedName name="_xlnm.Print_Area" localSheetId="0">PL!$A$1:$H$${R.length}</definedName>`));
  z.file('xl/_rels/workbook.xml.rels',wbRels(2)); z.file('xl/styles.xml',PL_STYLES);
  z.file('xl/worksheets/sheet1.xml',sheetXml(R,{cols:[7,14,44,14,16,13,8,15],heights:H,merge:M,portrait:true,margins:0.4}));
  z.file('xl/worksheets/sheet2.xml',sheetXml(B,{cols:[16,16,11,11,11,11,15,15,10,12],heights:{0:30},freeze:1}));
  const fn=`${plno.replace(/[^\w.-]+/g,'_')}${x.rev>0?'_Rev'+x.rev:''}.xlsx`;
  await deliver(z,fn); render(); return fn; }
const fmtUS=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:0});

/* ---------- Excel de despacho del proyecto (registro de escaneos + resumen) ---------- */
const STYLES=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts>
<fonts count="5"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="14"/><name val="Arial"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><color rgb="FF9C0006"/><name val="Arial"/></font></fonts>
<fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1D2326"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFC6EFCE"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFEB9C"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFC7CE"/></patternFill></fill></fills>
<borders count="2"><border/><border><left style="thin"><color rgb="FFB0B7BB"/></left><right style="thin"><color rgb="FFB0B7BB"/></right><top style="thin"><color rgb="FFB0B7BB"/></top><bottom style="thin"><color rgb="FFB0B7BB"/></bottom></border></borders>
<cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="10"><xf/><xf fontId="1" applyFont="1"/>
<xf fontId="2" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf borderId="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf fontId="3" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf fontId="3" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf fontId="4" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="164" borderId="1" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf fontId="3" numFmtId="164" borderId="1" applyFont="1" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf fontId="3" borderId="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
async function download(){
  const ls=L(); if(!ls){ show('bad',t('Carga primero la lista de troquelados.')); return; }
  const k=ls.key, H=ls.headers, HK=ls.hk||H.map(kind), now=new Date(), dstr=now.toLocaleDateString(lang==='en'?'en-US':'es-US');
  const hdr=['#',...H,t('DIBUJO'),t('ESTADO'),t('FECHA'),t('HORA'),t('NO. PALETA')], dwCol=1+H.length;
  const R=[[{v:[ls.project,ls.name].filter(Boolean).join(' · ')+' — '+t('DESPACHO'),s:1}],[t('FECHA')+': '+dstr],[],hdr.map(h=>({v:h,s:2}))];
  const hts={3:30}, pics=[], media=new Map(), imgs=IMGS[k]||new Map();
  const SC=S.filter(s=>s.key===k); let gn=0,gw=0,ga=0;
  const byPal=new Map(); SC.forEach(s=>{ if(!byPal.has(s.pal)) byPal.set(s.pal,[]); byPal.get(s.pal).push(s); });
  for(const [pid,arr] of byPal){ const p=palOf(pid); let n=0,w=0,a=0;
    arr.forEach(s=>{ const l=s.li>=0?ls.lines[s.li]:null, d=new Date(s.ts), q=parse(s.code), row=[{v:S.indexOf(s)+1,s:3}];
      HK.forEach((kk,hi)=>{ let v=l?hv(l,kk,ls):''; if(!l){ if(s.man){ if(kk==='stamp') v=s.man.mat; if(kk==='desc') v=s.man.desc; if(kk==='qty') v=nOf(s); } else { if(kk==='mark') v=q.mk; if(kk==='stamp') v=q.st; } }
        if(l&&kk==='qty'&&(l.small||nOf(s)>1)) v=nOf(s); row.push({v:v===''||v==null?'':v,s:typeof v==='number'&&(kk==='wt'||kk==='sa')?7:3}); });
      row.push({v:'',s:3}); row.push({v:stTxt(s.status),s:s.status==='ok'||s.status==='man'?4:s.status==='warn'?5:6});
      row.push({v:d.toLocaleDateString(lang==='en'?'en-US':'es-US'),s:3}); row.push({v:d.toLocaleTimeString(lang==='en'?'en-US':'es-US',{hour:'2-digit',minute:'2-digit'}),s:3}); row.push({v:p?p.no:'',s:3});
      R.push(row); const ri=R.length-1;
      const im=l&&l.img&&imgs.get(l.img); if(im){ hts[ri]=62; const kk='d:'+l.img; if(!media.has(kk)) media.set(kk,{f:'dw'+(media.size+1)+'.'+(im.ext==='jpeg'?'jpeg':'png'),im}); const sc=Math.min(1,(180*9525)/im.cx,(74*9525)/im.cy); pics.push({r:ri,c:dwCol,img:media.get(kk).f,cx:Math.round(im.cx*sc),cy:Math.round(im.cy*sc)}); }
      if(good(s)){ const q2=nOf(s); n+=q2; if(l){ w+=l.wt*q2; a+=l.sa*q2; } else if(s.man) w+=num(s.man.wt)*q2; } });
    R.push([{v:`${t('Total paleta')} ${p?p.no:'—'} · ${fmt(n)} ${t('piezas')} · ${fmt(w)} lb · ${fmt(a,1)} ft²`,s:9}]); R.push([]); gn+=n; gw+=w; ga+=a; }
  R.push([{v:`${t('Total despachado')} · ${fmt(gn)} ${t('piezas')} · ${fmt(gw)} lb · ${fmt(ga,1)} ft²`,s:9}]);
  const wid=kk=>kk==='desc'?20:kk==='mark'?18:kk==='len'?13:kk==='tipo2'?13:kk==='tipo'?14:kk==='coat'?12:kk==='wt'||kk==='sa'?12:9;
  const cols=[5,...HK.map(wid),27,18,11,12,14];
  const st=projStats(k);
  const RS=[[{v:[ls.project,ls.name].filter(Boolean).join(' · ')+' — '+t('Resumen'),s:1}],[],[t('HOJA'),...H,t('DESPACHADO'),t('PENDIENTE')].map(h=>({v:h,s:2}))];
  ls.lines.forEach((l,i)=>{ const n=st.sh[i], p=Math.max(0,l.qty-n); RS.push([{v:l.sheet,s:3},...HK.map(kk=>({v:hv(l,kk,ls)??'',s:3})),{v:n,s:n>=l.qty?4:n>0?5:3},{v:p,s:p?3:4}]); });
  const z=new JSZip(); const n1=t('DESPACHO').slice(0,31), n2=t('Resumen').toUpperCase().slice(0,31);
  z.file('[Content_Types].xml',CT(2,'<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>')); z.file('_rels/.rels',RELS0);
  z.file('xl/workbook.xml',wbXml([n1,n2],`<definedName name="_xlnm.Print_Titles" localSheetId="0">'${xe(n1)}'!$4:$4</definedName><definedName name="_xlnm.Print_Titles" localSheetId="1">'${xe(n2)}'!$3:$3</definedName>`));
  z.file('xl/_rels/workbook.xml.rels',wbRels(2)); z.file('xl/styles.xml',STYLES);
  z.file('xl/worksheets/sheet1.xml',sheetXml(R,{cols,heights:hts,freeze:4,drawing:pics.length>0}));
  z.file('xl/worksheets/sheet2.xml',sheetXml(RS,{cols:[16,...HK.map(wid),12,12],heights:{2:30},freeze:3,filter:`A3:${colL(H.length+2)}${RS.length}`}));
  if(pics.length){
    z.file('xl/worksheets/_rels/sheet1.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing1.xml"/></Relationships>');
    const ids=new Map(); let rel='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
    media.forEach(m=>{ const id='rId'+(ids.size+1); ids.set(m.f,id); rel+=`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${m.f}"/>`; z.file('xl/media/'+m.f,m.im.b64,{base64:true}); });
    z.file('xl/drawings/_rels/drawing1.xml.rels',rel+'</Relationships>');
    const E=9525; let dr='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">';
    pics.forEach((p,i)=>{ const cw=Math.round(((cols[p.c]||10)*7+5)*E), off=Math.max(2*E,Math.round((cw-p.cx)/2)); dr+=`<xdr:oneCellAnchor><xdr:from><xdr:col>${p.c}</xdr:col><xdr:colOff>${off}</xdr:colOff><xdr:row>${p.r}</xdr:row><xdr:rowOff>${Math.max(2*E,Math.round(((hts[p.r]||15)*4/3*E-p.cy)/2))}</xdr:rowOff></xdr:from><xdr:ext cx="${p.cx}" cy="${p.cy}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="${i+2}" name="Pic ${i+1}"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="${ids.get(p.img)}"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill><xdr:spPr><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor>`; });
    z.file('xl/drawings/drawing1.xml',dr+'</xdr:wsDr>'); }
  const pad=n=>String(n).padStart(2,'0'), fn=`${(ls.project||'Proyecto').replace(/[^\w.-]+/g,'_')}_${t('DESPACHO')}_${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}.xlsx`;
  return deliver(z,fn); }
$('xlsBtn').onclick=()=>download().catch(e=>show('bad',String(e.message||e)));
window.__desp={scan,download,genPL,get LISTS(){return LISTS},get S(){return S},get PALS(){return PALS},get PLS(){return PLS},parseList,readXlsx};

/* ---------- instalar como app ---------- */
let instEv=null; const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw',e));
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); instEv=e; if(!standalone()){ $('instCard').hidden=false; $('instBtn').hidden=false; } });
window.addEventListener('appinstalled',()=>{ $('instCard').hidden=true; });
if(!standalone()&&/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document){ $('instCard').hidden=false; $('instBtn').hidden=true; $('instIos').hidden=false; }
$('instBtn').onclick=async()=>{ if(!instEv) return; instEv.prompt(); try{ await instEv.userChoice; }catch(e){} instEv=null; $('instCard').hidden=true; };
paintLang();
Promise.all(keys().map(async k=>{ const a=await IDB.get('imgs:'+k); IMGS[k]=new Map(a||[]); }));
})();
