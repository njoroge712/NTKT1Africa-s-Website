// Click-to-play YouTube videos (loads the player only when pressed)
(function(){
  [].slice.call(document.querySelectorAll('.video')).forEach(function(box){
    var poster=box.getAttribute('data-poster'); // optional snapshot: data-poster="url or data: URI"
    if(poster)box.style.backgroundImage='url("'+poster+'")';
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
