// Fades sections in as they scroll into view (skipped when reduced motion is on)
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var els=[].slice.call(document.querySelectorAll('main section:not(.hero) h2, .problem, .chart, .feats li, .how li, .proto-grid>div, .ntkt, .tlead, .team-car, .faq, .cta-box'));
  document.documentElement.classList.add('js-reveal');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){el.classList.add('reveal');io.observe(el)});
})();
