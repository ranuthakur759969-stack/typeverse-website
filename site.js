const menu = document.querySelector('.menu');
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('nav').classList.toggle('open',open);
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
document.querySelector('header').addEventListener('click',e => {if(e.target.closest('a')) toggle(false)});
document.addEventListener('keydown',e => {if(e.key==='Escape') toggle(false)});
const modal = document.querySelector('dialog');
if (modal?.showModal) {
  modal.querySelector('button').onclick = () => modal.close();
  modal.onclick = e => {if(e.target===modal) modal.close()};
  document.querySelectorAll('.card').forEach(card => {
    card.onclick = e => {
      if(e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const title = card.querySelector('strong').textContent;
      modal.querySelector('h3').textContent = title;
      const image = modal.querySelector('img');
      image.alt = title+' gameplay screenshot';
      image.src = card.href;
      modal.querySelector('p').textContent = card.querySelector('[hidden]').textContent;
      modal.showModal();
    };
  });
  const links = document.querySelectorAll('nav a');
  function highlight(){
    let current = 'home';
    for(const section of document.querySelectorAll('main section')) {
      if(section.getBoundingClientRect().top < innerHeight*.4) current=section.id;
    }
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-2) current='contact';
    for(const a of links) a.classList.toggle('active',a.hash==='#'+current);
  }
  addEventListener('scroll',highlight,{passive:true});
  highlight();
}
