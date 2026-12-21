// Carousels (journey and team)
(function(){
  [].slice.call(document.querySelectorAll('.carousel')).forEach(function(c){
    var v=c.querySelector('.cview'),prev=c.querySelector('[data-dir="-1"]'),next=c.querySelector('[data-dir="1"]');
    function state(){prev.disabled=v.scrollLeft<4;next.disabled=v.scrollLeft+v.clientWidth>=v.scrollWidth-4}
    function step(){return v.firstElementChild.getBoundingClientRect().width+(parseFloat(getComputedStyle(v).columnGap)||20)}
    [prev,next].forEach(function(b){b.addEventListener('click',function(){v.scrollBy({left:(+b.getAttribute('data-dir'))*step(),behavior:'smooth'})})});
    v.addEventListener('scroll',state,{passive:true});window.addEventListener('resize',state);state();
  });
})();
