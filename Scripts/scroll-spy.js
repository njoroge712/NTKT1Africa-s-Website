// Highlights the nav link of the section in view
(function(){
  var nav=document.getElementById('nav');
  var links=[].slice.call(nav.querySelectorAll('a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  function setActive(i){links.forEach(function(a,j){a.classList.toggle('on',i===j);if(i===j)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
  function spy(){
    var line=window.innerHeight*0.3,cur=0;
    secs.forEach(function(sec,i){if(sec&&sec.getBoundingClientRect().top<=line)cur=i});
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur=secs.length-1;
    setActive(cur);
  }
  var tick=false;
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;spy()})}},{passive:true});
  window.addEventListener('resize',spy);
  links.forEach(function(a,i){a.addEventListener('click',function(){setActive(i)})});
  spy();
})();
