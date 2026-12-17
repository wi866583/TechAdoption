/* OIR / Technology Innovation Hub review prototype. All user-facing demo actions are local only. */
'use strict';
const people = [
  ['David Stillhammer','Manager, Multimedia Events','Event Production'],
  ['El Garofolo','Multimedia Specialist','Event Production'],
  ['Don Merritt, PhD','Director, Learning Resources','Leadership'],
  ['Todd McMahon','Assistant Director, Instructional Technology','Leadership'],
  ['Michael Ferry','Assistant Director, Instructional Technology','Leadership'],
  ['Scott Kant','Multimedia Specialist','Event Production'],
  ['Jose Driver','Multimedia Specialist','Event Production'],
  ['Scott Pritchett','Manager, Multimedia Services','Classroom Support'],
  ['Bob Baydo','Multimedia Specialist','Classroom Support'],
  ['Gustavo Matos','Multimedia Specialist','Classroom Support'],
  ['Brandon Lynch','Audio/Visual Specialist','AV Systems'],
  ['Daniel Salvagione','Audio/Visual Specialist','AV Systems'],
  ['Jose Gonzalez','Audio/Visual Specialist','AV Systems'],
  ['Z Waddington','Audio/Visual Specialist','AV Systems'],
  ['Michael Davignon','IT Client Support Specialist','Classroom Support'],
  ['Chris Morris','Manager, Design Engineering','AV Systems'],
  ['Abdel Perez Tallez','Design Engineer','AV Systems'],
  ['Jamel Miles','Manager, Design Engineering','AV Systems'],
  ['Tatiana Barton','Design Engineer','AV Systems'],
  ['Reza Ramos','Data/Process Development Specialist','Technology Adoption'],
  ['Stephanie Burke','Office Support Associate','Administration'],
  ['Heather Kimley','Technology Change Management Lead','Technology Adoption'],
  ['Pamela Pierce','Technology Change Management Specialist','Technology Adoption'],
  ['Val Palco','Business Systems Analyst','Technology Adoption'],
  ['Elisabeth Fry','Technology Adoption Specialist','Technology Adoption'],
  ['William Zavala','Technology Adoption Specialist','Technology Adoption']
].map(([name,title,team], index) => ({name,title,team,photo:`assets/portrait-${String(index+1).padStart(2,'0')}.jpg`}));

function initDirectory(){
  const grid=document.querySelector('#team-grid'); if(!grid)return;
  const t=document.querySelector('#title-filter'), f=document.querySelector('#team-filter'), count=document.querySelector('#team-count');
  const addOptions=(select,values)=>{for(const value of [...new Set(values)].sort()){const opt=new Option(value,value);select.add(opt)}};
  addOptions(t,people.map(p=>p.title));addOptions(f,people.map(p=>p.team));
  function render(){
    const matches=people.filter(p=>(t.value==='all'||p.title===t.value)&&(f.value==='all'||p.team===f.value));
    grid.replaceChildren();
    for(const p of matches){
      const article=document.createElement('article');article.className='person-card';
      const img=document.createElement('img');img.className='person-photo';img.src=p.photo;img.alt='';img.loading='lazy';img.width=156;img.height=171;
      const name=document.createElement('div');name.className='person-name';name.textContent=p.name;
      const title=document.createElement('div');title.className='person-title';title.textContent=p.title;
      const team=document.createElement('div');team.className='person-team';team.textContent=p.team;
      article.append(img,name,title,team);grid.append(article);
    }
    count.textContent=`Showing ${matches.length} of ${people.length} team members`;
    if(!matches.length){const empty=document.createElement('p');empty.textContent='No team members match those filters.';grid.append(empty)}
  }
  t.addEventListener('change',render);f.addEventListener('change',render);
  document.querySelector('#clear-filters').addEventListener('click',()=>{t.value='all';f.value='all';render()});render();
}
function setupNav(){
  const btn=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav-links');
  btn?.addEventListener('click',()=>{let open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open))});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}));
}
function showDemo(name,description){
 const d=document.querySelector('#demo-dialog');document.querySelector('#demo-title').textContent=name;
 document.querySelector('#demo-copy').textContent=description||`The “${name}” action is present for click-through testing. A live UCF resource URL or system integration has not been supplied, so no request was sent and no data was saved.`;
 d.showModal();
}
function setupDialogs(){
 for(const dialog of document.querySelectorAll('dialog')){
  dialog.querySelectorAll('.dialog-close,.dialog-close-button').forEach(b=>b.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 }
 document.querySelectorAll('.action-demo').forEach(b=>b.addEventListener('click',()=>showDemo(b.dataset.action||b.textContent.trim())));
 document.querySelectorAll('.register').forEach(b=>b.addEventListener('click',()=>showDemo('Training registration',`You selected: ${b.dataset.session}. This is an interactive demonstration; no registration was submitted. Once a live registration URL is approved, the button can link to it.`)));
}
const pages=[
 {title:'Welcome to OIR',url:'index.html#welcome',tags:'office mission resources instructional'},
 {title:'Classroom Support',url:'index.html#classroom',tags:'help teaching spaces classrooms multimedia technology'},
 {title:'Event Production',url:'index.html#events',tags:'events sound live streaming video recording multimedia'},
 {title:'Audio/Visual Systems Design & Programming',url:'index.html#av',tags:'av systems design programming audiovisual request'},
 {title:'Technology Adoption',url:'index.html#adoption',tags:'adoption training specialists change management'},
 {title:'Meet the Teams',url:'index.html#team',tags:'directory employees staff names people filter'},
 {title:'Outreach & Training Events',url:'index.html#outreach',tags:'technology innovation hub teams training'},
 {title:'Technology Adoption and Readiness',url:'technology-adoption-readiness.html#content',tags:'innovation readiness webcourse survey microsoft resources'},
 {title:'Inniative Updates — Zoom Transition for Faculty Accounts',url:'technology-adoption-readiness.html#zoom-transition',tags:'zoom transition faculty accounts tas gas staff students initiative FAQ videos webinars webcourses training'},
 {title:'Microsoft Teams Training',url:'technology-adoption-readiness.html#training',tags:'registration register guide courses events sessions'}
];
function setupSearch(){
 const form=document.querySelector('#site-search');if(!form)return;
 form.addEventListener('submit',event=>{
   event.preventDefault();const term=document.querySelector('#search-input').value.trim().toLowerCase();if(!term)return;
   const results=pages.filter(p=>`${p.title} ${p.tags}`.toLowerCase().includes(term));
   const list=document.querySelector('#search-results');list.replaceChildren();
   document.querySelector('#search-summary').textContent=results.length?`${results.length} matching prototype section${results.length===1?'':'s'} for “${term}”.`:`No matching prototype section for “${term}”. This searches the prototype navigation only, not the UCF website.`;
   for(const r of results){const a=document.createElement('a');a.href=r.url;a.textContent=`${r.title} →`;list.append(a)}
   const dialog=document.querySelector('#search-dialog');dialog.showModal();
 });
}
document.addEventListener('DOMContentLoaded',()=>{setupNav();initDirectory();setupDialogs();setupSearch()});
