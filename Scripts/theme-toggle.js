// Light / dark mode toggle button
(function(){
  var root=document.documentElement,tbtn=document.getElementById('themeBtn');
  function cur(){return root.getAttribute('data-theme')||(window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}
  function sync(){var d=cur()==='dark';tbtn.setAttribute('aria-pressed',d);var f=root.lang==='fr';tbtn.setAttribute('aria-label',d?(f?'Passer en mode clair':'Switch to light mode'):(f?'Passer en mode sombre':'Switch to dark mode'));tbtn.textContent=d?'☀':'☾'}
  tbtn.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('ntkt-theme',n)}catch(e){}sync()});
  sync();document.addEventListener('ntkt:lang',sync);
})();
