// Revie Home Design System - Extension v6.0.0
(function() {
  'use strict';
  var MONTHS_PT = ['Janeiro','Fevereiro','Mar\u00e7o','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  var WEEKDAYS_PT = ['Dom','Seg','Ter','Qua','Qui','Sex','S\u00e1b'];
  var STYLES = '\
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");\
.css-1q9zpzp,.css-1q9zpzp *{font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important}\
.css-1q9zpzp{background:#f8fafc!important}\
.css-1y1no97{background:linear-gradient(135deg,#0854ce 0%,#3b82f6 50%,#60a5fa 100%)!important;border-radius:16px!important;padding:32px 40px!important;margin-bottom:24px!important;border:none!important}\
.css-1y1no97 .css-14jp1cp p:first-child{font-size:28px!important;font-weight:800!important;color:white!important;letter-spacing:-0.02em!important}\
.css-1y1no97 .css-14jp1cp p:nth-child(2){color:rgba(255,255,255,0.85)!important;font-size:15px!important}\
.css-1y1no97 a,.css-1y1no97 button{background:white!important;color:#0854ce!important;border-radius:12px!important;font-weight:600!important;border:none!important;padding:10px 24px!important}\
.css-1y1no97 a:hover,.css-1y1no97 button:hover{background:#f0f7ff!important;transform:translateY(-1px)!important}\
.css-dvxtzn{display:flex!important;flex-direction:row!important;align-items:center!important;gap:16px!important}\
#revi-ext-banner-logo{width:48px!important;height:48px!important;border-radius:12px!important;flex-shrink:0!important;object-fit:contain!important}\
.css-r4cnfu{display:grid!important;grid-template-columns:1fr!important;gap:20px!important;overflow:visible!important}\
.css-r4cnfu>div.chakra-card:nth-child(2){display:none!important}\
.css-r4cnfu>div.chakra-card,.css-d4szg3{background:white!important;border-radius:16px!important;border:1px solid #e2e8f0!important;box-shadow:none!important;padding:0!important;overflow:visible!important}\
.css-r4cnfu>div.chakra-card:hover{box-shadow:none!important}\
.css-r4cnfu>div.chakra-card .css-1ogkxqv{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:12px!important;padding:0 24px 24px!important}\
.css-r4cnfu>div.chakra-card .css-1sl53ol{display:flex!important;justify-content:space-between!important;align-items:center!important;padding:20px 24px 16px!important;overflow:visible!important}\
.css-18j379d{font-size:22px!important;font-weight:700!important;color:#1e293b!important;letter-spacing:-0.02em!important}\
.css-1e65xo3{overflow:visible!important}\
.css-w0m7gf{background:#f9fafb!important;border-radius:12px!important;padding:16px!important;border:1px solid #f3f4f6!important;box-shadow:none!important;display:flex!important;align-items:center!important;gap:16px!important;min-width:unset!important;max-width:unset!important;width:100%!important;box-sizing:border-box!important}\
.css-19icxts{width:48px!important;height:48px!important;min-width:48px!important;border-radius:50%!important;background:#0854ce!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 1px 2px 0 rgba(0,0,0,0.05)!important}\
.css-19icxts p,.css-19icxts span{color:white!important;font-weight:700!important;font-size:12px!important}\
.css-w0m7gf dt{font-size:10px!important;font-weight:700!important;color:#6b7280!important;text-transform:uppercase!important;letter-spacing:0.05em!important}\
.css-w0m7gf dd{font-size:20px!important;font-weight:700!important;color:#111827!important}\
.css-pqi5e0>p:first-child,.css-s8rj77>p:first-child,.css-2zjy7g>p:first-child,.css-mczjlz>p:first-child,.css-1yzl7nc>p:first-child,.css-thrf6w>p:first-child,.css-1q8mmbr>p:first-child,.css-9r0x8x>p:first-child,h2,h3{font-weight:700!important;color:#1e293b!important;letter-spacing:-0.01em!important}\
.css-pqi5e0{margin-top:8px!important}\
.css-tkk09h{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:16px!important;padding-bottom:12px!important;scroll-snap-type:x mandatory!important;-webkit-overflow-scrolling:touch!important;grid-template-columns:unset!important}\
.css-tkk09h::-webkit-scrollbar{height:6px!important}\
.css-tkk09h::-webkit-scrollbar-track{background:#f1f5f9!important;border-radius:3px!important}\
.css-tkk09h::-webkit-scrollbar-thumb{background:#cbd5e1!important;border-radius:3px!important}\
.css-tkk09h>div{min-width:300px!important;max-width:300px!important;flex-shrink:0!important;scroll-snap-align:start!important;background:white!important;border-radius:16px!important;border:1px solid #e2e8f0!important;box-shadow:0 1px 3px rgba(0,0,0,0.04)!important;padding:20px!important}\
.css-tkk09h>div:hover{box-shadow:0 4px 12px rgba(0,0,0,0.08)!important;transform:translateY(-2px)!important;border-color:#0854ce40!important}\
.css-s8rj77,.css-2zjy7g,.css-mczjlz,.css-1yzl7nc,.css-thrf6w,.css-1q8mmbr,.css-9r0x8x{background:white!important;border-radius:16px!important;border:1px solid #e2e8f0!important;box-shadow:0 1px 3px rgba(0,0,0,0.04)!important;padding:24px!important}\
.css-xranju{padding:0!important}\
table{border-collapse:separate!important;border-spacing:0!important}\
thead th{background:#f8fafc!important;font-weight:600!important;color:#475569!important;font-size:13px!important;text-transform:uppercase!important;letter-spacing:0.05em!important;padding:12px 16px!important;border-bottom:2px solid #e2e8f0!important}\
tbody td{padding:12px 16px!important;border-bottom:1px solid #f1f5f9!important;color:#334155!important;font-size:14px!important}\
tbody tr:hover td{background:#f8fafc!important}\
select{border-radius:8px!important;border:1px solid #e2e8f0!important;padding:8px 12px!important;font-size:14px!important;color:#334155!important;background:white!important}\
select:focus{border-color:#0854ce!important;box-shadow:0 0 0 3px rgba(8,84,206,0.1)!important;outline:none!important}\
.css-pqi5e0>p:nth-child(2),.css-s8rj77>p:nth-child(2),.css-2zjy7g>p:nth-child(2),.css-mczjlz>p:nth-child(2),.css-1yzl7nc>p:nth-child(2),.css-thrf6w>p:nth-child(2),.css-9r0x8x>p:nth-child(2){color:#64748b!important;font-size:14px!important}\
#revi-ext-metrics-header,#revi-ext-download-btn,#revi-direct-download{display:none!important}\
';
  var STYLES_PICKER = '\
#revi-range-btn{display:inline-flex!important;align-items:center!important;gap:8px!important;padding:8px 16px!important;background:white!important;border:1px solid #e2e8f0!important;border-radius:8px!important;font-family:"Inter",sans-serif!important;font-size:14px!important;font-weight:400!important;color:#334155!important;cursor:pointer!important;height:40px!important;white-space:nowrap!important;box-shadow:0 1px 2px rgba(0,0,0,0.05)!important}\
#revi-range-btn:hover{background:#f8fafc!important;border-color:#cbd5e1!important}\
#revi-range-btn:focus{outline:none!important;border-color:#0854ce!important;box-shadow:0 0 0 3px rgba(8,84,206,0.1)!important}\
#revi-range-btn svg{color:#64748b!important;flex-shrink:0!important}\
#revi-range-popover{position:absolute!important;top:calc(100% + 4px)!important;right:0!important;z-index:99999!important;animation:revi-popover-in .15s ease!important}\
@keyframes revi-popover-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}\
#revi-range-popover-inner{background:white!important;border:1px solid #e2e8f0!important;border-radius:12px!important;box-shadow:0 10px 40px rgba(0,0,0,0.12),0 2px 6px rgba(0,0,0,0.04)!important;padding:16px!important;font-family:"Inter",sans-serif!important}\
.revi-cal{width:280px!important;user-select:none!important}\
.revi-cal-header{display:flex!important;align-items:center!important;justify-content:space-between!important;margin-bottom:12px!important;padding:0 4px!important}\
.revi-cal-header span{font-size:14px!important;font-weight:600!important;color:#0f172a!important}\
.revi-cal-nav{display:flex!important;align-items:center!important;justify-content:center!important;width:28px!important;height:28px!important;border:none!important;background:transparent!important;cursor:pointer!important;border-radius:6px!important;color:#64748b!important;font-size:16px!important;padding:0!important}\
.revi-cal-nav:hover{background:#f1f5f9!important;color:#0f172a!important}\
.revi-cal-weekdays{display:grid!important;grid-template-columns:repeat(7,1fr)!important;margin-bottom:4px!important}\
.revi-cal-weekdays span{text-align:center!important;font-size:12px!important;font-weight:500!important;color:#94a3b8!important;padding:4px 0!important}\
.revi-cal-days{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:1px!important}\
.revi-cal-day{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;aspect-ratio:1!important;border:none!important;background:transparent!important;cursor:pointer!important;font-size:13px!important;font-weight:400!important;color:#0f172a!important;border-radius:8px!important;padding:0!important;position:relative!important}\
.revi-cal-day:hover:not(.revi-cal-day-disabled):not(.revi-cal-day-selected-start):not(.revi-cal-day-selected-end){background:#f1f5f9!important}\
.revi-cal-day-other{color:#cbd5e1!important}\
.revi-cal-day-today{font-weight:600!important;background:#f1f5f9!important}\
.revi-cal-day-disabled{color:#e2e8f0!important;cursor:default!important}\
.revi-cal-day-in-range{background:#eff6ff!important;border-radius:0!important;color:#0854ce!important}\
.revi-cal-day-selected-start{background:#0854ce!important;color:white!important;border-radius:8px 0 0 8px!important;font-weight:600!important}\
.revi-cal-day-selected-end{background:#0854ce!important;color:white!important;border-radius:0 8px 8px 0!important;font-weight:600!important}\
.revi-cal-day-selected-start.revi-cal-day-selected-end{border-radius:8px!important}\
#revi-range-actions{display:flex!important;justify-content:flex-end!important;gap:8px!important;margin-top:12px!important;padding-top:12px!important;border-top:1px solid #f1f5f9!important}\
#revi-range-cancel{padding:6px 16px!important;background:white!important;border:1px solid #e2e8f0!important;border-radius:6px!important;font-size:13px!important;font-weight:500!important;color:#64748b!important;cursor:pointer!important;font-family:"Inter",sans-serif!important}\
#revi-range-cancel:hover{background:#f8fafc!important}\
#revi-range-apply{padding:6px 16px!important;background:#0854ce!important;border:1px solid #0854ce!important;border-radius:6px!important;font-size:13px!important;font-weight:500!important;color:white!important;cursor:pointer!important;font-family:"Inter",sans-serif!important}\
#revi-range-apply:hover{background:#0648b3!important}\
';
  var styleEl=null;
  function injectStyles(){if(styleEl&&document.head.contains(styleEl))return;styleEl=document.createElement('style');styleEl.id='revi-ext-design-system';styleEl.textContent=STYLES+STYLES_PICKER;document.head.appendChild(styleEl)}
  function formatDateBR(d){var day=String(d.getDate()).padStart(2,'0');var mon=d.toLocaleDateString('pt-BR',{month:'short'}).replace('.','');return day+' de '+mon+' '+d.getFullYear()}
  function isSameDay(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
  function isInRange(day,from,to){return from&&to&&day.getTime()>from.getTime()&&day.getTime()<to.getTime()}
  function getDaysInMonth(y,m){return new Date(y,m+1,0).getDate()}
  function getFirstDayOfWeek(y,m){return new Date(y,m,1).getDay()}
  function renderCalendar(container,monthDate,showLeftNav,showRightNav,tempFrom,tempTo){
    var year=monthDate.getFullYear(),month=monthDate.getMonth(),daysInMonth=getDaysInMonth(year,month),firstDay=getFirstDayOfWeek(year,month),today=new Date();
    var html='<div class="revi-cal-header">';
    html+=showLeftNav?'<button class="revi-cal-nav" data-nav="prev" type="button">\u2039</button>':'<div style="width:28px"></div>';
    html+='<span>'+MONTHS_PT[month]+' '+year+'</span>';
    html+=showRightNav?'<button class="revi-cal-nav" data-nav="next" type="button">\u203a</button>':'<div style="width:28px"></div>';
    html+='</div><div class="revi-cal-weekdays">';
    WEEKDAYS_PT.forEach(function(w){html+='<span>'+w+'</span>'});
    html+='</div><div class="revi-cal-days">';
    var pd=getDaysInMonth(month===0?year-1:year,month===0?11:month-1);
    for(var i=firstDay-1;i>=0;i--)html+='<button class="revi-cal-day revi-cal-day-other" type="button" disabled>'+(pd-i)+'</button>';
    for(var d=1;d<=daysInMonth;d++){
      var dd=new Date(year,month,d),cls='revi-cal-day';
      if(isSameDay(dd,today))cls+=' revi-cal-day-today';
      if(tempFrom&&isSameDay(dd,tempFrom))cls+=' revi-cal-day-selected-start';
      if(tempTo&&isSameDay(dd,tempTo))cls+=' revi-cal-day-selected-end';
      if(isInRange(dd,tempFrom,tempTo))cls+=' revi-cal-day-in-range';
      html+='<button class="'+cls+'" type="button" data-date="'+year+'-'+String(month+1).padStart(2,'0')+'-'+String(d).padStart(2,'0')+'">'+d+'</button>'
    }
    var rem=(firstDay+daysInMonth)%7;if(rem>0)for(var i=1;i<=7-rem;i++)html+='<button class="revi-cal-day revi-cal-day-other" type="button" disabled>'+i+'</button>';
    html+='</div>';container.innerHTML=html
  }
  function addBannerLogo(){
    if(document.getElementById('revi-ext-banner-logo'))return;
    var greetingDiv=document.querySelector('.css-dvxtzn');
    if(!greetingDiv)return;
    var logo=document.createElement('img');
    logo.id='revi-ext-banner-logo';logo.src='https://www.inbox.userevi.com/logo192.png';logo.alt='Revi';
    var kids=Array.from(greetingDiv.children);
    var textWrap=document.createElement('div');textWrap.id='revi-ext-text-wrap';
    kids.forEach(function(c){textWrap.appendChild(c)});
    greetingDiv.appendChild(logo);greetingDiv.appendChild(textWrap)
  }
  function mergeCards(){
    var grid=document.querySelector('.css-r4cnfu');if(!grid)return;
    var cards=grid.querySelectorAll(':scope>div.chakra-card');if(cards.length<2)return;
    var card0=cards[0],card1=cards[1];
    if(card1.style.display==='none')return;
    var body0=card0.querySelector('.css-1ogkxqv'),body1=card1.querySelector('.css-1ogkxqv');
    if(!body0||!body1)return;
    Array.from(body1.querySelectorAll('.css-w0m7gf')).forEach(function(m){body0.appendChild(m)});
    card1.style.display='none';
    var header=card0.querySelector('.css-1sl53ol');
    if(header){header.querySelectorAll('p').forEach(function(p){if(/\d{2}\/\d{2}\/\d{4}\s+a\s+\d{2}\/\d{2}\/\d{4}/.test(p.textContent))p.style.display='none'})}
  }
  function setupRangePicker(){
    if(document.getElementById('revi-range-picker'))return;
    var card=document.querySelector('.css-r4cnfu>div.chakra-card');if(!card)return;
    var header=card.querySelector('.css-1sl53ol');if(!header)return;
    var origDP=document.querySelector('.css-1fpbagy');if(origDP)origDP.style.display='none';
    var origInputs=origDP?origDP.querySelectorAll('input[type="date"]'):[];
    var startStr=origInputs[0]?origInputs[0].value:'2024-03-20',endStr=origInputs[1]?origInputs[1].value:'2026-03-21';
    var rangeFrom=new Date(startStr+'T00:00:00'),rangeTo=new Date(endStr+'T00:00:00');
    var tempFrom=new Date(rangeFrom),tempTo=new Date(rangeTo),selectingStart=true;
    var leftMonth=new Date(rangeTo.getFullYear(),rangeTo.getMonth()-1,1),rightMonth=new Date(rangeTo.getFullYear(),rangeTo.getMonth(),1);
    var calIcon='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>';
    var wrapper=document.createElement('div');wrapper.id='revi-range-picker';wrapper.style.cssText='display:flex;align-items:center;position:relative;z-index:1000;';
    var btn=document.createElement('button');btn.id='revi-range-btn';btn.type='button';
    btn.innerHTML=calIcon+'<span id="revi-range-label">'+formatDateBR(rangeFrom)+' \u2013 '+formatDateBR(rangeTo)+'</span>';
    var popover=document.createElement('div');popover.id='revi-range-popover';popover.style.display='none';
    popover.innerHTML='<div id="revi-range-popover-inner"><div style="display:flex;gap:24px"><div id="revi-cal-left" class="revi-cal"></div><div id="revi-cal-right" class="revi-cal"></div></div><div id="revi-range-actions"><button id="revi-range-cancel" type="button">Cancelar</button><button id="revi-range-apply" type="button">Aplicar</button></div></div>';
    wrapper.appendChild(btn);wrapper.appendChild(popover);header.appendChild(wrapper);
    popover.addEventListener('click',function(e){e.stopPropagation()});
    function render(){
      var lc=document.getElementById('revi-cal-left'),rc=document.getElementById('revi-cal-right');if(!lc||!rc)return;
      renderCalendar(lc,leftMonth,true,false,tempFrom,tempTo);renderCalendar(rc,rightMonth,false,true,tempFrom,tempTo);
      var pb=lc.querySelector('[data-nav="prev"]'),nb=rc.querySelector('[data-nav="next"]');
      if(pb)pb.addEventListener('click',function(){leftMonth=new Date(leftMonth.getFullYear(),leftMonth.getMonth()-1,1);rightMonth=new Date(rightMonth.getFullYear(),rightMonth.getMonth()-1,1);render()});
      if(nb)nb.addEventListener('click',function(){leftMonth=new Date(leftMonth.getFullYear(),leftMonth.getMonth()+1,1);rightMonth=new Date(rightMonth.getFullYear(),rightMonth.getMonth()+1,1);render()});
      [lc,rc].forEach(function(cal){cal.querySelectorAll('.revi-cal-day[data-date]').forEach(function(db){db.addEventListener('click',function(){
        var nd=new Date(db.dataset.date+'T00:00:00');
        if(selectingStart){tempFrom=nd;tempTo=null;selectingStart=false}else{if(nd<tempFrom){tempTo=tempFrom;tempFrom=nd}else{tempTo=nd}selectingStart=true}render()})})})
    }
    btn.addEventListener('click',function(e){e.stopPropagation();if(popover.style.display!=='none'){popover.style.display='none';return}tempFrom=new Date(rangeFrom);tempTo=new Date(rangeTo);selectingStart=true;leftMonth=new Date(rangeTo.getFullYear(),rangeTo.getMonth()-1,1);rightMonth=new Date(rangeTo.getFullYear(),rangeTo.getMonth(),1);popover.style.display='block';render()});
    document.getElementById('revi-range-cancel').addEventListener('click',function(){popover.style.display='none'});
    document.getElementById('revi-range-apply').addEventListener('click',function(){
      if(!tempFrom||!tempTo)return;rangeFrom=new Date(tempFrom);rangeTo=new Date(tempTo);
      document.getElementById('revi-range-label').textContent=formatDateBR(rangeFrom)+' \u2013 '+formatDateBR(rangeTo);
      if(origInputs[0]){origInputs[0].value=rangeFrom.toISOString().split('T')[0];origInputs[0].dispatchEvent(new Event('input',{bubbles:true}));origInputs[0].dispatchEvent(new Event('change',{bubbles:true}))}
      if(origInputs[1]){origInputs[1].value=rangeTo.toISOString().split('T')[0];origInputs[1].dispatchEvent(new Event('input',{bubbles:true}));origInputs[1].dispatchEvent(new Event('change',{bubbles:true}))}
      popover.style.display='none'});
    document.addEventListener('click',function(e){if(!document.getElementById('revi-range-picker').contains(e.target))popover.style.display='none'})
  }
  function applyDesignSystem(){
    if(!window.location.pathname.includes('/home')){if(styleEl&&document.head.contains(styleEl))styleEl.remove();var rp=document.getElementById('revi-range-picker');if(rp)rp.remove();return}
    injectStyles();setTimeout(function(){addBannerLogo();mergeCards();setupRangePicker()},500)
  }
  applyDesignSystem();
  var observer=new MutationObserver(function(){applyDesignSystem()});
  observer.observe(document.body,{childList:true,subtree:true});
  window.addEventListener('popstate',function(){setTimeout(applyDesignSystem,300)});
  var oPush=history.pushState,oReplace=history.replaceState;
  history.pushState=function(){oPush.apply(this,arguments);setTimeout(applyDesignSystem,300)};
  history.replaceState=function(){oReplace.apply(this,arguments);setTimeout(applyDesignSystem,300)};
})();
