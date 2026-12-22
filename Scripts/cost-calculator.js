// Hero cost calculator
(function(){
  var vol=document.getElementById('vol'),$=function(i){return document.getElementById(i)};
  var fr=function(){return document.documentElement.lang==='fr'};
  var usd=function(n){return fr()?Math.round(n).toLocaleString('fr-FR')+'\u00a0$':'$'+Math.round(n).toLocaleString('en-US')};
  function update(){
    var v=+vol.value, max=v*0.12;
    var nowLo=v*0.05, nowHi=v*0.10, goLo=v*0.007, goHi=v*0.02;
    $('volOut').textContent=usd(v);
    vol.style.setProperty('--p',((v-vol.min)/(vol.max-vol.min)*100)+'%');
    $('nowTxt').textContent=usd(nowLo)+' – '+usd(nowHi);
    $('goalTxt').textContent=usd(goLo)+' – '+usd(goHi);
    function set(id,lo,hi){var b=$(id);b.style.left=(lo/max*100)+'%';b.style.width=((hi-lo)/max*100)+'%'}
    set('nowBar',nowLo,nowHi); set('goalBar',goLo,goHi);
    $('saveTxt').textContent=fr()?'Gardez environ '+usd(nowLo-goHi)+' à '+usd(nowHi-goLo)+' par an, et payez depuis votre téléphone.'
      :'Keep roughly '+usd(nowLo-goHi)+' to '+usd(nowHi-goLo)+' a year, and pay from your phone.';
  }
  vol.addEventListener('input',update); document.addEventListener('ntkt:lang',update); update();
})();
