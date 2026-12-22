// Click-to-play YouTube videos (loads the player only when pressed)
(function(){
  var boxes=[].slice.call(document.querySelectorAll('.video'));
  // Posters (data-poster="images/...") load only when a video is near the viewport
  function showPoster(box){var p=box.getAttribute('data-poster');if(!p)return;
    var small=p.replace(/\.jpg$/,'-640.jpg'); // 640px copy for normal screens, full size for sharp ones
    box.style.backgroundImage='url("'+small+'")';
    box.style.backgroundImage='image-set(url("'+small+'") 1x, url("'+p+'") 2x)'}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){showPoster(e.target);io.unobserve(e.target)}})},{rootMargin:'300px'});
    boxes.forEach(function(b){io.observe(b)});
  }else boxes.forEach(showPoster);
  boxes.forEach(function(box){
    box.querySelector('.play').addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+box.getAttribute('data-id')+'?autoplay=1&rel=0';
      f.title=box.getAttribute('data-title');
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen=true;
      box.innerHTML='';box.appendChild(f);
    });
  });
})();
