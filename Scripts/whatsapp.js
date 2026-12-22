// Shows the WhatsApp button once a number is set in its data-wa attribute
(function(){
  var b=document.getElementById('waBtn');if(!b)return;
  var n=(b.getAttribute('data-wa')||'').replace(/\D/g,'');if(!n)return;
  b.href='https://wa.me/'+n+'?text='+encodeURIComponent('Hello NTKT 1Africa, I would like to talk about cross-border payments.');
  b.hidden=false;
})();
