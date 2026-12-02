
function toggleMenu(){document.querySelector('.navlinks')?.classList.toggle('open')}
function searchEvents(){
 const q=(document.getElementById('eventSearch')?.value||'').toLowerCase();
 document.querySelectorAll('.card').forEach(c=>c.style.display=c.innerText.toLowerCase().includes(q)?'block':'none');
}

function filterEvents(category){
 const cards=document.querySelectorAll('.grid .card');
 cards.forEach(card=>{
  const cardCategory=card.querySelector('.thumb span')?.textContent.trim()||'';
  card.style.display=category==='ทั้งหมด'||cardCategory===category?'block':'none';
 });
 document.querySelectorAll('.filter').forEach(button=>{
  button.classList.toggle('active',button.dataset.category===category);
 });
}

function initEventFilters(){
 document.querySelectorAll('.filter').forEach(button=>{
  button.addEventListener('click',()=>filterEvents(button.dataset.category||button.textContent.trim()));
 });
}
function initEventPopups(){
 document.querySelectorAll('.card .thumb').forEach((thumb,index)=>{
  thumb.setAttribute('role','button');
  thumb.setAttribute('tabindex','0');
  thumb.setAttribute('aria-label','ดูรายละเอียดกิจกรรม');
  const openPopup=()=>{
   const card=thumb.closest('.card');
   if(!card)return;
   const title=card.querySelector('h3')?.textContent.trim()||'กิจกรรม';
   const category=thumb.querySelector('span')?.textContent.trim()||'กิจกรรม';
   const date=card.querySelector('p')?.textContent.trim()||'';
   const imageClass=[...thumb.classList].find(name=>/^event[0-9]+$/.test(name))||'';
   let modal=document.querySelector('.event-modal');
   if(!modal){
    modal=document.createElement('div');
    modal.className='event-modal';
    modal.innerHTML='<div class="event-modal-backdrop"></div><div class="event-modal-card" role="dialog" aria-modal="true"><button type="button" class="event-modal-close" aria-label="ปิด">×</button><div class="event-modal-image"></div><div class="event-modal-body"><span class="event-modal-category"></span><h2></h2><p></p><a class="btn" href="register.html">ลงทะเบียน</a></div></div>';
    document.body.appendChild(modal);
   }
   modal.querySelector('.event-modal-image').className='event-modal-image '+imageClass;
   modal.querySelector('.event-modal-category').textContent=category;
   modal.querySelector('.event-modal-body h2').textContent=title;
   modal.querySelector('.event-modal-body p').textContent=date;
   modal.classList.add('open');
   document.body.classList.add('modal-open');
  };
  thumb.addEventListener('click',openPopup);
  thumb.addEventListener('keydown',event=>{
   if(event.key==='Enter'||event.key===' '){
    event.preventDefault();
    openPopup();
   }
  });
 });

 document.addEventListener('click',event=>{
  const modal=document.querySelector('.event-modal');
  if(!modal)return;
  if(event.target.closest('.event-modal-close')||event.target.closest('.event-modal-backdrop')){
   modal.classList.remove('open');
   document.body.classList.remove('modal-open');
  }
 });
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
   const modal=document.querySelector('.event-modal');
   modal?.classList.remove('open');
   document.body.classList.remove('modal-open');
  }
 });
}
function registerEvent(e){
 e.preventDefault();
 const name=document.getElementById('name').value.trim();
 const email=document.getElementById('email').value.trim();
 if(!name||!email){alert('กรุณากรอกชื่อและอีเมลให้ครบ');return}
 const id='EV-'+Math.floor(100000+Math.random()*900000);
 document.getElementById('regResult').innerHTML=`<div class="status"><strong>ลงทะเบียนสำเร็จ ✅</strong><br>คุณ ${name}<br>หมายเลขการลงทะเบียน: <strong>${id}</strong><br>ระบบบันทึกข้อมูลเรียบร้อยแล้ว</div>`;
}
function checkStatus(e){
 e.preventDefault();
 const id=document.getElementById('regId').value.trim();
 document.getElementById('statusResult').innerHTML=id?`<div class="status"><strong>พบข้อมูลการลงทะเบียน ✅</strong><br>หมายเลข: ${id}<br>สถานะ: <strong>ยืนยันการเข้าร่วม</strong></div>`:'';
}

function renderYearCalendar(){
 const container=document.getElementById('yearCalendar');
 if(!container)return;
 const months=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
 const eventDays={
  12:{
   15:{name:'Creative Design Workshop',times:['09:00','13:30','16:00']},
   18:{name:'E-Sport Tournament',times:['10:00','14:00','18:00']},
   20:{name:'Music Night 2026',times:['17:30','19:00','20:30']},
   22:{name:'Green Community Day',times:['09:30','11:00','13:00']},
   25:{name:'AI for Beginners',times:['10:30','13:30','15:30']},
   28:{name:'Digital Art Challenge',times:['09:00','12:00','14:30']}
  }
 };
 let html='';
 months.forEach((monthName,index)=>{
  const month=index+1;
  const days=new Date(2026,month,0).getDate();
  const firstDay=(new Date(2026,index,1).getDay()+6)%7;
  html+=`<section class="month-calendar"><h2>${monthName} 2569</h2><div class="month-grid"><b>จ</b><b>อ</b><b>พ</b><b>พฤ</b><b>ศ</b><b>ส</b><b>อา</b>`;
  for(let i=0;i<firstDay;i++)html+='<span class="blank"></span>';
  for(let day=1;day<=days;day++){
   const event=eventDays[month]?.[day];
   html+=`<button type="button" class="month-day${event?' event':''}" data-month="${month}" data-day="${day}"${event?` data-event="${event.name}"`:''}${event?` title="${event.name}"`:''}><span>${day}</span>${event?'<i></i>':''}</button>`;
  }
  html+='</div></section>';
 });
 container.innerHTML=html;

 let selectedDate='';
 let selectedEvent='';
 let selectedTime='';
 const dateOutput=document.getElementById('selectedDate');
 const timeOutput=document.getElementById('selectedTime');
 const confirmButton=document.getElementById('confirmCalendarTime');

 const updateSelection=()=>{
  dateOutput.textContent=selectedDate||'ยังไม่ได้เลือกวันที่';
  timeOutput.textContent=selectedTime?`${selectedTime}${selectedEvent?` น. — ${selectedEvent}`:''}`:'ยังไม่ได้เลือกเวลา';
  confirmButton.disabled=!selectedDate||!selectedTime;
 };

 container.addEventListener('click',event=>{
  const dayButton=event.target.closest('.month-day');
  if(!dayButton)return;
  container.querySelectorAll('.month-day.selected').forEach(button=>button.classList.remove('selected'));
  dayButton.classList.add('selected');

  const month=Number(dayButton.dataset.month);
  const day=Number(dayButton.dataset.day);
  const eventData=eventDays[month]?.[day];
  selectedDate=`${day} ${months[month-1]} 2569`;
  selectedEvent=eventData?.name||'';
  selectedTime='';

  let timePanel=document.getElementById('calendarTimePicker');
  if(!timePanel){
   timePanel=document.createElement('section');
   timePanel.id='calendarTimePicker';
   timePanel.className='calendar-time-picker';
   container.insertAdjacentElement('beforebegin',timePanel);
  }

  if(eventData){
   timePanel.innerHTML=`<h3>เลือกเวลาสำหรับ ${eventData.name}</h3><div class="time-options">${eventData.times.map(time=>`<button type="button" class="time-option" data-time="${time}">${time} น.</button>`).join('')}</div>`;
  }else{
   timePanel.innerHTML='<h3>เลือกเวลาว่าง</h3><div class="time-options">'+['09:00','11:00','13:30','16:00','18:30'].map(time=>`<button type="button" class="time-option" data-time="${time}">${time} น.</button>`).join('')+'</div>';
  }
  updateSelection();
 });

 document.addEventListener('click',event=>{
  const timeButton=event.target.closest('.time-option');
  if(!timeButton||timeButton.closest('#calendarTimePicker')===null)return;
  document.querySelectorAll('.time-option.selected').forEach(button=>button.classList.remove('selected'));
  timeButton.classList.add('selected');
  selectedTime=timeButton.dataset.time;
  updateSelection();
 });

 confirmButton.addEventListener('click',()=>{
  const result=document.createElement('p');
  result.className='calendar-confirmed';
  result.textContent=`ยืนยันแล้ว: ${selectedDate} เวลา ${selectedTime} น.${selectedEvent?` — ${selectedEvent}`:''}`;
  const existing=document.querySelector('.calendar-confirmed');
  existing?.remove();
  confirmButton.insertAdjacentElement('afterend',result);
 });
}

renderYearCalendar();
initEventFilters();
initEventPopups();
