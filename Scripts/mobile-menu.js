// Mobile navigation menu
(function(){
  var nav=document.getElementById('nav');
  var btn=document.querySelector('.menu');
  btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
})();
