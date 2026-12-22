/* えらんで モーション層 v1 */
(function(){
  var d=document,root=d.documentElement,rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('mo');
  // 見出しを行ごとに分ける
  var h1=d.querySelector('.hero h1');
  if(h1){h1.innerHTML=h1.innerHTML.split(/<br\s*\/?>/i).map(function(t){return '<span class="ln"><span>'+t+'</span></span>'}).join('');}
  // 視差用の包み
  var heroImg=d.querySelector('.hero .ph img');
  if(heroImg){var w=d.createElement('div');w.className='mo-px';heroImg.parentNode.insertBefore(w,heroImg);w.appendChild(heroImg);}
  var bar=d.createElement('div');bar.className='mo-bar';d.body.appendChild(bar);
  requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.add('mo-in')})});
  // 表示時に出す要素（見出し・写真・メニュー行）
  var sel='main .h2, main .eyebrow, main h1:not(.hero h1), main .ph:not(.hero .ph), main .mrow, main .st h2, main .info';
  var els=[].slice.call(d.querySelectorAll(sel));
  els.forEach(function(el){el.setAttribute('data-rv','')});
  if(rm||!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('on')});}
  else{
    var io=new IntersectionObserver(function(es){
      var k=0;es.forEach(function(x){if(x.isIntersecting){var el=x.target;el.style.transitionDelay=(k++*90)+'ms';el.classList.add('on');io.unobserve(el);}})
    },{rootMargin:'0px 0px -12% 0px',threshold:.01});
    els.forEach(function(el){io.observe(el)});
  }
  if(rm)return;
  var hd=d.querySelector('.hd'),hero=d.querySelector('.hero'),px=d.querySelector('.mo-px');
  var drifts=[].slice.call(d.querySelectorAll('main .ph:not(.hero .ph)'));
  var last=0,ticking=false;
  function frame(){
    ticking=false;
    var y=window.scrollY,h=window.innerHeight,max=d.documentElement.scrollHeight-h;
    bar.style.transform='scaleX('+(max>0?y/max:0)+')';
    if(px&&y<h*1.2)px.style.transform='translate3d(0,'+(y*.35)+'px,0)';
    if(hd){
      var lim=hero?hero.offsetHeight-80:40;
      hd.classList.toggle('mo-solid',y>lim||!hero);
      hd.classList.toggle('mo-hide',y>last&&y>lim+120);
    }
    drifts.forEach(function(p){
      var r=p.getBoundingClientRect();if(r.bottom<0||r.top>h)return;
      var c=(r.top+r.height/2-h/2)/h;var img=p.firstElementChild;
      if(p.classList.contains('on')&&img){img.style.translate='0 '+(c*-28).toFixed(1)+'px';}
    });
    last=y;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
  frame();
})();
