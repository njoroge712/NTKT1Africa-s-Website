// Journey carousel: snap scrolling, mouse drag, keyboard, dots and an elastic edge
(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1); // iOS already bounces natively

  [].slice.call(document.querySelectorAll('.carousel')).forEach(function(c){
    var v=c.querySelector('.cview'),ctrl=c.querySelector('.cctrl');
    var prev=c.querySelector('[data-dir="-1"]'),next=c.querySelector('[data-dir="1"]');
    var slides=[].slice.call(v.children);

    // Dots and a "1–2 of 6" counter, built from the slides
    var nav=document.createElement('div');nav.className='cnav';
    var dots=document.createElement('div');dots.className='cdots';
    var count=document.createElement('span');count.className='ccount';count.setAttribute('aria-live','polite');
    slides.forEach(function(s,i){
      var d=document.createElement('button');d.type='button';d.className='cdot';
      var h=s.querySelector('h3');d.setAttribute('aria-label','Go to '+(h?h.textContent:'slide '+(i+1)));
      d.addEventListener('click',function(){go(i)});dots.appendChild(d);
    });
    nav.appendChild(dots);nav.appendChild(count);ctrl.insertBefore(nav,ctrl.firstChild);

    function maxScroll(){return v.scrollWidth-v.clientWidth}
    function offset(i){return slides[i].offsetLeft-slides[0].offsetLeft}
    function nearest(x){var b=0,bd=1e9;slides.forEach(function(s,i){var d=Math.abs(Math.min(offset(i),maxScroll())-x);if(d<bd){bd=d;b=i}});return b}
    function visible(){var r=v.getBoundingClientRect(),out=[];slides.forEach(function(s,i){var q=s.getBoundingClientRect();if(q.left>=r.left-8&&q.right<=r.right+8)out.push(i)});if(!out.length)out.push(nearest(v.scrollLeft));return out}

    // --- elastic edge -------------------------------------------------------
    var pull=0;
    function rubber(d){if(reduce||maxScroll()<=1)return 0; // nothing to scroll: no stretch
      var m=140;return (d<0?-1:1)*m*(1-1/(Math.abs(d)*.5/m+1))}
    function setPull(px,spring){pull=px;v.classList.toggle('springing',!!spring);v.style.setProperty('--pull',px.toFixed(1)+'px')}
    function release(){if(pull)setPull(0,true)}
    function bump(dir){ // short overshoot when you hit an end
      if(reduce||maxScroll()<=1)return;v.classList.remove('bump-start','bump-end');void v.offsetWidth;v.classList.add(dir>0?'bump-end':'bump-start');
    }
    v.addEventListener('animationend',function(){v.classList.remove('bump-start','bump-end')});

    // --- navigation ---------------------------------------------------------
    function go(i){
      if(i<0||i>=slides.length)return;
      var x=Math.min(offset(i),maxScroll());
      if(Math.abs(x-v.scrollLeft)<2){var dir=i===0?-1:1;if(v.scrollLeft<=1&&dir<0||v.scrollLeft>=maxScroll()-1&&dir>0)bump(dir);return}
      v.scrollTo({left:x,behavior:reduce?'auto':'smooth'});
    }
    function stepBy(dir){
      var vis=visible(),atStart=v.scrollLeft<=1,atEnd=v.scrollLeft>=maxScroll()-1;
      if(dir>0&&atEnd||dir<0&&atStart){bump(dir);return}
      go(dir>0?Math.min(vis[0]+1,slides.length-1):Math.max(vis[0]-1,0));
    }
    [prev,next].forEach(function(b){b.addEventListener('click',function(){stepBy(+b.getAttribute('data-dir'))})});
    v.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){e.preventDefault();stepBy(1)}
      else if(e.key==='ArrowLeft'){e.preventDefault();stepBy(-1)}
      else if(e.key==='Home'){e.preventDefault();go(0)}
      else if(e.key==='End'){e.preventDefault();go(slides.length-1)}
    });

    // --- state: buttons, dots, counter, edge fades ------------------------------
    var raf=0;
    function state(){
      raf=0;var atStart=v.scrollLeft<=1,atEnd=v.scrollLeft>=maxScroll()-1,vis=visible();
      prev.setAttribute('aria-disabled',atStart);next.setAttribute('aria-disabled',atEnd);
      c.classList.toggle('at-start',atStart);c.classList.toggle('at-end',atEnd);
      [].forEach.call(dots.children,function(d,i){var on=vis.indexOf(i)>-1;d.classList.toggle('on',on);d.setAttribute('aria-current',on&&i===vis[0]?'true':'false')});
      count.textContent=(vis.length>1?(vis[0]+1)+'–'+(vis[vis.length-1]+1):(vis[0]+1))+(document.documentElement.lang==='fr'?' sur ':' of ')+slides.length;
    }
    function queue(){if(!raf)raf=requestAnimationFrame(state)}
    document.addEventListener('ntkt:lang',function(e){ // relabel dots and counter
      [].forEach.call(dots.children,function(d,i){var h=slides[i].querySelector('h3');d.setAttribute('aria-label',(e.detail==='fr'?'Aller à ':'Go to ')+(h?h.textContent:i+1))});state()});
    v.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);state();

    // --- trackpad / shift+wheel: stretch past the ends --------------------------
    var acc=0,wt;
    v.addEventListener('wheel',function(e){
      var dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(e.shiftKey?e.deltaY:0);if(!dx)return;
      var atStart=v.scrollLeft<=1,atEnd=v.scrollLeft>=maxScroll()-1;
      if(dx<0&&atStart||dx>0&&atEnd){
        e.preventDefault();acc-=dx;setPull(rubber(acc),false);
        clearTimeout(wt);wt=setTimeout(function(){acc=0;release()},120);
      }
    },{passive:false});

    // --- mouse drag with fling --------------------------------------------------
    var drag=null,justDragged=false;
    v.addEventListener('pointerdown',function(e){
      if(e.pointerType!=='mouse'||e.button!==0)return;
      drag={x:e.clientX,left:v.scrollLeft,moved:false,lx:e.clientX,lt:performance.now(),vel:0};
    });
    window.addEventListener('pointermove',function(e){
      if(!drag)return;var dx=e.clientX-drag.x;
      if(!drag.moved){if(Math.abs(dx)<6)return;drag.moved=true;v.classList.add('dragging')}
      var now=performance.now(),dt=now-drag.lt;if(dt>0){drag.vel=(e.clientX-drag.lx)/dt;drag.lx=e.clientX;drag.lt=now}
      var target=drag.left-dx,m=maxScroll();
      if(target<0){v.scrollLeft=0;setPull(rubber(-target),false)}
      else if(target>m){v.scrollLeft=m;setPull(rubber(m-target),false)}
      else{v.scrollLeft=target;if(pull)setPull(0,false)}
    });
    window.addEventListener('pointerup',function(){
      if(!drag)return;var d=drag;drag=null;if(!d.moved)return;
      v.classList.remove('dragging');justDragged=true;setTimeout(function(){justDragged=false},0);
      if(pull){release();return}
      go(nearest(v.scrollLeft-d.vel*220)); // a quick flick carries on to the next video
    });
    v.addEventListener('click',function(e){if(justDragged){e.preventDefault();e.stopPropagation()}},true);
    v.addEventListener('dragstart',function(e){e.preventDefault()});

    // --- touch (Android and others): stretch past the ends -------------------
    if(!iOS){
      var t0=null;
      v.addEventListener('touchstart',function(e){var t=e.touches[0];t0={x:t.clientX,y:t.clientY,lock:null,edge:null}},{passive:true});
      v.addEventListener('touchmove',function(e){
        if(!t0)return;var t=e.touches[0],dx=t.clientX-t0.x,dy=t.clientY-t0.y;
        if(!t0.lock&&(Math.abs(dx)>6||Math.abs(dy)>6))t0.lock=Math.abs(dx)>Math.abs(dy)?'x':'y';
        if(t0.lock!=='x')return;
        var atStart=v.scrollLeft<=1,atEnd=v.scrollLeft>=maxScroll()-1;
        if(atStart||atEnd){
          if(t0.edge===null)t0.edge=t.clientX;var d=t.clientX-t0.edge;
          setPull(atStart&&d>0||atEnd&&d<0?rubber(d):0,false);
        }else t0.edge=null;
      },{passive:true});
      v.addEventListener('touchend',function(){t0=null;release()},{passive:true});
      v.addEventListener('touchcancel',function(){t0=null;release()},{passive:true});
    }
  });
})();
