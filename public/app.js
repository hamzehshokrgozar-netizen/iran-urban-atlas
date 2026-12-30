/* Iran Urban Atlas — interactive MVP. Indicator values are synthetic UI fixtures only. */
const cities=[
{id:"tehran",name:"تهران",meta:"استان تهران · کلان‌شهر",coords:[35.6892,51.3890],theme:"حکمرانی و حمل‌ونقل",demo:[72,61,55,48]},
{id:"isfahan",name:"اصفهان",meta:"استان اصفهان · کلان‌شهر",coords:[32.6546,51.6680],theme:"آب، میراث و محیط‌زیست",demo:[64,68,43,59]},
{id:"shiraz",name:"شیراز",meta:"استان فارس · مرکز استان",coords:[29.5918,52.5837],theme:"فرهنگ و منظر",demo:[58,66,61,62]},
{id:"tabriz",name:"تبریز",meta:"استان آذربایجان شرقی · مرکز استان",coords:[38.0962,46.2738],theme:"توسعه منطقه‌ای",demo:[61,57,58,54]},
{id:"mashhad",name:"مشهد",meta:"استان خراسان رضوی · کلان‌شهر",coords:[36.2972,59.6067],theme:"زیارت و گردشگری",demo:[69,54,57,52]},
{id:"ahvaz",name:"اهواز",meta:"استان خوزستان · مرکز استان",coords:[31.3183,48.6706],theme:"اقلیم و تاب‌آوری",demo:[52,46,39,45]}
];
const datasets=[
{name:"شناسنامه پایه شهر",topic:"جمعیت و ساختار",type:"فراداده",status:"الگوی ثبت"},
{name:"شاخص‌های دسترسی به فضای عمومی",topic:"فضای عمومی",type:"جدول شاخص",status:"نیازمند منبع"},
{name:"پروژه‌های بازآفرینی شهری",topic:"بازآفرینی",type:"آرشیو مکانی",status:"الگوی ثبت"},
{name:"کیفیت محیط و تاب‌آوری",topic:"محیط‌زیست",type:"داده مکانی",status:"نیازمند اعتبارسنجی"},
{name:"پژوهش‌ها و گزارش‌های شهری",topic:"پژوهش",type:"مستندات",status:"الگوی ثبت"}
];
const projects=[
{title:"ساماندهی فضای عمومی محله",city:"تهران",topic:"public-space",topicLabel:"فضای عمومی",status:"idea",statusLabel:"ایده / مطالعه",desc:"الگوی نمونه برای ثبت مداخله در مقیاس محله؛ شامل محدوده، هدف، اسناد و ارزیابی."},
{title:"بهسازی محور پیاده شهری",city:"اصفهان",topic:"mobility",topicLabel:"حمل‌ونقل",status:"ongoing",statusLabel:"در حال اجرا",desc:"ساختار نمونه برای ثبت پروژه‌های پیاده‌مداری و دسترسی شهری."},
{title:"بازآفرینی بافت تاریخی",city:"شیراز",topic:"heritage",topicLabel:"میراث و بازآفرینی",status:"completed",statusLabel:"تکمیل‌شده",desc:"الگوی پرونده برای مستندسازی مداخلات در بافت‌های ارزشمند."},
{title:"پایش تاب‌آوری فضای سبز",city:"اهواز",topic:"environment",topicLabel:"محیط‌زیست",status:"idea",statusLabel:"ایده / مطالعه",desc:"نمونه ساختار پروژه پایش محیطی؛ داده واقعی هنوز وارد نشده است."},
{title:"ارتقای ایمنی مسیرهای دسترسی",city:"تبریز",topic:"mobility",topicLabel:"حمل‌ونقل",status:"ongoing",statusLabel:"در حال اجرا",desc:"نمونه‌ای برای ثبت مسئله، محدوده مکانی و روند اجرا."}
];
const $=id=>document.getElementById(id);
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
function showCity(city){$("modalCityName").textContent=city.name;$("modalCityMeta").textContent=city.meta+" · موضوع نمونه: "+city.theme;$("cityModal").hidden=false;}
const search=$("citySearch"),cards=[...document.querySelectorAll(".city-card")],empty=$("emptyState");
let markersById={};
function filterCities(){
 const q=(search?.value||"").trim().toLocaleLowerCase("fa");let count=0;
 cards.forEach(card=>{const city=cities.find(item=>card.dataset.city.includes(item.id));const match=!q||((city?.name||"")+" "+(city?.meta||"")+" "+(city?.theme||"")).toLocaleLowerCase("fa").includes(q);card.hidden=!match;if(match)count++;const marker=document.querySelector('[data-lamp-city="'+city?.id+'"]');if(marker)marker.classList.toggle("filtered-out",!match);});
 if(empty)empty.hidden=count!==0;
}
search?.addEventListener("input",filterCities);
cards.forEach(card=>card.addEventListener("click",event=>{event.preventDefault();const city=cities.find(item=>card.dataset.city.includes(item.id));if(city)showCity(city);}));
const modal=$("cityModal");
$("modalClose")?.addEventListener("click",()=>modal.hidden=true);
modal?.addEventListener("click",event=>{if(event.target===modal)modal.hidden=true;});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&modal)modal.hidden=true;});
const menu=$("menu"),nav=$("nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
async function renderLampMap(){
 const host=$("urbanMap");if(!host)return;
 try{
  const [outlineResponse,provinceResponse]=await Promise.all([fetch("/data/iran-outline.geojson"),fetch("/data/iran-provinces.geojson")]);
  if(!outlineResponse.ok||!provinceResponse.ok)throw new Error("map data unavailable");
  const outline=await outlineResponse.json(),provinceData=await provinceResponse.json();
  const ring=outline.geometry.coordinates[0],xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const W=760,H=620,pad=42,scale=Math.min((W-pad*2)/(maxX-minX),(H-pad*2)/(maxY-minY));
  const project=([lon,lat])=>[(W-(maxX-minX)*scale)/2+(lon-minX)*scale,(H-(maxY-minY)*scale)/2+(maxY-lat)*scale];
  const ringPath=r=>r.map((p,i)=>{const [x,y]=project(p);return (i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}).join(" ")+" Z";
  const provinceForCity={تهران:"تهران",اصفهان:"اصفهان",شیراز:"فارس",تبریز:"آذربایجان شرقی",مشهد:"خراسان رضوی",اهواز:"خوزستان"};
  const projectCounts={};projects.forEach(p=>{const province=provinceForCity[p.city];if(province)projectCounts[province]=(projectCounts[province]||0)+1;});
  const normalize=s=>String(s||"").replace(/[\u200c\u200f\u200e]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").trim();
  const provinceShapes=provinceData.features.map(feature=>{
   const name=normalize(feature.properties.name),active=(projectCounts[name]||0)>0;
   const polygons=feature.geometry.coordinates.map(poly=>poly.map(ringPath).join(" "));
   return '<path class="province-shape '+(active?"province-lit":"")+'" data-province="'+escapeHtml(name)+'" d="'+polygons.join(" ")+'" fill-rule="evenodd"><title>'+escapeHtml(name)+(active?" · پروژه نمونه دارد":" · پروژه‌ای ثبت نشده")+'</title></path>';
  }).join("");
  const lamps=cities.map(city=>{
   const [x,y]=project([city.coords[1],city.coords[0]]),count=projectCounts[normalize(provinceForCity[city.name])]||0,active=count>0;
   return '<g class="hanging-lamp '+(active?"is-lit":"is-off")+'" data-lamp-city="'+city.id+'" tabindex="0" role="button" aria-label="'+escapeHtml(city.name)+(active?"، دارای پروژه نمونه":"، بدون پروژه ثبت‌شده")+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')" data-city="'+city.id+'"><path class="lamp-wire" d="M0 -82 V-13"/><path class="lamp-halo" d="M0 -7 L-22 17 L22 17 Z"/><path class="lamp-shade" d="M-13 -12 Q0 -23 13 -12 L9 0 L-9 0 Z"/><circle class="lamp-bulb" cx="0" cy="3" r="5"/><circle class="lamp-pulse" cx="0" cy="5" r="16"/><text class="lamp-city" x="0" y="34">'+escapeHtml(city.name)+'</text>'+(active?'<text class="lamp-count" x="0" y="49">'+count+' پروژه نمونه در استان</text>':'')+'</g>';
  }).join("");
  host.innerHTML='<svg class="iran-lamp-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="نقشه ایران با مرز ۳۱ استان و چراغ‌های آویزان شهرها"><defs><filter id="lampGlow" x="-200%" y="-200%" width="400%" height="400%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="mapGrid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#d5c28c" stroke-opacity=".08"/></pattern></defs><rect width="'+W+'" height="'+H+'" fill="url(#mapGrid)"/><path class="iran-outline-shadow" d="'+ringPath(ring)+'"/><g class="province-layer">'+provinceShapes+'</g><path class="iran-outline" d="'+ringPath(ring)+'"/>'+lamps+'</svg>';
  host.querySelectorAll(".hanging-lamp").forEach(el=>{const open=()=>{const city=cities.find(c=>c.id===el.dataset.city);if(city)showCity(city);};el.addEventListener("click",open);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});});
 }catch(error){host.innerHTML='<p class="map-error">بارگذاری مرز جغرافیایی نقشه ممکن نشد. لطفاً اتصال اینترنت را بررسی کنید.</p>';}
}
renderLampMap();
/* Comparison module — synthetic fixture data to test interaction only. */
const compareLabels=["دسترسی به خدمات","کیفیت محیط","پویایی شهری","تاب‌آوری"];
function renderComparison(){
 const a=cities.find(c=>c.id===$("compareA")?.value)||cities[0],b=cities.find(c=>c.id===$("compareB")?.value)||cities[1];
 if(!$("compareResult"))return;
 let out='<div class="compare-head"><span></span><b>'+a.name+'</b><b>'+b.name+'</b></div>';
 compareLabels.forEach((label,i)=>{out+='<div class="compare-line"><span>'+label+'</span><div class="compare-value"><i style="width:'+a.demo[i]+'%"></i><b>'+a.demo[i]+'</b></div><div class="compare-value second"><i style="width:'+b.demo[i]+'%"></i><b>'+b.demo[i]+'</b></div></div>';});
 $("compareResult").innerHTML=out;
}
$("compareA")?.addEventListener("change",renderComparison);$("compareB")?.addEventListener("change",renderComparison);renderComparison();
/* Data catalogue: filter + CSV export. */
function renderDatasets(){
 const q=($("datasetSearch")?.value||"").trim().toLocaleLowerCase("fa");
 const rows=datasets.filter(d=>(d.name+" "+d.topic+" "+d.type+" "+d.status).toLocaleLowerCase("fa").includes(q));
 if($("datasetRows"))$("datasetRows").innerHTML=rows.map(d=>'<tr><td>'+escapeHtml(d.name)+'</td><td>'+escapeHtml(d.topic)+'</td><td>'+escapeHtml(d.type)+'</td><td><span class="status-chip">'+escapeHtml(d.status)+'</span></td></tr>').join("")||'<tr><td colspan="4">موردی پیدا نشد.</td></tr>';
}
$("datasetSearch")?.addEventListener("input",renderDatasets);renderDatasets();
$("downloadCatalog")?.addEventListener("click",()=>{
 const rows=[["عنوان منبع","موضوع","نوع","وضعیت"],...datasets.map(d=>[d.name,d.topic,d.type,d.status])];
 const csv="\uFEFF"+rows.map(row=>row.map(cell=>'"'+String(cell).replace(/"/g,'""')+'"').join(",")).join("\r\n");
 const blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="iran-urban-atlas-data-catalogue.csv";a.click();URL.revokeObjectURL(url);
});
/* Project archive filters. */
function renderProjects(){
 const topic=$("projectFilter")?.value||"all",status=$("statusFilter")?.value||"all";
 const rows=projects.filter(p=>(topic==="all"||p.topic===topic)&&(status==="all"||p.status===status));
 if($("projectList"))$("projectList").innerHTML=rows.map(p=>'<article class="project-item"><div class="project-item-top"><span>'+escapeHtml(p.topicLabel)+'</span><span class="status-chip">'+escapeHtml(p.statusLabel)+'</span></div><h3>'+escapeHtml(p.title)+'</h3><p>'+escapeHtml(p.desc)+'</p><small>محدوده نمونه: '+escapeHtml(p.city)+'</small></article>').join("")||'<p class="empty-state">پروژه‌ای با این فیلترها پیدا نشد.</p>';
 if($("projectCount"))$("projectCount").textContent=rows.length+" مورد";
}
$("projectFilter")?.addEventListener("change",renderProjects);$("statusFilter")?.addEventListener("change",renderProjects);renderProjects();
/* Contribution creates a local draft that users can copy; no data is transmitted or stored. */
$("contributeForm")?.addEventListener("submit",event=>{
 event.preventDefault();const form=new FormData(event.currentTarget);
 const draft="مشارکت در اطلس شهری ایران\n\nمحدوده: "+form.get("place")+"\nنوع مشارکت: "+form.get("kind")+"\nشرح:\n"+form.get("details");
 $("contributionDraft").value=draft;$("contributionPreview").hidden=false;
 $("formFeedback").textContent="متن آماده شد. آن را کپی کنید و برای دبیرخانه اطلس بفرستید.";
});
$("copyContribution")?.addEventListener("click",async()=>{
 const text=$("contributionDraft").value;
 try{await navigator.clipboard.writeText(text);$("formFeedback").textContent="متن مشارکت کپی شد.";}
 catch(error){$("contributionDraft").focus();$("contributionDraft").select();$("formFeedback").textContent="متن را انتخاب کرده‌ایم؛ از گزینه کپی مرورگر استفاده کنید.";}
});
