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
let map=null,markersById={};
function filterCities(){
 const q=(search?.value||"").trim().toLocaleLowerCase("fa");let count=0;
 cards.forEach(card=>{const city=cities.find(item=>card.dataset.city.includes(item.id));const match=!q||((city?.name||"")+" "+(city?.meta||"")+" "+(city?.theme||"")).toLocaleLowerCase("fa").includes(q);card.hidden=!match;if(match)count++;if(city&&markersById[city.id]){if(match)markersById[city.id].addTo(map);else map.removeLayer(markersById[city.id]);}});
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
if(window.L&&$("urbanMap")){
 map=L.map("urbanMap",{scrollWheelZoom:false}).setView([32.4,53.7],5);
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'}).addTo(map);
 cities.forEach(city=>{const marker=L.circleMarker(city.coords,{radius:8,color:"#f5f0e5",weight:2,fillColor:"#a88f57",fillOpacity:1}).addTo(map);marker.bindPopup('<div class="map-popup"><b>'+escapeHtml(city.name)+'</b><br><small>'+escapeHtml(city.meta)+'</small><br><button type="button" data-city-id="'+city.id+'">نمایه مقدماتی شهر</button></div>');marker.on("popupopen",event=>event.popup.getElement().querySelector("button").addEventListener("click",()=>showCity(city)));markersById[city.id]=marker;});
 window.addEventListener("load",()=>setTimeout(()=>map.invalidateSize(),150));
}else if($("urbanMap")){$("urbanMap").innerHTML="برای نمایش نقشه، اتصال اینترنت لازم است.";}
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
