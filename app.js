const $=id=>document.getElementById(id);
const ids=['customer','phone','pickup','destination','date','vehicle','km','rate','driver','toll','parking','hotel','other','discount','override','notes','partner','fuel','businessCost','advance'];
const money=n=>'₹'+(Number(n)||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const num=id=>Math.max(0,Number($(id).value)||0);
const rateDefaults={Aura:14,Ertiga:16,Partner:0};
function totals(){
 const base=num('km')*num('rate');
 const extras=num('driver')+num('toll')+num('parking')+num('hotel')+num('other');
 const auto=Math.max(0,base+extras-num('discount'));
 const final=num('override')>0?num('override'):auto;
 const cost=num('partner')+num('fuel')+num('driver')+num('toll')+num('parking')+num('hotel')+num('other')+num('businessCost');
 const profit=final-cost;
 $('customerTotal').textContent=money(final);
 $('costTotal').textContent=money(cost);
 $('profitTotal').textContent=money(profit);
 $('balanceTotal').textContent=money(Math.max(0,final-num('advance')));
 return {base,extras,final,cost,profit,balance:Math.max(0,final-num('advance'))};
}
function getData(){const d={};ids.forEach(id=>d[id]=$(id).value);return {...d,...totals(),savedAt:new Date().toISOString()};}
function loadData(d){ids.forEach(id=>{if(d[id]!==undefined)$(id).value=d[id]});totals();}
function setLang(lang){document.documentElement.lang=lang;document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);}
$('language').addEventListener('change',e=>setLang(e.target.value));
$('vehicle').addEventListener('change',e=>{if(e.target.value!=='Partner')$('rate').value=rateDefaults[e.target.value];totals()});
ids.forEach(id=>$(id).addEventListener('input',totals));
function customerPrint(d){
 const route=[d.pickup,d.destination].filter(Boolean).join(' → ');
 $('printArea').innerHTML=`<div class="print-head"><div><h1>ADITYA TOUR'S AND TRAVELS</h1><div>EXPLORE MAHARASHTRA & BEYOND</div><div>Safe • Comfortable • Affordable</div></div><div style="text-align:right"><b>TRAVEL QUOTATION</b><br>${new Date().toLocaleDateString('en-IN')}</div></div>
 <table class="print-table"><tr><td><b>Customer</b></td><td>${esc(d.customer||'—')}</td><td><b>Mobile</b></td><td>${esc(d.phone||'—')}</td></tr><tr><td><b>Travel date</b></td><td>${esc(d.date||'—')}</td><td><b>Vehicle</b></td><td>${esc(d.vehicle)}</td></tr><tr><td><b>Pickup</b></td><td>${esc(d.pickup||'—')}</td><td><b>Route</b></td><td>${esc(route||'—')}</td></tr><tr><td><b>Distance</b></td><td>${esc(d.km)} km</td><td><b>Rate</b></td><td>${money(d.rate)}/km</td></tr></table>
 <table class="print-table"><tr><td>Trip distance (${d.km} km × ${money(d.rate)})</td><td style="text-align:right">${money(d.base)}</td></tr><tr><td>Additional charges (as entered)</td><td style="text-align:right">${money(d.extras)}</td></tr><tr><td>Discount</td><td style="text-align:right">− ${money(d.discount)}</td></tr></table>
 <div class="print-total">Total quotation: ${money(d.final)}</div><div>Advance received: ${money(d.advance)} &nbsp; | &nbsp; Balance: ${money(d.balance)}</div>
 <div class="print-note"><b>Inclusions / notes:</b>\n${esc(d.notes||'As discussed.')}</div><div class="print-foot">Thank you for choosing ADITYA TOUR'S AND TRAVELS.<br>Bookings: 8828040723 | 93720 03947<br>Final itinerary and inclusions are subject to written confirmation.</div>`;
 window.print();
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('pdfBtn').onclick=()=>customerPrint(getData());
function saved(){try{return JSON.parse(localStorage.getItem('adityaQuotes')||'[]')}catch{return []}}
function renderSaved(){const arr=saved();$('savedList').innerHTML=arr.length?arr.map((d,i)=>`<div class="saved-item"><div><strong>${esc(d.customer||'Unnamed customer')} · ${money(d.final)}</strong><small>${esc(d.destination||d.pickup||'Trip')} · ${new Date(d.savedAt).toLocaleDateString('en-IN')}</small></div><div><button data-load="${i}">Open</button></div></div>`).join(''):'<p class="hint">No quotations saved yet.</p>';$('savedList').querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>loadData(arr[Number(b.dataset.load)]));}
$('saveBtn').onclick=()=>{const arr=saved();arr.unshift(getData());localStorage.setItem('adityaQuotes',JSON.stringify(arr.slice(0,50)));renderSaved();alert('Quotation saved on this device.');};
$('clearBtn').onclick=()=>{if(confirm('Delete all saved quotations from this device?')){localStorage.removeItem('adityaQuotes');renderSaved();}};
$('whatsappBtn').onclick=()=>{const d=getData();const msg=`ADITYA TOUR'S AND TRAVELS\nTrip: ${d.pickup} to ${d.destination}\nDate: ${d.date}\nVehicle: ${d.vehicle}\nDistance: ${d.km} km\nQuotation: ${money(d.final)}\nAdvance: ${money(d.advance)}\nBalance: ${money(d.balance)}\nFor booking: 8828040723`;const phone=d.phone.replace(/\D/g,'');window.open(`https://wa.me/${phone.length===10?'91'+phone:phone}?text=${encodeURIComponent(msg)}`,'_blank');};
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
totals();renderSaved();