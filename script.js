
const routes=[...document.querySelectorAll('[data-view]')].map(v=>v.id);let current=null;
const galleryRoutes={
 portfolio:['all','All work.','All research, engineering and outreach projects.'],
 'portfolio-instrumentation':['instrumentation','Scientific instrumentation.','Completed instruments and the optical development behind them.'],
 'portfolio-research':['research','Research & presentations.','Conference contributions and original laboratory research.'],
 'portfolio-fab':['fab','Fabrication & electronics.','Digital manufacturing, PCB work and applied engineering.'],
 'portfolio-vr':['vr','VR & digital learning.','Immersive technology and digital science experiences.'],
 'portfolio-edu':['edu','STEAM & outreach.','Technical mentorship, Arduino kits and practical workshops.']
};
function renderGallery(route){
 const [cat,title,intro]=galleryRoutes[route];
 document.getElementById('galleryHeading').textContent=title;
 document.getElementById('galleryIntro').textContent=intro+' Open a photograph or project title to read its story.';
 let count=0;
 document.querySelectorAll('.project').forEach(p=>{p.hidden=cat!=='all'&&p.dataset.category!==cat;if(!p.hidden)count++});
 document.getElementById('galleryCount').textContent=count+' project'+(count===1?'':'s');
 document.querySelectorAll('[data-filter]').forEach(a=>{if(a.dataset.filter===cat)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function renderRoute(){
 let hash=location.hash.slice(1)||'overview';
 if(!routes.includes(hash)&&!Object.hasOwn(galleryRoutes,hash))hash='overview';
 let view=Object.hasOwn(galleryRoutes,hash)?'portfolio':hash;
 for(const v of document.querySelectorAll('[data-view]'))v.hidden=v.id!==view;
 if(view==='portfolio')renderGallery(hash);
 for(const a of document.querySelectorAll('[data-route]')){
 const section=hash.startsWith('project-')||view==='portfolio'?'portfolio':hash==='evidence'?'evidence':hash;
 if(a.dataset.route===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 }
 if(current!==hash){window.scrollTo(0,0);current=hash}
}
window.addEventListener('hashchange',renderRoute);renderRoute();
const box=document.getElementById('lightbox'),large=document.getElementById('largePhoto'),closeBtn=document.getElementById('closeLightbox');let focusBefore;
function showPhoto(img){focusBefore=img;large.src=img.src;large.alt=img.alt;box.hidden=false;document.body.style.overflow='hidden';closeBtn.focus()}
function closePhoto(){box.hidden=true;document.body.style.overflow='';large.removeAttribute('src');if(focusBefore)focusBefore.focus()}
document.querySelectorAll('.zoomable').forEach(img=>{img.addEventListener('click',()=>showPhoto(img));img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPhoto(img)}})});box.addEventListener('click',closePhoto);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)closePhoto()});
const siteMenu=document.getElementById('siteMenu');
const menuToggle=document.getElementById('menuToggle');
const menuClose=document.getElementById('menuClose');
function openSiteMenu(){if(siteMenu.open)return;siteMenu.showModal();menuToggle.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';menuClose.focus()}
function setClosedState(){menuToggle.setAttribute('aria-expanded','false');document.body.style.overflow='';menuToggle.focus()}
function closeSiteMenu(){if(siteMenu.open)siteMenu.close();setClosedState()}
menuToggle.addEventListener('click',openSiteMenu);
menuClose.addEventListener('click',closeSiteMenu);
siteMenu.addEventListener('close',setClosedState);
siteMenu.addEventListener('cancel',e=>{e.preventDefault();closeSiteMenu()});
siteMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeSiteMenu));
window.addEventListener('hashchange',()=>{if(siteMenu.open)closeSiteMenu()});

