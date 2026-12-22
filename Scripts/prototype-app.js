// Interactive OPay concept prototype
(function(){
  var app=document.getElementById('app');if(!app)return;
  var V={};[].forEach.call(app.querySelectorAll('.view'),function(v){V[v.getAttribute('data-view')]=v});
  var $=function(i){return document.getElementById(i)},all=function(q){return [].slice.call(app.querySelectorAll(q))};
  var R={Togo:{s:'CFA ',r:.405,d:0,c:'XOF'},Tanzania:{s:'TSh ',r:1.85,d:0,c:'TZS'},Kenya:{s:'KSh ',r:.0945,d:2,c:'KES'},Benin:{s:'CFA ',r:.405,d:0,c:'XOF'}};
  var S={bal:250000,hide:true,amt:0,cc:null,pin:''},live=false;
  // Live mid-market rates (free, no key); keeps the indicative rates above if offline or blocked
  if(window.fetch)fetch('https://open.er-api.com/v6/latest/NGN').then(function(r){return r.json()}).then(function(d){
    if(!d||d.result!=='success')return;for(var k in R){var x=d.rates&&d.rates[R[k].c];if(x>0)R[k].r=+x.toPrecision(3)}live=true;xb()}).catch(function(){});
  var n2=function(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0})};
  function bal(){$('balTxt').textContent=S.hide?'₦*****':'₦'+n2(S.bal,2)}
  function go(n){for(var k in V)V[k].classList.toggle('on',k===n);app.setAttribute('data-screen',n);V[n].scrollTop=0;if(n==='home')bal()}
  function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2400)}
  function login(){var p=$('lgPhone').value.replace(/\D/g,''),w=$('lgPass').value;
    if(p==='08012345678'&&w==='test1234'){$('lgMsg').textContent='';$('lgBtn').classList.remove('pulse');go('home')}else $('lgMsg').textContent='Incorrect details. Use the prefilled test account.'}
  $('lgBtn').onclick=login;[$('lgPhone'),$('lgPass')].forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter')login()}});
  $('eye').onclick=function(){S.hide=!S.hide;this.setAttribute('aria-pressed',!S.hide);this.setAttribute('aria-label',S.hide?'Show balance':'Hide balance');bal()};
  all('[data-toast]').forEach(function(b){b.onclick=function(){toast('Demo: only Send Abroad is live in this prototype.')}});
  all('[data-go]').forEach(function(b){b.onclick=function(){go(b.getAttribute('data-go'))}});
  $('tileNtkt').onclick=function(){go('xb')};$('tabMe').onclick=function(){go('login')};
  function xb(){var r=S.cc&&R[S.cc],ok=S.amt>0&&r,over=S.amt>S.bal;$('recv').hidden=!ok;
    if(ok){$('rcCountry').textContent=S.cc;$('rcAmt').textContent=r.s+n2(S.amt*r.r,r.d);$('rcRate').textContent='1 NGN = '+r.r+' '+r.c+(live?' (live rate)':' (indicative rate)');
      $('rcFee').textContent='Fee: at most ₦'+n2(S.amt*.02)+' (2%). The same transfer costs ₦'+n2(S.amt*.05)+'–₦'+n2(S.amt*.10)+' today.'}
    $('xbMsg').textContent=over?'That is more than your balance of ₦'+n2(S.bal)+'.':'';$('xbSend').disabled=!ok||over}
  $('xbAmt').oninput=function(){var d=this.value.replace(/\D/g,'').slice(0,9);S.amt=+d||0;this.value=d?n2(+d):'';xb()};
  all('.chip').forEach(function(c){c.onclick=function(){S.cc=c.getAttribute('data-c');all('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});xb()}});
  function dots(){[].forEach.call($('dots').children,function(d,i){d.classList.toggle('f',i<S.pin.length)})}
  function key(k){if(k==='del')S.pin=S.pin.slice(0,-1);else if(S.pin.length<4)S.pin+=k;$('pinMsg').textContent='';dots()}
  $('xbSend').onclick=function(){var r=R[S.cc];$('pinSum').textContent='₦'+n2(S.amt)+' → '+r.s+n2(S.amt*r.r,r.d)+' · '+S.cc;S.pin='';dots();$('pinMsg').textContent='';go('pin')};
  all('[data-k]').forEach(function(b){b.onclick=function(){key(b.getAttribute('data-k'))}});
  document.addEventListener('keydown',function(e){if(app.getAttribute('data-screen')!=='pin')return;if(/^\d$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('del')});
  $('pinSend').onclick=function(){if(S.pin.length<4){$('pinMsg').textContent='Please enter your OPay PIN first.';return}
    var r=R[S.cc];S.bal-=S.amt;$('doneTxt').textContent='₦'+n2(S.amt)+' sent. They receive '+r.s+n2(S.amt*r.r,r.d)+' in '+S.cc+'.';$('ref').textContent='Ref NTKT-'+Math.random().toString(36).slice(2,9).toUpperCase();go('done')};
  $('doneBtn').onclick=function(){S.amt=0;S.cc=null;$('xbAmt').value='';all('.chip').forEach(function(x){x.setAttribute('aria-pressed','false')});xb();go('home')};
  // Restart demo: back to the login screen with a fresh balance
  var reset=$('protoReset');
  if(reset)reset.onclick=function(){S.bal=250000;S.hide=true;S.amt=0;S.cc=null;S.pin='';$('xbAmt').value='';
    all('.chip').forEach(function(x){x.setAttribute('aria-pressed','false')});$('lgPhone').value='0801 234 5678';$('lgPass').value='test1234';
    ['lgMsg','xbMsg','pinMsg'].forEach(function(m){$(m).textContent=''});dots();xb();bal();go('login');$('lgBtn').classList.add('pulse')};
})();
