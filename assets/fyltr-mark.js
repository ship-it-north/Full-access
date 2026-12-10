/* Fyltr mark interactions. No dependencies. */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.fm').forEach(function(link){
    var st = link.querySelector('.fm-stage'); if (!st || reduce) return;
    // Entrance on first open
    st.classList.add('intro');
    var t0 = performance.now();
    (function sweep(now){ var p = Math.min(1,(now-t0)/1500); st.style.setProperty('--mx', (-20 + 140*p) + '%'); if (p < 1) requestAnimationFrame(sweep); })(t0);
    setTimeout(function(){ st.classList.remove('intro'); st.style.setProperty('--mx','50%'); }, 1600);
    // Hover tilt: follows the pointer across the whole link
    link.addEventListener('pointermove', function(e){
      if (e.pointerType === 'touch' || st.classList.contains('intro')) return;
      var r = st.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width/2)) / Math.max(r.width, 60);
      var y = (e.clientY - (r.top + r.height/2)) / Math.max(r.height, 60);
      x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y));
      st.classList.add('live');
      st.style.setProperty('--ry', (x*38).toFixed(1) + 'deg');
      st.style.setProperty('--rx', (-y*32).toFixed(1) + 'deg');
      st.style.setProperty('--mx', (50 + x*45) + '%');
      st.style.setProperty('--my', (40 + y*45) + '%');
    });
    link.addEventListener('pointerleave', function(){
      st.classList.remove('live');
      st.style.setProperty('--rx','0deg'); st.style.setProperty('--ry','0deg');
    });
    // Hover start or tap: one full spin
    function spin(){ if (st.classList.contains('intro') || st.classList.contains('spin')) return;
      st.classList.remove('live'); st.classList.add('spin');
      setTimeout(function(){ st.classList.remove('spin'); }, 950); }
    link.addEventListener('pointerenter', function(e){ if (e.pointerType !== 'touch') spin(); });
    link.addEventListener('touchstart', spin, {passive:true});
  });
})();
