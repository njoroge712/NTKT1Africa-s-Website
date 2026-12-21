// Hero cost calculator
(function(){
  var vol=document.getElementById('vol'),$=function(i){return document.getElementById(i)};
  var usd=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
  function update(){
    var v=+vol.value, max=v*0.12;
    var nowLo=v*0.05, nowHi=v*0.10, goLo=v*0.007, goHi=v*0.02;
    $('volOut').textContent=usd(v);
    $('nowTxt').textContent=usd(nowLo)+' – '+usd(nowHi);
    $('goalTxt').textContent=usd(goLo)+' – '+usd(goHi);
    function set(id,lo,hi){var b=$(id);b.style.left=(lo/max*100)+'%';b.style.width=((hi-lo)/max*100)+'%'}
    set('nowBar',nowLo,nowHi); set('goalBar',goLo,goHi);
    $('saveTxt').textContent='Keep roughly '+usd(nowLo-goHi)+' to '+usd(nowHi-goLo)+' a year, and pay from your phone.';
  }
  vol.addEventListener('input',update); update();
})();
