import {applyVehicleLink} from './vehicle-link.mjs?v=20261203-model-review';
import {clamp,lineAngle,threeAngle,segmentDistance,csvCell} from './geometry.mjs';
import {pixelLength,scaleMmPerPixel,lengthMillimetres,clearanceToBaselineMillimetres,projectPointToBaseline,parseMetricTireSize} from './measurement.mjs?v=20261110-scale';
import {buildMeasurementReport} from './pdf-report.mjs?v=20261203-model-review';
const $=id=>document.getElementById(id);
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=u=>{if(typeof u!=='string'||!u.trim())return '#';try{const x=new URL(u,location.href);return ['https:','http:'].includes(x.protocol)?x.href:'#'}catch{return '#'}};
const link=(url,label)=>`<a href="${escapeHTML(safeURL(url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
const copy=x=>JSON.parse(JSON.stringify(x));
const STORAGE='afv-8x8-lab-v1';
const TYPES={select:'선택',scale:'축척 기준',length:'길이',clearance:'지상고',line:'직선 각도',angle:'세 점 각도',baseline:'지면 기준선',eye:'눈 위치',pen:'펜',pan:'이동'};
const HINTS={scale:'실제 길이를 아는 구간의 양 끝을 클릭하거나 드래그하세요. 위에서 실제 길이를 입력하고 적용합니다. 타이어를 쓴다면 림이 아닌 타이어 바깥 지름을 지정하세요.',length:'사진 위 두 점을 클릭하거나 드래그하세요. 설정한 축척으로 두 점 사이 길이(mm)를 계산합니다.',clearance:'지면 기준선을 먼저 그린 후, 측정할 차체 하단 점을 클릭하세요. 지면 선까지의 수직거리를 지상고 추정값으로 표시합니다.',select:'기록을 클릭해 선택하고 끝점을 드래그해 수정합니다. 방향키: 1 px 이동 · Shift+방향키: 10 px · Delete: 삭제',line:'사진 위 두 점을 클릭하거나 드래그하세요. 기준선에 대한 작은 각도(0–90°)를 표시합니다.',angle:'첫 번째 끝점 → 꼭짓점 → 두 번째 끝점 순서로 세 점을 클릭하세요. 내각(0–180°)을 표시합니다.',baseline:'사진 속 지면을 따라 두 점을 찍거나 드래그하세요. 현재 차량의 직선 각도 기준이 됩니다.',eye:'사진을 클릭해 사용자가 추정한 조종수 눈 위치를 표시하세요. 실제 설계 좌표가 아닙니다.',pen:'사진 위에서 드래그하여 자유롭게 표시하세요.',pan:'사진을 드래그해 이동합니다. 마우스 휠 또는 + / − 버튼으로 확대·축소합니다.'};
const ICONS={scale:'<path d="M3 7h18v10H3zM7 7v5m5-5v3m5-3v5"/>',length:'<path d="M3 12h18M6 9l-3 3 3 3m12-6 3 3-3 3M3 5v14m18-14v14"/>',clearance:'<path d="M3 20h18M12 4v13M9 7l3-3 3 3M9 14l3 3 3-3M4 4h16"/>',select:'<path d="m5 3 13 8-6 2-3 6z"/>',line:'<path d="m4 18 16-12M4 18h16"/><circle cx="4" cy="18" r="1.5"/><circle cx="20" cy="6" r="1.5"/>',angle:'<path d="m4 4 8 15 8-15M9 13q3-2 6 0"/>',baseline:'<path d="M3 15h18M4 19l3-4m3 4 3-4m3 4 3-4"/>',eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',pen:'<path d="m4 16-1 5 5-1L20 8l-4-4ZM13 7l4 4"/>',pan:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>'};
let vehicles=[],editors={},docs=Object.create(null),histories=Object.create(null),selectedId=null,toastTimer,confirmAction;
let referenceDrafts=Object.create(null);
const specificationSelections=Object.create(null);
let pdfExporting=false;
let linkedSelectionPending = false;
const state={tab:'studio',active:'a',slots:{a:'k808',b:'boxer'},dual:false,tool:'line',color:'#f46b35',width:3,sort:'name',sortDir:1,query:''};
const emptyDoc=()=>({annotations:[],flip:false,imageData:null,imageName:null,dimensions:null});
const getDoc=id=>docs[id]||(docs[id]=emptyDoc());
const currentId=()=>state.slots[state.active];
const currentVehicle=()=>vehicles.find(v=>v.id===currentId());
const currentEditor=()=>editors[state.active];
const activeDoc=()=>getDoc(currentId());
const baseline=d=>d.annotations.find(a=>a.type==='baseline')?.points;
const valueText=f=>f?.display||'공개 자료 미확인';
function statusLabel(status){return status==='verified'?'자료 확인':status==='limited'?'조건 확인 필요':'미확인'}
function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3400)}
function askConfirm(title,message,action,label='지우기'){confirmAction=action;$('confirm-title').textContent=title;$('confirm-message').textContent=message;$('confirm-yes').textContent=label;$('confirm-dialog').showModal()}
function save(){
 linkedSelectionPending = false;
 try{localStorage.setItem(STORAGE,JSON.stringify({version:2,docs,slots:state.slots,dual:state.dual}));$('save-state').textContent='기기에 자동 저장됨'}
 catch{$('save-state').textContent='프로젝트 파일로 저장하세요';toast('기기 저장 공간이 부족하거나 저장이 제한되어 있습니다. 프로젝트 JSON을 저장하세요.')}
}
function pushHistory(id){const h=histories[id]||(histories[id]={undo:[],redo:[]});h.undo.push(copy(getDoc(id)));if(h.undo.length>40)h.undo.shift();h.redo=[];updateControls()}
function restoreHistory(direction){const id=currentId(),h=histories[id];if(!h||!h[direction].length)return;const other=direction==='undo'?'redo':'undo';h[other].push(copy(getDoc(id)));docs[id]=h[direction].pop();delete referenceDrafts[id];selectedId=null;save();currentEditor()?.loadImage();renderAnnotations();updateControls()}

const unitFactor=unit=>({mm:1,cm:10,m:1000}[unit]||1);
const scaleReference=d=>d.annotations.find(a=>a.type==='scale');
function calibratedScale(d){const r=scaleReference(d);return r&&d.dimensions?scaleMmPerPixel(r.points,r.realMm,...d.dimensions):null}
const mmText=n=>Number.isFinite(n)?n.toLocaleString('ko-KR',{maximumFractionDigits:1}):'—';
function referenceInputMm(){const draft=referenceDrafts[currentId()],r=scaleReference(activeDoc()),raw=draft?draft.value:r?.realMm??'',value=Number(raw)*unitFactor(draft?.unit||'mm');return raw!==''&&Number.isFinite(value)&&value>0&&value<=10000000?value:null}
function annotationValue(a,d){
 if(a.type==='line'||a.type==='angle')return angleText(a,d);
 if(a.type==='scale')return a.realMm?mmText(a.realMm)+' mm 기준':'실제 길이 입력 필요';
 if(!['length','clearance'].includes(a.type))return '';
 const scale=calibratedScale(d);if(!scale)return '축척 필요';
 const dims=d.dimensions||[0,0];if(a.type==='clearance'&&!baseline(d))return '지면 기준선 필요';
 const value=a.type==='length'?lengthMillimetres(a.points,scale,...dims):clearanceToBaselineMillimetres(a.points[0],baseline(d),scale,...dims);
 return value===null?'측정 불가':'≈ '+mmText(value)+' mm';
}
function annotationDrawPoints(a,d){if(a.type!=='clearance')return a.points;const foot=projectPointToBaseline(a.points[0],baseline(d),...(d.dimensions||[0,0]));return foot?[foot,a.points[0]]:a.points}
function scaleSummary(d){const r=scaleReference(d),scale=calibratedScale(d);return scale?`${mmText(r.realMm)} mm / ${scale.toFixed(3)} mm/px · ${r.referenceNote||'사용자 입력'}`:'축척 미설정'}
function publicDimensions(v){return (v?.calibrationSpecs||[]).filter(f=>Number.isFinite(f.valueMm)&&f.valueMm>0)}
function dimensionRows(v){return publicDimensions(v).map(f=>({label:f.label,value:mmText(f.valueMm)+' mm',note:[f.definition,f.note,(f.sourceIds||[]).join(', ')].filter(Boolean).join(' · ')}))}
function renderSpecificationReference(){
 const v=currentVehicle(),items=publicDimensions(v),select=$('spec-reference');
 select.innerHTML='<option value="">공개 높이·치수 선택</option>'+items.map(f=>`<option value="${escapeHTML(f.id)}">${escapeHTML(f.label)} · ${mmText(f.valueMm)} mm${f.status==='limited'?' · 조건 확인':''}</option>`).join('');
 select.value=specificationSelections[v.id]||'';select.disabled=!items.length;
 const f=items.find(item=>item.id===select.value);$('use-spec-reference').disabled=!f;
 $('spec-reference-definition').textContent=f?f.definition||'출처에 측정 기준점이 명시되지 않았습니다.':v.calibrationNote||'차량 높이를 먼저 확인하세요. 사진과 제원의 형식·높이 기준점이 같을 때만 기준 길이로 사용할 수 있습니다.';
 $('spec-reference-note').textContent=f?[f.note,f.dimension==='width'?'전폭은 정면·후면 사진에서 사용하세요. 측면 사진에서는 전폭을 지정할 수 없습니다.':''].filter(Boolean).join(' '):'선택한 제원은 입력 예시입니다. 실제 사진의 기준 구간은 직접 지정합니다.';
 $('spec-reference-links').innerHTML=f?(v.sources||[]).filter(source=>(f.sourceIds||[]).includes(source.id)).map(source=>link(source.url,source.publisher+' · '+source.title)).join('<br>'):'';
 $('spec-reference-list').innerHTML=items.length?items.map(f=>`<span><b>${escapeHTML(f.label)}</b> ${mmText(f.valueMm)} mm</span>`).join(''):'<span>해당 형식의 정확한 공개 치수 미확인 · 실제로 알고 있는 길이를 직접 입력하세요.</span>';
}
function useSpecificationReference(){
 const v=currentVehicle(),f=publicDimensions(v).find(item=>item.id===$('spec-reference').value);if(!f)return;
 const source=(v.sources||[]).filter(item=>(f.sourceIds||[]).includes(item.id)).map(item=>item.publisher).join('/');
 referenceDrafts[v.id]={value:String(f.valueMm),unit:'mm',note:`공개 제원 · ${f.label} ${mmText(f.valueMm)} mm · ${f.definition||'높이 기준점 미명시'} · ${source}${f.status==='limited'?' · 사진/조건 일치 확인 필요':''}`.slice(0,300)};
 renderScalePanel();setTool('scale');toast('제원값을 입력했습니다. 같은 기준점의 구간을 지정한 뒤 적용하세요.');
}
async function exportMeasurementPDF(slots=state.dual?['a','b']:['a']){
 if(pdfExporting)return;const selected=slots.map(slot=>editors[slot]).filter(Boolean);
 if(!selected.length||selected.some(ed=>!ed.loaded)){toast('모든 선택 차량의 사진을 불러온 뒤 PDF를 저장하세요.');return}
 pdfExporting=true;const button=$('export-pdf'),previous=button.textContent;button.disabled=true;button.textContent='PDF 만드는 중…';
 try{
  const reportVehicles=selected.map(ed=>{const v=ed.vehicle,d=getDoc(ed.id);return {name:v.name,variant:v.variant,sceneCanvas:ed.snapshotCanvas(),scaleSummary:scaleSummary(d),measurements:d.annotations.map(a=>({label:a.label||TYPES[a.type],type:TYPES[a.type],value:annotationValue(a,d)||'—'})),specs:[...(v.calibrationNote?[{label:'치수 적용 조건',value:'사진과 대조 필요',note:v.calibrationNote}]:[]),...dimensionRows(v),...vehicleFacts(v).map(f=>({label:f.label,value:valueText(f),note:f.note||''}))],sources:[...(v.sources||[]).map(item=>({title:item.id+' · '+item.publisher+' · '+item.title,url:item.url})),...(!d.imageData?[{title:'사진 출처 · '+(v.image?.author||''),url:v.image?.pageUrl}]:[])],photoCredit:d.imageData?'사용자 업로드 사진 · '+(d.imageName||'이름 미지정'):v.image?.author+' / '+v.image?.license,photoNote:d.imageData?'사용자 사진의 형식·촬영 방향·제원 일치를 확인하세요.':v.image?.note||''}});
  const pdf=await buildMeasurementReport({vehicles:reportVehicles,createdAt:new Date()});
  downloadBlob(pdf,`8x8-${selected.map(ed=>ed.id).join('-')}-measurement-${new Date().toISOString().slice(0,10)}.pdf`);toast('측정 사진·기록·축척·공개 제원·출처를 PDF로 저장했습니다.');
 }catch(error){console.error('PDF export failed',error);toast('PDF를 만들지 못했습니다. 사진 로딩을 확인한 뒤 다시 시도하세요.')}finally{pdfExporting=false;button.disabled=false;button.textContent=previous}
}
function renderScalePanel(){
 if(!vehicles.length)return;renderSpecificationReference();const d=activeDoc(),v=currentVehicle(),r=scaleReference(d),draft=referenceDrafts[currentId()]||{value:r?.realMm??'',unit:'mm'},scale=calibratedScale(d),tire=parseMetricTireSize(v.tires?.value);
 $('reference-vehicle').textContent=`${state.active.toUpperCase()} · ${v.name}`;
 $('reference-length').value=draft.value;$('reference-unit').value=draft.unit;
 $('scale-status').textContent=scale?`축척 적용됨 · ${scale.toFixed(3)} mm/px (원본 사진 기준)` :r?'기준 구간 지정됨 · 실제 길이를 입력하고 적용하세요.':'① 기준 구간 지정 → ② 실제 길이 입력 → ③ 길이·지상고 측정';
 $('scale-status').classList.toggle('is-calibrated',Boolean(scale));
 $('scale-reference-detail').textContent=r?`기준 구간 ${pixelLength(r.points,...(d.dimensions||[0,0]))?.toFixed(1)||'—'} px · ${r.referenceNote||'실제 길이 미입력'}`:'차량·사진마다 별도의 축척을 사용합니다.';
 $('tire-reference-title').textContent=tire?`${tire.designation} → 계산 외경 ${mmText(tire.theoreticalDiameterMm)} mm`:`공개 타이어: ${v.tires?.display||'미확인'}`;
 $('use-tire-reference').disabled=!tire;
 $('tire-reference-note').textContent=tire?`${tire.rimUnit==='mm'?`림 ${tire.rimDiameterMm} mm`:`림 ${tire.rimDiameterIn} in × 25.4`} + 2 × ${tire.sectionWidthMm} × ${tire.aspectRatioPercent}/100. 규격상 계산값이며 제품 외경·하중 변형·원근에 따라 다릅니다.`:v.tires?.value?'편평비가 없는 규격은 외경을 자동 추정하지 않습니다. 해당 타이어 제품의 외경 또는 알고 있는 다른 길이를 입력하세요.':'해당 차량의 확정 타이어 규격이 없어 예시를 제공하지 않습니다. 알고 있는 길이를 직접 입력하세요.';
 $('tire-fitment-note').textContent=v.tires?.note||'';
 const source=(v.sources||[]).find(s=>(v.tires?.sourceIds||[]).includes(s.id));
 $('tire-reference-links').innerHTML=(source?link(source.url,'차량 타이어 규격 출처')+' · ':'')+link('https://www.michelinman.com/auto/auto-tips-and-advice/tires-101/tire-markings-explained','규격 읽는 법');
}
function applyReference(){const d=activeDoc(),ref=scaleReference(d),mm=referenceInputMm();if(!ref){toast('먼저 축척 기준 도구로 사진 위 기준 구간을 그리세요.');setTool('scale');return}if(mm===null){toast('0보다 크고 10,000,000 mm 이하인 실제 길이를 입력하세요.');$('reference-length').focus();return}if(scaleMmPerPixel(ref.points,mm,...(d.dimensions||[0,0]))===null){toast('서로 다른 두 점으로 충분히 긴 기준 구간을 지정하세요.');return}pushHistory(currentId());ref.realMm=mm;ref.referenceNote=referenceDrafts[currentId()]?.note||ref.referenceNote||'사용자 직접 입력';delete referenceDrafts[currentId()];save();renderAnnotations();currentEditor()?.draw();renderTable();toast('축척을 적용했습니다. 길이 도구 또는 지면 기준선·지상고 도구를 사용하세요.')}

function newAnnotation(type,points){return {id:crypto.randomUUID?.()||`a${Date.now()}${Math.random()}`,type,points:copy(points),color:type==='baseline'?'#507ca0':type==='scale'?'#167d71':state.color,width:state.width,label:type==='eye'?'조종수 눈 위치 (사용자 추정)':type==='baseline'?'지면 기준선':type==='scale'?'축척 기준 구간':`${TYPES[type]} ${activeDoc().annotations.filter(a=>a.type===type).length+1}`}}
function addAnnotation(editor,type,points){
 const id=editor.id,d=getDoc(id);if(type==='clearance'&&(!calibratedScale(d)||!baseline(d))){toast('축척과 지면 기준선을 먼저 지정하세요.');return}
 if(type==='length'&&!calibratedScale(d)){toast('축척 기준 구간과 실제 길이를 먼저 지정하세요.');return}
 if(!['eye','pen','clearance'].includes(type)){
  const a=type==='angle'?threeAngle(points,editor.iw,editor.ih):lineAngle(points,null,editor.iw,editor.ih);
  if(a===null){toast('서로 다른 점을 지정하세요. 너무 짧은 선은 측정할 수 없습니다.');return}
 }
 const previousMm=type==='scale'?referenceInputMm():null,previousNote=referenceDrafts[id]?.note||scaleReference(d)?.referenceNote||'사용자 직접 입력';
 pushHistory(id);if(type==='baseline'||type==='scale')d.annotations=d.annotations.filter(a=>a.type!==type);
 const a=newAnnotation(type,points);if(type==='scale'){a.realMm=previousMm;a.referenceNote=previousNote;delete referenceDrafts[id]}d.annotations.push(a);selectedId=a.id;save();renderAnnotations();editor.draw();updateControls();
}
function annotationAngle(a,d){const [w,h]=d.dimensions||[1,1];return a.type==='line'?lineAngle(a.points,baseline(d),w,h):a.type==='angle'?threeAngle(a.points,w,h):null}
function angleText(a,d){const n=annotationAngle(a,d);return n===null?'—':`${n.toFixed(1)}°`}
function deleteSelected(){if(!selectedId)return;const d=activeDoc();if(!d.annotations.some(a=>a.id===selectedId))return;pushHistory(currentId());d.annotations=d.annotations.filter(a=>a.id!==selectedId);delete referenceDrafts[currentId()];selectedId=null;save();renderAnnotations();currentEditor()?.draw();updateControls()}
function setTool(tool){if(!TYPES[tool])return;if(vehicles.length&&['length','clearance'].includes(tool)){if(!calibratedScale(activeDoc())){toast('축척 기준 구간과 실제 길이를 먼저 지정하세요.');return}if(tool==='clearance'&&!baseline(activeDoc())){toast('지면 기준선 도구로 사진 속 지면을 먼저 그리세요.');return}}state.tool=tool;for(const ed of Object.values(editors)){ed.draft=null;ed.interaction=null;ed.draw();ed.canvas.style.cursor=tool==='pan'?'grab':tool==='select'?'default':'crosshair'};document.querySelectorAll('[data-tool]').forEach(b=>{b.classList.toggle('active',b.dataset.tool===tool);b.setAttribute('aria-pressed',String(b.dataset.tool===tool))});$('tool-hint').textContent=HINTS[tool]}
function setActive(slot){if(state.active===slot)return;state.active=slot;selectedId=null;for(const [key,ed] of Object.entries(editors)){ed.card.classList.toggle('focused',key===slot);ed.draw()};renderVehicleList();renderAnnotations();updateControls()}
function chooseVehicle(id,slot=state.active){if(!vehicles.some(v=>v.id===id))return;const other=slot==='a'?'b':'a',old=state.slots[slot];if(state.slots[other]===id)state.slots[other]=old;state.slots[slot]=id;state.active=slot;selectedId=null;save();mountEditors();renderVehicleList();renderAnnotations();renderTable()}
function setTab(tab){state.tab=tab;document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));for(const name of ['studio','compare','sources'])$(name+'-tab').hidden=name!==tab;if(tab==='studio')Object.values(editors).forEach(e=>e.resize());if(tab==='compare')renderTable()}
function showSources(id){setTab('sources');const el=$('source-'+id);if(el){el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'})}}
let lastReportedVehicle;
function reportActiveVehicle() {
 const selected = currentVehicle();
 if (!selected || selected.id === lastReportedVehicle) return;
 const userSelected = lastReportedVehicle !== undefined;
 lastReportedVehicle = selected.id;
 const vehicle = selected.equipmentId || selected.id;
 if (userSelected && new URLSearchParams(location.search).has('vehicle')) {
   const url = new URL(location.href);
   url.searchParams.set('vehicle', vehicle);
   window.history.replaceState(window.history.state, '', url);
 }
 if (window.parent !== window) {
   window.parent.postMessage({type: 'vehicle-lab-selection', vehicle, userSelected}, location.origin);
 }
}
function exteriorLink(vehicle) {
 if (!vehicle.equipmentId) return '';
 const id = encodeURIComponent(vehicle.equipmentId);
 return `<a class="exterior-link" href="../equipment/${id}/#vehicle-3d" target="_top">3D 외형 보기</a>`;
}
function renderVehicleList(){
 reportActiveVehicle();
 const query=state.query.toLocaleLowerCase();const list=vehicles.filter(v=>[v.name,v.country,v.variant,v.id].join(' ').toLocaleLowerCase().includes(query));
 $('vehicle-list').innerHTML=list.length?list.map(v=>{const slot=state.slots.a===v.id?'A':state.slots.b===v.id&&state.dual?'B':'';return `<button class="vehicle-item ${v.id===currentId()?'active':''}" data-vehicle="${escapeHTML(v.id)}" title="${escapeHTML(v.name+' 선택')}"><img class="vehicle-thumb" src="${escapeHTML(v.image?.src||'')}" alt="${escapeHTML(v.name+' 참고 사진')}" loading="lazy"><span class="vehicle-info"><b>${escapeHTML(v.name)}</b><small>${escapeHTML(v.country)}</small></span>${slot?`<span class="slot-tag ${slot==='B'?'secondary':''}">${slot}</span>`:''}</button>`}).join(''):'<p class="loading">검색 결과가 없습니다.</p>';
 $('vehicle-list').querySelectorAll('[data-vehicle]').forEach(b=>b.addEventListener('click',()=>chooseVehicle(b.dataset.vehicle)));
 $('vehicle-count').textContent=`${vehicles.length} MODELS`;document.querySelector('[data-tab=compare] span').textContent=vehicles.length;
}
const factLabels = {weight:'공개 중량', clearance:'지상고', tires:'타이어 규격', driver:'조종수 위치', crew:'승무원'};
function vehicleFacts(v) {
 return Object.entries(factLabels).filter(([key]) => v[key]).map(([key,label]) => ({label, ...v[key]}));
}
function statHTML(v) {
 // For the new model records, show documented dimensions in the space once reserved for wheel/driver data.
 const dims = v.driver ? [] : publicDimensions(v).map(f => ({label:f.label, display:mmText(f.valueMm)+' mm', status:f.status, note:f.definition}));
 const cards = [...dims, ...vehicleFacts(v)].slice(0,4);
 return cards.map(f => `<div class="spec-cell"><span class="spec-label">${escapeHTML(f.label)}</span><strong class="spec-value">${escapeHTML(valueText(f))}</strong><small><span class="status-dot ${escapeHTML(f.status||'unknown')}"></span>${escapeHTML(f.note||statusLabel(f.status))}</small></div>`).join('');
}
function mountEditors(){
 for(const ed of Object.values(editors))ed.destroy();editors={};$('editor-grid').classList.toggle('dual',state.dual);
 const slots=state.dual?['a','b']:['a'];if(!state.dual)state.active='a';
 $('editor-grid').innerHTML=slots.map(slot=>{const v=vehicles.find(v=>v.id===state.slots[slot]);return `<article class="editor-card ${state.active===slot?'focused':''}" data-editor="${slot}"><div class="editor-heading"><div class="editor-name"><span class="panel-letter">${slot.toUpperCase()}</span><b>${escapeHTML(v.name)}</b><small>${escapeHTML(v.variant || v.country)}</small></div><div class="editor-links">${exteriorLink(v)}<select data-action="vehicle" aria-label="${slot.toUpperCase()} 패널 차량 선택">${vehicles.map(o=>`<option value="${escapeHTML(o.id)}" ${o.id===v.id?'selected':''}>${escapeHTML(o.name)}</option>`).join('')}</select></div></div><div class="canvas-stage"><canvas tabindex="0" role="img" aria-label="${escapeHTML(v.name)} 사진 각도·길이 측정 영역. 도구를 선택하고 사진 위의 점을 지정하세요."></canvas><div class="canvas-corner">${escapeHTML(v.name.toUpperCase())}</div><div class="canvas-bottom-label"><span data-label="orientation"></span><span data-label="reference"></span></div><div class="canvas-error" hidden></div></div><div class="viewport-bar"><div class="viewport-controls"><button data-action="zoom-out" aria-label="축소" title="축소">−</button><span class="zoom-value">100%</span><button data-action="zoom-in" aria-label="확대" title="확대">+</button><button data-action="fit" title="사진 전체 맞춤">전체 맞춤</button><button data-action="flip" title="보기만 좌우 반전">좌우 반전</button></div><div class="image-actions"><button data-action="upload">내 사진</button><button data-action="original" hidden>원본 복원</button><button data-action="png">PNG 저장 ↓</button><button data-action="pdf">PDF 저장 ↓</button></div></div><div class="spec-grid">${statHTML(v)}</div><div class="photo-note"><span>${escapeHTML(v.image?.viewQuality||'촬영 방향 확인 필요')} · ${escapeHTML(v.image?.note||'사진은 실측 도면이 아닙니다.')}</span><a href="${escapeHTML(safeURL(v.image?.pageUrl))}" target="_blank" rel="noopener noreferrer">사진 출처 ↗</a></div></article>`}).join('');
 for(const slot of slots){const card=document.querySelector(`[data-editor="${slot}"]`);editors[slot]=new Editor(slot,card,vehicles.find(v=>v.id===state.slots[slot]));}
 setTool(state.tool);updateControls();
}
class Editor{
 constructor(slot,card,vehicle){this.slot=slot;this.card=card;this.vehicle=vehicle;this.id=vehicle.id;this.canvas=card.querySelector('canvas');this.ctx=this.canvas.getContext('2d');this.stage=card.querySelector('.canvas-stage');this.zoom=1;this.pan={x:0,y:0};this.iw=1;this.ih=1;this.loaded=false;this.draft=null;this.hover=null;this.interaction=null;this.token=0;this.dead=false;
  card.addEventListener('pointerdown',()=>setActive(slot));card.addEventListener('focusin',()=>setActive(slot));card.querySelector('[data-action=vehicle]').addEventListener('change',e=>chooseVehicle(e.target.value,slot));
  card.querySelector('[data-action=zoom-in]').addEventListener('click',()=>this.setZoom(this.zoom*1.25));card.querySelector('[data-action=zoom-out]').addEventListener('click',()=>this.setZoom(this.zoom/1.25));card.querySelector('[data-action=fit]').addEventListener('click',()=>this.fit());
  card.querySelector('[data-action=flip]').addEventListener('click',()=>{pushHistory(this.id);getDoc(this.id).flip=!getDoc(this.id).flip;save();this.draw();this.updateLabels()});
  card.querySelector('[data-action=upload]').addEventListener('click',()=>{setActive(slot);$('image-file').click()});
  card.querySelector('[data-action=original]').addEventListener('click',()=>askConfirm('수집 사진으로 복원','내 사진과 현재 주석을 지우고 수집한 원본 사진으로 복원합니다. 실행 취소할 수 있습니다.',()=>{pushHistory(this.id);docs[this.id]=emptyDoc();delete referenceDrafts[this.id];selectedId=null;save();this.loadImage();renderAnnotations()},'복원'));
  card.querySelector('[data-action=png]').addEventListener('click',()=>this.exportPNG());
  card.querySelector('[data-action=pdf]').addEventListener('click',()=>exportMeasurementPDF([this.slot]));
  this.canvas.addEventListener('pointerdown',e=>this.down(e));this.canvas.addEventListener('pointermove',e=>this.move(e));this.canvas.addEventListener('pointerup',e=>this.up(e));this.canvas.addEventListener('pointercancel',()=>this.cancel());this.canvas.addEventListener('wheel',e=>{e.preventDefault();setActive(slot);const r=this.canvas.getBoundingClientRect();this.setZoom(this.zoom*(e.deltaY<0?1.12:1/1.12),{x:e.clientX-r.left,y:e.clientY-r.top})},{passive:false});
  this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(this.stage);this.loadImage();
 }
 destroy(){this.dead=true;this.token++;this.observer.disconnect()}
 loadImage(){const token=++this.token,d=getDoc(this.id);this.loaded=false;this.draft=null;this.zoom=1;this.pan={x:0,y:0};const img=new Image();img.crossOrigin='anonymous';this.img=img;const error=this.card.querySelector('.canvas-error');error.hidden=false;error.textContent='사진을 불러오는 중입니다.';
  img.onload=()=>{if(this.dead||token!==this.token)return;this.loaded=true;this.iw=img.naturalWidth;this.ih=img.naturalHeight;getDoc(this.id).dimensions=[this.iw,this.ih];error.hidden=true;this.resize();this.updateLabels();if(this.slot===state.active)renderAnnotations();if(!linkedSelectionPending)save()};
  img.onerror=()=>{if(this.dead||token!==this.token)return;error.hidden=false;error.textContent='사진을 불러오지 못했습니다. 출처 링크를 확인하거나 내 사진을 선택하세요.';this.draw();this.updateLabels()};
  img.src=d.imageData||this.vehicle.image?.src||'';this.resize();this.updateLabels();
 }
 resize(){const r=this.stage.getBoundingClientRect();if(r.width<1||r.height<1)return;this.cw=r.width;this.ch=r.height;const dpr=Math.min(devicePixelRatio||1,3);this.canvas.width=Math.round(this.cw*dpr);this.canvas.height=Math.round(this.ch*dpr);this.ctx.setTransform(dpr,0,0,dpr,0,0);this.draw()}
 transform(){const scale=Math.min((this.cw-40)/this.iw,(this.ch-58)/this.ih)*this.zoom;return {scale,left:this.cw/2+this.pan.x-this.iw*scale/2,top:this.ch/2+this.pan.y-this.ih*scale/2}}
 screen(p){const t=this.transform(),x=getDoc(this.id).flip?1-p.x:p.x;return{x:t.left+x*this.iw*t.scale,y:t.top+p.y*this.ih*t.scale}}
 imagePoint(p,limit=false){const t=this.transform();let x=(p.x-t.left)/(this.iw*t.scale),y=(p.y-t.top)/(this.ih*t.scale);if(getDoc(this.id).flip)x=1-x;if(!limit&&(x<0||x>1||y<0||y>1))return null;return{x:clamp(x,0,1),y:clamp(y,0,1)}}
 eventPoint(e){const r=this.canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
 setZoom(z,anchor={x:this.cw/2,y:this.ch/2}){if(!this.loaded)return;z=clamp(z,.5,5);const ratio=z/this.zoom;this.pan.x=anchor.x-this.cw/2-(anchor.x-this.cw/2-this.pan.x)*ratio;this.pan.y=anchor.y-this.ch/2-(anchor.y-this.ch/2-this.pan.y)*ratio;this.zoom=z;this.draw();this.updateLabels()}
 fit(){this.zoom=1;this.pan={x:0,y:0};this.draw();this.updateLabels()}
 updateLabels(){const d=getDoc(this.id);const front=this.vehicle.image?.front;const direction=front?(d.flip?(front==='left'?'오른쪽':'왼쪽'):(front==='left'?'왼쪽':'오른쪽')):'미확인';this.card.querySelector('[data-label=orientation]').textContent=d.imageData?`사용자 사진${d.flip?' · 좌우 반전 보기':''}`:`차량 전방: ${direction}${d.flip?' · 좌우 반전 보기':''}`;this.card.querySelector('[data-label=reference]').textContent=(baseline(d)?'지면 기준선 설정됨':'지면 기준선 미설정')+' · '+(calibratedScale(d)?calibratedScale(d).toFixed(3)+' mm/px':'축척 미설정');this.card.querySelector('.zoom-value').textContent=Math.round(this.zoom*100)+'%';this.card.querySelector('[data-action=original]').hidden=!d.imageData;this.card.querySelector('[data-action=flip]').setAttribute('aria-pressed',String(d.flip));const photoKey=d.imageData?d.imageName||'custom':'original';if(this.photoKey!==photoKey){this.photoKey=photoKey;this.card.querySelector('.photo-note').innerHTML=d.imageData?`<span>사용자 사진 · ${escapeHTML(d.imageName||'업로드 사진')} · 촬영 방향과 이용 조건은 사용자가 확인하세요.</span>`:`<span>${escapeHTML(this.vehicle.image?.viewQuality||'촬영 방향 확인 필요')} · ${escapeHTML(this.vehicle.image?.note||'사진은 실측 도면이 아닙니다.')}</span>${link(this.vehicle.image?.pageUrl,'사진 출처 ↗')}`}}
 draw(){if(!this.ctx||!this.cw)return;const ctx=this.ctx;ctx.clearRect(0,0,this.cw,this.ch);if(!this.loaded)return;const d=getDoc(this.id),t=this.transform();ctx.save();ctx.translate(this.cw/2+this.pan.x,this.ch/2+this.pan.y);ctx.scale((d.flip?-1:1)*t.scale,t.scale);ctx.drawImage(this.img,-this.iw/2,-this.ih/2);ctx.restore();this.paintAnnotations(ctx,p=>this.screen(p),1,true);if(this.draft){const a={...this.draft,id:'draft',color:this.draft.type==='baseline'?'#507ca0':this.draft.type==='scale'?'#167d71':state.color,width:state.width,label:''};a.points=[...a.points];if(this.hover&&a.type!=='pen'&&(a.points.length<(a.type==='angle'?3:2)))a.points.push(this.hover);this.paintOne(ctx,a,p=>this.screen(p),1,true)}this.updateLabels()}
 paintAnnotations(ctx,map,factor,interactive=false){for(const a of getDoc(this.id).annotations)this.paintOne(ctx,a,map,factor,interactive)}
 paintOne(ctx,a,map,factor,interactive){const d=getDoc(this.id),points=annotationDrawPoints(a,d).map(map);if(!points.length)return;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=a.color;ctx.fillStyle=a.color;ctx.lineWidth=a.width*factor;if(a.type==='baseline'||a.type==='scale')ctx.setLineDash([9*factor,6*factor]);ctx.beginPath();if(a.type==='eye'||(a.type==='clearance'&&points.length===1)){const p=points[0];ctx.arc(p.x,p.y,7*factor,0,Math.PI*2);ctx.moveTo(p.x-13*factor,p.y);ctx.lineTo(p.x+13*factor,p.y);ctx.moveTo(p.x,p.y-13*factor);ctx.lineTo(p.x,p.y+13*factor)}else{ctx.moveTo(points[0].x,points[0].y);points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y))}ctx.stroke();ctx.setLineDash([]);
  if(a.type==='angle'&&points.length===3){const p=points[1],v0={x:points[0].x-p.x,y:points[0].y-p.y},v1={x:points[2].x-p.x,y:points[2].y-p.y};let start=Math.atan2(v0.y,v0.x),end=Math.atan2(v1.y,v1.x),delta=(end-start+Math.PI*3)%(Math.PI*2)-Math.PI;const radius=Math.min(26*factor,Math.hypot(v0.x,v0.y)*.35,Math.hypot(v1.x,v1.y)*.35);ctx.beginPath();ctx.arc(p.x,p.y,radius,start,start+delta,delta<0);ctx.stroke()}
  if(a.type!=='pen'){
   let anchor=a.type==='angle'?points[1]:a.type==='eye'?points[0]:{x:(points[0].x+(points[1]?.x??points[0].x))/2,y:(points[0].y+(points[1]?.y??points[0].y))/2};
   const measure=annotationValue(a,d);const label=a.label||TYPES[a.type];const text=(measure&&measure!=='—'?measure+'  ':'')+label;
   ctx.font=`600 ${11*factor}px sans-serif`;const tw=ctx.measureText(text).width;let x=anchor.x+11*factor,y=anchor.y-14*factor;const bounds=interactive?{w:this.cw,h:this.ch}:{w:ctx.canvas.width,h:ctx.canvas.height};x=clamp(x,4*factor,Math.max(4*factor,bounds.w-tw-14*factor));y=clamp(y,22*factor,bounds.h-5*factor);ctx.fillStyle='rgba(20,35,43,.88)';ctx.fillRect(x-6*factor,y-14*factor,tw+12*factor,22*factor);ctx.fillStyle='#fff';ctx.fillText(text,x,y+1*factor);
  }
  if(interactive&&this.slot===state.active&&a.id===selectedId){ctx.setLineDash([4,3]);ctx.lineWidth=1;ctx.strokeStyle='#fff';if(a.type==='pen'){ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));ctx.stroke()}else for(const p of a.points.map(map)){ctx.beginPath();ctx.arc(p.x,p.y,5.5,0,Math.PI*2);ctx.fillStyle=a.color;ctx.fill();ctx.setLineDash([]);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke()}}
  ctx.restore();
 }
 hit(point){const anns=getDoc(this.id).annotations;for(let i=anns.length-1;i>=0;i--){const a=anns[i],p=annotationDrawPoints(a,getDoc(this.id)).map(p=>this.screen(p));if(['eye','clearance'].includes(a.type)&&Math.hypot(point.x-p[0].x,point.y-p[0].y)<15)return a;for(let j=1;j<p.length;j++)if(segmentDistance(point,p[j-1],p[j])<9)return a;}return null}
 down(e){if(!this.loaded||e.button>0)return;e.preventDefault();setActive(this.slot);this.canvas.focus({preventScroll:true});this.canvas.setPointerCapture(e.pointerId);const s=this.eventPoint(e),p=this.imagePoint(s);const tool=state.tool;
  if(['length','clearance'].includes(tool)&&!calibratedScale(getDoc(this.id))){toast('이 차량의 축척 기준과 실제 길이를 먼저 지정하세요.');setTool('scale');return}
  if(tool==='clearance'&&!baseline(getDoc(this.id))){toast('이 차량의 지면 기준선을 먼저 지정하세요.');setTool('baseline');return}
  if(tool==='pan'){this.interaction={kind:'pan',start:s,pan:{...this.pan}};this.canvas.style.cursor='grabbing';return}
  if(tool==='select'){const a=getDoc(this.id).annotations.find(a=>a.id===selectedId);if(a&&a.type!=='pen'){const i=a.points.findIndex(p=>{const q=this.screen(p);return Math.hypot(q.x-s.x,q.y-s.y)<12});if(i>=0){pushHistory(this.id);this.interaction={kind:'handle',annotation:a,index:i};return}}
   const hit=this.hit(s);selectedId=hit?.id||null;renderAnnotations();this.draw();if(hit&&p){pushHistory(this.id);this.interaction={kind:'move',annotation:hit,start:p,points:copy(hit.points)}}return;
  }
  if(!p){toast('사진 영역 안에 점을 지정하세요.');return}
  if(tool==='eye'||tool==='clearance'){addAnnotation(this,tool,[p]);return}
  if(tool==='pen'){this.draft={type:'pen',points:[p]};this.interaction={kind:'pen'};return}
  if(tool==='angle'){if(!this.draft||this.draft.type!==tool)this.draft={type:tool,points:[]};this.draft.points.push(p);this.hover=null;if(this.draft.points.length===3){addAnnotation(this,tool,this.draft.points);this.draft=null}this.draw();return}
  if(['line','baseline','scale','length'].includes(tool)){if(this.draft?.type===tool&&this.draft.points.length===1){addAnnotation(this,tool,[this.draft.points[0],p]);this.draft=null;this.hover=null;this.interaction=null;this.draw();return}this.draft={type:tool,points:[p]};this.hover=p;this.interaction={kind:'line',start:s};this.draw()}
 }
 move(e){if(!this.loaded)return;const s=this.eventPoint(e),p=this.imagePoint(s,true),action=this.interaction;if(action){
  if(action.kind==='pan'){this.pan={x:action.pan.x+s.x-action.start.x,y:action.pan.y+s.y-action.start.y}}
  if(action.kind==='handle'){action.annotation.points[action.index]=p}
  if(action.kind==='move'){let dx=p.x-action.start.x,dy=p.y-action.start.y;dx=clamp(dx,-Math.min(...action.points.map(p=>p.x)),1-Math.max(...action.points.map(p=>p.x)));dy=clamp(dy,-Math.min(...action.points.map(p=>p.y)),1-Math.max(...action.points.map(p=>p.y)));action.annotation.points=action.points.map(q=>({x:q.x+dx,y:q.y+dy}))}
  if(action.kind==='pen'&&this.draft){const last=this.screen(this.draft.points.at(-1));if(Math.hypot(last.x-s.x,last.y-s.y)>2&&this.draft.points.length<3000)this.draft.points.push(p)}
 }
 if(this.draft&&this.draft.type!=='pen')this.hover=p;this.draw();
 }
 up(e){const action=this.interaction;if(!action)return;const s=this.eventPoint(e),p=this.imagePoint(s,true);this.interaction=null;
  if(action.kind==='line'&&this.draft&&Math.hypot(s.x-action.start.x,s.y-action.start.y)>6){addAnnotation(this,this.draft.type,[this.draft.points[0],p]);this.draft=null;this.hover=null}
  if(action.kind==='pen'&&this.draft){if(this.draft.points.length>1)addAnnotation(this,'pen',this.draft.points);this.draft=null}
  if(action.kind==='move'||action.kind==='handle'){save();renderAnnotations()}
  if(action.kind==='pan')this.canvas.style.cursor='grab';this.draw();updateControls()
 }
 cancel(){this.interaction=null;this.draft=null;this.hover=null;this.draw()}
 snapshotCanvas(){if(!this.loaded)throw Error('사진 로딩 필요');const factor=Math.min(1,2200/this.iw,1600/this.ih),out=document.createElement('canvas');out.width=Math.round(this.iw*factor);out.height=Math.round(this.ih*factor);const ctx=out.getContext('2d'),d=getDoc(this.id);ctx.fillStyle='#fff';ctx.fillRect(0,0,out.width,out.height);ctx.save();if(d.flip){ctx.translate(out.width,0);ctx.scale(-1,1)}ctx.drawImage(this.img,0,0,out.width,out.height);ctx.restore();this.paintAnnotations(ctx,p=>({x:(d.flip?1-p.x:p.x)*out.width,y:p.y*out.height}),Math.max(.8,out.width/1100));return out}
 exportPNG(){if(!this.loaded){toast('사진을 불러온 뒤 다시 시도하세요.');return}const maxW=2200,factor=Math.min(1,maxW/this.iw),width=Math.round(this.iw*factor),height=Math.round(this.ih*factor),out=document.createElement('canvas');out.width=width;out.height=height+112;const ctx=out.getContext('2d'),d=getDoc(this.id);ctx.fillStyle='#fff';ctx.fillRect(0,0,out.width,out.height);ctx.save();if(d.flip){ctx.translate(width,0);ctx.scale(-1,1)}ctx.drawImage(this.img,0,0,width,height);ctx.restore();this.paintAnnotations(ctx,p=>({x:(d.flip?1-p.x:p.x)*width,y:p.y*height}),Math.max(.8,width/1100));ctx.fillStyle='#18242e';ctx.font='600 14px sans-serif';ctx.fillText(`${this.vehicle.name} · 사진 기반 사용자 측정`,14,height+24);ctx.font='11px sans-serif';ctx.fillStyle='#6b7770';ctx.fillText('사진 기반 각도·길이·지상고 추정값이며 공인 제원이 아닙니다.',14,height+44);ctx.fillText('축척: '+scaleSummary(d),14,height+63);ctx.fillText('같은 평면의 기준 길이 사용 · 원근/타이어 변형 미보정',14,height+81);ctx.fillText(d.imageData?'사용자 업로드 사진':`사진: ${this.vehicle.image?.author||'출처 참조'} / ${this.vehicle.image?.license||'이용 조건 확인'}`,14,height+100);try{out.toBlob(blob=>{if(blob)downloadBlob(blob,`${this.id}-measurement.png`);else toast('PNG 생성에 실패했습니다.')},'image/png')}catch{toast('사진 보안 정책으로 PNG를 저장할 수 없습니다. 내 사진을 불러오거나 프로젝트 JSON을 저장하세요.')}}
}
function renderAnnotations(){
 if(!vehicles.length)return;const d=activeDoc();$('annotation-count').textContent=d.annotations.length;$('annotation-list').innerHTML=d.annotations.length?d.annotations.map(a=>`<button class="annotation-row ${selectedId===a.id?'selected':''}" data-annotation="${escapeHTML(a.id)}"><span class="swatch" style="background:${escapeHTML(a.color)}"></span><span class="record-name">${escapeHTML(a.label||TYPES[a.type])}</span><span class="record-type">${escapeHTML(TYPES[a.type])}</span><span class="record-angle">${escapeHTML(annotationValue(a,d)||'—')}</span></button>`).join(''):'<div class="empty-records">축척 기준 구간과 실제 길이를 지정하면 길이·지상고를 측정할 수 있습니다.<br>기존 각도 도구는 축척 없이도 사용할 수 있습니다.</div>';
 $('annotation-list').querySelectorAll('[data-annotation]').forEach(b=>b.addEventListener('click',()=>{selectedId=b.dataset.annotation;setTool('select');renderAnnotations();currentEditor()?.draw()}));
 const selected=d.annotations.find(a=>a.id===selectedId);$('annotation-edit').hidden=!selected;if(selected)$('annotation-label').value=selected.label||'';renderScalePanel();updateControls();
}
function updateControls(){const h=histories[currentId()];$('undo').disabled=!h?.undo.length;$('redo').disabled=!h?.redo.length;$('clear-all').disabled=!getDoc(currentId()).annotations.length}
function renderTable(){if(!vehicles.length)return;const only=$('selected-only').checked;let list=vehicles.filter(v=>!only||v.id===state.slots.a||(state.dual&&v.id===state.slots.b));list.sort((a,b)=>{const av=state.sort==='name'?a.name:state.sort==='country'?a.country:a[state.sort]?.value,bv=state.sort==='name'?b.name:state.sort==='country'?b.country:b[state.sort]?.value;if(av==null)return bv==null?0:1;if(bv==null)return -1;return(typeof av==='number'&&typeof bv==='number'?av-bv:String(av).localeCompare(String(bv),'ko'))*state.sortDir});
 const cols=[['name','차량 / 국가'],['weight','공개 중량'],['clearance','지상고'],['tires','타이어 규격'],['driver','조종수 위치'],['dimensions','공개 높이·치수'],['angles','사용자 측정각'],['lengths','길이·지상고 추정']];
 $('compare-table').querySelector('thead').innerHTML='<tr>'+cols.map(([key,label])=>`<th>${['angles','lengths','dimensions'].includes(key)?label:`<button data-sort="${key}">${label} ${state.sort===key?(state.sortDir===1?'↑':'↓'):'↕'}</button>`}</th>`).join('')+'</tr>';
 $('compare-table').querySelector('tbody').innerHTML=list.map(v=>{const selected=v.id===state.slots.a||(state.dual&&v.id===state.slots.b);return `<tr class="${selected?'selected-row':''}"><td><div class="table-vehicle"><img src="${escapeHTML(v.image?.src)}" alt="" loading="lazy"><button data-open="${escapeHTML(v.id)}"><b>${escapeHTML(v.name)}</b><small>${escapeHTML(v.country)}</small></button></div><small>${escapeHTML(v.variant)}</small></td>${['weight','clearance','tires','driver'].map(key=>{const f=v[key]||{};return `<td><b>${escapeHTML(valueText(f))}</b><small><span class="status-dot ${escapeHTML(f.status||'unknown')}"></span>${escapeHTML(f.note||statusLabel(f.status))}</small></td>`}).join('')}<td>${dimensionRows(v).map(f=>`<b>${escapeHTML(f.label)} ${escapeHTML(f.value)}</b><small>${escapeHTML(f.note)}</small>`).join('')||'<small>해당 형식의 정확한 공개 치수 미확인</small>'}</td><td>${getDoc(v.id).annotations.filter(a=>a.type==='line'||a.type==='angle').map(a=>`<b>${angleText(a,getDoc(v.id))}</b><small>${escapeHTML(a.label)} · ${a.type==='line'?(baseline(getDoc(v.id))?'사용자 기준선':'사진 수평'):'세 점 내각'}</small>`).join('')||'<small>측정 기록 없음</small>'}<small>사진 기반 · 공인 제원 아님</small></td><td>${getDoc(v.id).annotations.filter(a=>['length','clearance'].includes(a.type)).map(a=>`<b>${escapeHTML(annotationValue(a,getDoc(v.id)))}</b><small>${escapeHTML(a.label)} · ${a.type==='clearance'?'지면 선에 수직':'두 점 직선거리'}</small>`).join('')||'<small>길이 측정 없음</small>'}<small>${escapeHTML(scaleSummary(getDoc(v.id)))}</small></td></tr>`}).join('');
 $('compare-table').querySelectorAll('[data-sort]').forEach(b=>b.addEventListener('click',()=>{if(state.sort===b.dataset.sort)state.sortDir*=-1;else{state.sort=b.dataset.sort;state.sortDir=1}renderTable()}));$('compare-table').querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{chooseVehicle(b.dataset.open,'a');setTab('studio')}));
}
function renderSources(){
 $('sources-list').innerHTML=vehicles.map(v=>`<details class="source-card" id="source-${escapeHTML(v.id)}"><summary><img src="${escapeHTML(v.image?.src)}" alt="" loading="lazy"><span><b>${escapeHTML(v.name)}</b><small>${escapeHTML(v.country)} · ${escapeHTML(v.variant)}</small></span><span class="small-tag">${v.sources?.length||0} SOURCES</span></summary><div class="source-body"><div><h4>제원과 근거</h4><dl class="source-data">${vehicleFacts(v).map(f=>{return `<dt>${escapeHTML(f.label)}</dt><dd>${escapeHTML(valueText(f))}<small>${escapeHTML(f.note||'')} · ${statusLabel(f.status)}${(f.sourceIds||[]).length?' · 근거 '+f.sourceIds.map(id=>escapeHTML(id)).join(', '):''}</small></dd>`}).join('')}${dimensionRows(v).map(f=>`<dt>${escapeHTML(f.label)}</dt><dd>${escapeHTML(f.value)}<small>${escapeHTML(f.note)}</small></dd>`).join('')}</dl><ol class="source-links">${(v.sources||[]).map(s=>`<li>${link(s.url,s.title)}<small>${escapeHTML(s.id)} · ${escapeHTML(s.publisher)}</small></li>`).join('')}</ol>${(v.notes||[]).length?'<ul>'+v.notes.map(n=>`<li>${escapeHTML(n)}</li>`).join('')+'</ul>':''}</div><div><h4>사진 및 이용 조건</h4><img class="source-photo" src="${escapeHTML(v.image?.src)}" alt="${escapeHTML(v.name)} 수집 사진" loading="lazy"><dl class="source-data"><dt>촬영 형식</dt><dd>${escapeHTML(v.image?.viewQuality||'확인 필요')}<small>${escapeHTML(v.image?.note||'')}</small></dd><dt>저작자</dt><dd>${escapeHTML(v.image?.author||'출처에서 확인')}</dd><dt>라이선스</dt><dd>${v.image?.licenseUrl?link(v.image.licenseUrl,v.image.license):escapeHTML(v.image?.license||'원문 이용 조건 확인')}</dd><dt>원본 페이지</dt><dd>${link(v.image?.pageUrl,'사진 출처 열기 ↗')}</dd><dt>원본 이미지</dt><dd>${link(v.image?.originalUrl,'원본 이미지 열기 ↗')}</dd></dl><p>사진 속 차량 형식과 제원 형식의 일치 여부를 확인하세요. 기울기·원근·서스펜션 상태는 측정 결과에 영향을 줍니다.</p></div></div></details>`).join('');
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportProject(){const payload={schema:'afv-8x8-lab',version:2,exportedAt:new Date().toISOString(),vehicleIds:vehicles.map(v=>v.id),docs,slots:state.slots,dual:state.dual,measurementNote:'사진 기반 2D 각도·길이·지상고 추정값. 원근/하중변형 미보정. 실제 시야각·공인 제원 아님'};downloadBlob(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),'8x8-vehicle-lab-project.json');toast('프로젝트 JSON을 저장했습니다.')}
function validateDocs(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('프로젝트 형식이 올바르지 않습니다.');const result=Object.create(null);let totalPoints=0;for(const v of vehicles){const d=raw[v.id];if(!d)continue;if(typeof d!=='object'||!Array.isArray(d.annotations)||d.annotations.length>500)throw Error('기록 수 또는 데이터 형식을 확인하세요.');const out=emptyDoc();out.flip=d.flip===true;out.imageName=typeof d.imageName==='string'?d.imageName.slice(0,150):null;if(d.imageData){if(typeof d.imageData!=='string'||d.imageData.length>5000000||!/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(d.imageData))throw Error('허용되지 않는 사진 데이터입니다.');out.imageData=d.imageData}if(Array.isArray(d.dimensions)&&d.dimensions.length===2&&d.dimensions.every(n=>typeof n==='number'&&Number.isFinite(n)&&n>0&&n<100000))out.dimensions=[...d.dimensions];let hasBaseline=false,hasScale=false;out.annotations=d.annotations.map(a=>{if(!a||!['line','angle','baseline','eye','pen','scale','length','clearance'].includes(a.type)||!Array.isArray(a.points))throw Error('허용되지 않는 기록 유형입니다.');const n=a.points.length;if((['line','baseline','scale','length'].includes(a.type)&&n!==2)||(a.type==='angle'&&n!==3)||(['eye','clearance'].includes(a.type)&&n!==1)||(a.type==='pen'&&(n<2||n>3000)))throw Error('기록의 점 개수가 올바르지 않습니다.');if(a.type==='baseline'){if(hasBaseline)throw Error('차량마다 기준선은 하나만 사용할 수 있습니다.');hasBaseline=true}if(a.type==='scale'){if(hasScale)throw Error('차량마다 축척 기준은 하나만 사용할 수 있습니다.');hasScale=true;if(a.realMm!=null&&(typeof a.realMm!=='number'||!Number.isFinite(a.realMm)||a.realMm<=0||a.realMm>10000000))throw Error('축척 기준 길이가 올바르지 않습니다.')}totalPoints+=n;if(totalPoints>200000)throw Error('프로젝트 데이터가 너무 큽니다.');const points=a.points.map(p=>{if(!p||typeof p.x!=='number'||typeof p.y!=='number'||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.x>1||p.y<0||p.y>1)throw Error('점 좌표가 올바르지 않습니다.');return{x:p.x,y:p.y}});return{id:crypto.randomUUID?.()||`a${Date.now()}${Math.random()}`,type:a.type,points,...(a.type==='scale'?{realMm:a.realMm??null,referenceNote:typeof a.referenceNote==='string'?a.referenceNote.slice(0,300):'사용자 직접 입력'}:{}),color:typeof a.color==='string'&&/^#[0-9a-fA-F]{6}$/.test(a.color)?a.color:'#f46b35',width:typeof a.width==='number'&&Number.isFinite(a.width)?clamp(a.width,1,10):3,label:typeof a.label==='string'?a.label.slice(0,60):TYPES[a.type]}});result[v.id]=out;}return result}
async function importProject(file){try{if(!file||file.size>30000000)throw Error('30 MB 이하의 프로젝트 JSON을 선택하세요.');const p=JSON.parse(await file.text());if(![1,2].includes(p.version)||p.schema!=='afv-8x8-lab')throw Error('지원하지 않는 프로젝트 형식입니다.');const valid=validateDocs(p.docs);askConfirm('프로젝트 불러오기','현재 기기에 저장된 모든 차량의 측정 기록을 이 프로젝트로 교체합니다. 필요하면 먼저 프로젝트를 저장하세요.',()=>{docs=valid;referenceDrafts=Object.create(null);histories=Object.create(null);selectedId=null;for(const s of ['a','b'])if(vehicles.some(v=>v.id===p.slots?.[s]))state.slots[s]=p.slots[s];if(state.slots.a===state.slots.b)state.slots.b=vehicles.find(v=>v.id!==state.slots.a).id;state.dual=p.dual===true;state.active='a';$('dual-view').checked=state.dual;save();mountEditors();renderVehicleList();renderAnnotations();renderTable();toast('프로젝트를 불러왔습니다.')},'불러오기')}catch(e){toast(e.message||'프로젝트를 불러오지 못했습니다.')}}
async function uploadImage(file){if(!file)return;const target=currentId(),editor=currentEditor();if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20000000){toast('20 MB 이하 JPG·PNG·WebP 사진을 선택하세요.');return}const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);const factor=Math.min(1,1800/img.naturalWidth,1800/img.naturalHeight),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*factor);c.height=Math.round(img.naturalHeight*factor);c.getContext('2d').drawImage(img,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.9);askConfirm('내 사진으로 교체','이 차량의 현재 주석을 초기화하고 선택한 사진으로 교체합니다. 사진은 이 브라우저에 저장되며 실행 취소할 수 있습니다.',()=>{pushHistory(target);docs[target]={...emptyDoc(),imageData:data,imageName:file.name,dimensions:[c.width,c.height]};delete referenceDrafts[target];selectedId=null;save();if(editor&&!editor.dead)editor.loadImage();renderAnnotations();toast('사진을 교체했습니다. 축척과 지면 기준선을 다시 지정하세요.')},'교체')};img.onerror=()=>{URL.revokeObjectURL(url);toast('사진 파일을 읽을 수 없습니다.')};img.src=url}
function exportCSV(){const only=$('selected-only').checked;const list=vehicles.filter(v=>!only||v.id===state.slots.a||(state.dual&&v.id===state.slots.b));const rows=[['차량','국가','형식','중량','중량 조건','지상고','지상고 조건','타이어','타이어 조건','조종수 위치','조종수 조건','사용자 측정각 (공인 시야각 아님)','기준 길이 (mm)','기준 길이 입력 근거','축척 (mm/px)','사용자 길이·지상고 추정 (mm)','공개 높이·치수 및 적용 조건','자료 출처']];for(const v of list)rows.push([v.name,v.country,v.variant,valueText(v.weight),v.weight?.note,valueText(v.clearance),v.clearance?.note,valueText(v.tires),v.tires?.note,valueText(v.driver),v.driver?.note,getDoc(v.id).annotations.filter(a=>a.type==='line'||a.type==='angle').map(a=>`${a.label}: ${angleText(a,getDoc(v.id))} (${a.type==='angle'?'세 점 내각':baseline(getDoc(v.id))?'사용자 기준선':'사진 수평'})`).join('; '),scaleReference(getDoc(v.id))?.realMm,scaleReference(getDoc(v.id))?.referenceNote,calibratedScale(getDoc(v.id)),getDoc(v.id).annotations.filter(a=>['length','clearance'].includes(a.type)).map(a=>`${a.label}: ${annotationValue(a,getDoc(v.id))}`).join('; '),dimensionRows(v).map(f=>`${f.label}: ${f.value} (${f.note})`).join('; '),(v.sources||[]).map(s=>s.url).join(' | ')]);downloadBlob(new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'8x8-vehicle-comparison.csv')}
function setupEvents(){
 $('export-pdf').addEventListener('click',()=>exportMeasurementPDF());
 $('spec-reference').addEventListener('change',()=>{specificationSelections[currentId()]=$('spec-reference').value;renderSpecificationReference()});
 $('use-spec-reference').addEventListener('click',useSpecificationReference);
 $('draw-reference').addEventListener('click',()=>setTool('scale'));
 $('apply-reference').addEventListener('click',applyReference);
 $('reference-length').addEventListener('input',()=>{referenceDrafts[currentId()]={value:$('reference-length').value,unit:$('reference-unit').value,note:'사용자 직접 입력'};});
 $('reference-unit').addEventListener('change',()=>{const draft=referenceDrafts[currentId()]||{value:scaleReference(activeDoc())?.realMm??'',unit:'mm',note:scaleReference(activeDoc())?.referenceNote||'사용자 직접 입력'},mm=Number(draft.value)*unitFactor(draft.unit),unit=$('reference-unit').value;referenceDrafts[currentId()]={...draft,value:draft.value===''?'':String(Number((mm/unitFactor(unit)).toFixed(6))),unit};renderScalePanel()});
 $('use-tire-reference').addEventListener('click',()=>{const tire=parseMetricTireSize(currentVehicle()?.tires?.value);if(!tire)return;referenceDrafts[currentId()]={value:String(tire.theoreticalDiameterMm),unit:'mm',note:`${tire.designation} 규격상 계산 외경 (실측 아님)`};renderScalePanel();toast('예시 길이를 입력했습니다. 타이어 바깥 지름 구간을 지정하고 기준 길이를 적용하세요.')});

 $('drawing-tools').innerHTML=Object.entries(TYPES).map(([key,label])=>`<button class="tool-button" data-tool="${key}" aria-pressed="false" title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[key]}</svg>${label}</button>`).join('');
 document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>setTool(b.dataset.tool)));document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
 $('search').addEventListener('input',e=>{state.query=e.target.value;renderVehicleList()});$('dual-view').addEventListener('change',e=>{state.dual=e.target.checked;state.active='a';selectedId=null;save();mountEditors();renderVehicleList();renderAnnotations()});$('line-color').addEventListener('input',e=>state.color=e.target.value);$('line-width').addEventListener('change',e=>state.width=Number(e.target.value));$('undo').addEventListener('click',()=>restoreHistory('undo'));$('redo').addEventListener('click',()=>restoreHistory('redo'));$('delete-annotation').addEventListener('click',deleteSelected);
 $('annotation-label').addEventListener('change',e=>{const a=activeDoc().annotations.find(a=>a.id===selectedId);if(!a)return;pushHistory(currentId());a.label=e.target.value.trim().slice(0,60)||TYPES[a.type];save();renderAnnotations();currentEditor()?.draw()});
 $('clear-all').addEventListener('click',()=>askConfirm('현재 차량의 기록 지우기',`${currentVehicle().name}의 모든 선, 기준선, 눈 위치 표시를 지웁니다. 다른 차량의 기록은 유지되며 실행 취소할 수 있습니다.`,()=>{pushHistory(currentId());activeDoc().annotations=[];delete referenceDrafts[currentId()];selectedId=null;save();renderAnnotations();currentEditor()?.draw()}));$('current-sources').addEventListener('click',()=>showSources(currentId()));$('selected-only').addEventListener('change',renderTable);$('export-csv').addEventListener('click',exportCSV);
 $('export-project').addEventListener('click',exportProject);$('import-project').addEventListener('click',()=>$('project-file').click());$('project-file').addEventListener('change',e=>{importProject(e.target.files[0]);e.target.value=''});$('image-file').addEventListener('change',e=>{uploadImage(e.target.files[0]);e.target.value=''});
 $('help-open').addEventListener('click',()=>$('help-dialog').showModal());$('help-close').addEventListener('click',()=>$('help-dialog').close());$('help-done').addEventListener('click',()=>$('help-dialog').close());$('confirm-cancel').addEventListener('click',()=>{$('confirm-dialog').close();confirmAction=null});$('confirm-yes').addEventListener('click',()=>{const action=confirmAction;confirmAction=null;$('confirm-dialog').close();action?.()});
 document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.querySelector('dialog[open]'))return;const mod=e.ctrlKey||e.metaKey;if(mod&&e.key.toLowerCase()==='z'){e.preventDefault();restoreHistory(e.shiftKey?'redo':'undo');return}if(mod&&e.key.toLowerCase()==='y'){e.preventDefault();restoreHistory('redo');return}if(e.key==='Escape'){Object.values(editors).forEach(ed=>ed.cancel());selectedId=null;renderAnnotations()}if(e.key==='Delete'||e.key==='Backspace'){if(selectedId){e.preventDefault();deleteSelected()}}if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)&&selectedId&&state.tab==='studio'){e.preventDefault();const a=activeDoc().annotations.find(a=>a.id===selectedId),dims=activeDoc().dimensions;if(!a||!dims)return;const step=e.shiftKey?10:1;let dx=e.key==='ArrowLeft'?-step/dims[0]:e.key==='ArrowRight'?step/dims[0]:0,dy=e.key==='ArrowUp'?-step/dims[1]:e.key==='ArrowDown'?step/dims[1]:0;if(activeDoc().flip)dx=-dx;dx=clamp(dx,-Math.min(...a.points.map(p=>p.x)),1-Math.max(...a.points.map(p=>p.x)));dy=clamp(dy,-Math.min(...a.points.map(p=>p.y)),1-Math.max(...a.points.map(p=>p.y)));pushHistory(currentId());a.points=a.points.map(p=>({x:p.x+dx,y:p.y+dy}));save();currentEditor()?.draw();renderAnnotations()}});
}
async function init(){setupEvents();try{const res=await fetch('./vehicles.json?v=20261203-model-review');if(!res.ok)throw Error('차량 자료를 불러오지 못했습니다.');const payload=await res.json();vehicles=Array.isArray(payload)?payload:payload.vehicles;if(!Array.isArray(vehicles)||vehicles.length<2)throw Error('차량 자료 형식이 올바르지 않습니다.');vehicles=vehicles.filter(v=>v&&typeof v.id==='string'&&/^[a-z0-9-]+$/.test(v.id));try{const stored=JSON.parse(localStorage.getItem(STORAGE)||'null');if([1,2].includes(stored?.version)){docs=validateDocs(stored.docs);for(const slot of ['a','b'])if(vehicles.some(v=>v.id===stored.slots?.[slot]))state.slots[slot]=stored.slots[slot];state.dual=stored.dual===true}}catch{toast('저장된 기록을 읽지 못해 새 프로젝트로 시작합니다.')}if(!vehicles.some(v=>v.id===state.slots.a))state.slots.a=vehicles[0].id;if(!vehicles.some(v=>v.id===state.slots.b)||state.slots.a===state.slots.b)state.slots.b=vehicles.find(v=>v.id!==state.slots.a).id;linkedSelectionPending = applyVehicleLink(state,vehicles,location.search);$('dual-view').checked=state.dual;renderVehicleList();mountEditors();renderAnnotations();renderTable();renderSources()}catch(e){$('vehicle-list').innerHTML=`<p class="loading">${escapeHTML(e.message)}<br>페이지를 새로고침하세요.</p>`;$('editor-grid').innerHTML=`<div class="empty-records">${escapeHTML(e.message)}</div>`;toast(e.message)}}
init();
