// Team: the N-T-K-T letter tiles highlight members from that country;
// "About" opens each member's bio over their photo.
(function(){
  var sec=document.getElementById('team');if(!sec)return;
  var tiles=[].slice.call(sec.querySelectorAll('.ltr'));
  var people=[].slice.call(sec.querySelectorAll('.tlead,.mcard'));
  var pinned=null;
  function show(c){
    sec.classList.toggle('hl',!!c);
    people.forEach(function(p){p.classList.toggle('match',!!c&&p.getAttribute('data-c')===c)});
    tiles.forEach(function(t){t.classList.toggle('on',!!c&&t.getAttribute('data-c')===c)});
  }
  tiles.forEach(function(t){
    var c=t.getAttribute('data-c');
    t.addEventListener('mouseenter',function(){show(c)});
    t.addEventListener('mouseleave',function(){show(pinned)});
    t.addEventListener('focus',function(){show(c)});
    t.addEventListener('blur',function(){show(pinned)});
    t.addEventListener('click',function(){
      pinned=pinned===c?null:c;
      tiles.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-c')===pinned)});
      show(pinned);
      // on phones, swipe the row to the first matching member
      var v=sec.querySelector('.team-car .cview'),card=pinned&&sec.querySelector('.mcard[data-c="'+pinned+'"]');
      if(card&&v.scrollWidth>v.clientWidth+1)v.scrollTo({left:card.offsetLeft-v.firstElementChild.offsetLeft,behavior:'smooth'});
    });
  });

  function setOpen(card,open){
    var b=card.querySelector('.more'),m=card.querySelector('.mmore');
    card.classList.toggle('open',open);b.setAttribute('aria-expanded',open);m.setAttribute('aria-hidden',!open);
    if(open)setTimeout(function(){m.querySelector('.mclose').focus({preventScroll:true})},30);
    else if(m.contains(document.activeElement))b.focus({preventScroll:true});
  }
  [].forEach.call(sec.querySelectorAll('.mcard'),function(card){
    card.querySelector('.more').addEventListener('click',function(){setOpen(card,!card.classList.contains('open'))});
    card.querySelector('.mclose').addEventListener('click',function(){setOpen(card,false)});
    card.addEventListener('keydown',function(e){if(e.key==='Escape'&&card.classList.contains('open')){e.stopPropagation();setOpen(card,false)}});
  });
})();
