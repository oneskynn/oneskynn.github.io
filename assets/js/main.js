function toggleTheme(){
  var r=document.documentElement;
  var dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme=dark?'light':'dark';localStorage.setItem('theme',r.dataset.theme);
}
(function(){
  var content=document.getElementById('content'),toc=document.getElementById('toc');
  if(content&&toc){
    var hs=content.querySelectorAll('h2, h3');
    if(hs.length>=3){
      var html='<p>목차</p><ol>';
      hs.forEach(function(h,i){ if(!h.id)h.id='s-'+i; html+='<li class="'+h.tagName.toLowerCase()+'"><a href="#'+h.id+'">'+h.textContent+'</a></li>'; });
      toc.innerHTML=html+'</ol>';
      var links=toc.querySelectorAll('a');
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id);});}});},{rootMargin:'0px 0px -70% 0px'});
      hs.forEach(function(h){io.observe(h);});
    } else toc.remove();
    content.querySelectorAll('table').forEach(function(t){var w=document.createElement('div');w.className='table-wrap';t.parentNode.insertBefore(w,t);w.appendChild(t);});
  }
  var bar=document.getElementById('progress');
  if(bar&&content){addEventListener('scroll',function(){var h=document.documentElement;var p=h.scrollTop/(h.scrollHeight-h.clientHeight);bar.style.width=(p*100)+'%';},{passive:true});}
})();
