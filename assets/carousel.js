/* Coverflow of the theatres: loop, swipe and mouse drag, arrows, keys, counter. Moves only transform and opacity.
   Without this script the same markup is a plain swipeable row (assets/style.css). */
(function () {
  var box = document.querySelector('.cf');
  if (!box) return;
  var stage = box.querySelector('.cf-stage');
  var slides = Array.prototype.slice.call(box.querySelectorAll('.cf-slide'));
  var count = box.querySelector('[data-cf-count]');
  var total = slides.length;
  var index = 0;
  var drag = null;
  var dragged = false;

  function mod(i) { return ((i % total) + total) % total; }
  /* the shortest way from the centre to slide i, in (-total/2, total/2] */
  function offset(i, position) {
    var d = mod(i - position);
    return d > total / 2 ? d - total : d;
  }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function step() { return slides[0].offsetWidth * 0.54; }

  function render(position) {
    var gap = step();
    slides.forEach(function (slide, i) {
      var d = offset(i, position);
      var far = Math.abs(d);
      var side = d < 0 ? -1 : 1;
      var x = side * (Math.min(far, 1) * gap + Math.max(far - 1, 0) * gap * 0.55);
      var scale = far <= 1 ? 1 - far * 0.18 : Math.max(0.62, 0.82 - (far - 1) * 0.12);
      /* a slide that jumps from one end of the loop to the other must not fly across the stage */
      var jumps = slide.teatrooAt !== undefined && Math.abs(slide.teatrooAt - d) > total / 2;
      if (jumps) slide.classList.add('no-anim');
      slide.style.transform = 'translate3d(calc(-50% + ' + x.toFixed(1) + 'px), 0, 0) scale(' + scale.toFixed(3) + ')';
      slide.style.opacity = String(far <= 2 ? 1 : Math.max(0, 3 - far));
      slide.style.zIndex = String(100 - Math.round(far * 10));
      slide.style.visibility = far >= 3 ? 'hidden' : 'visible';
      slide.style.setProperty('--shade', Math.min(0.66, far * 0.45).toFixed(3));
      slide.classList.toggle('is-active', far < 0.5);
      slide.setAttribute('aria-hidden', far < 0.5 ? 'false' : 'true');
      if (jumps) { void slide.offsetWidth; slide.classList.remove('no-anim'); }
      slide.teatrooAt = d;
    });
  }

  function go(to) {
    index = mod(to);
    render(index);
    count.textContent = two(index + 1) + ' / ' + two(total);
  }

  slides.forEach(function (slide, i) {
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-label', (i + 1) + ' / ' + total);
    slide.addEventListener('click', function () { if (!dragged && i !== index) go(i); });
  });
  box.querySelector('[data-cf-prev]').addEventListener('click', function () { go(index - 1); });
  box.querySelector('[data-cf-next]').addEventListener('click', function () { go(index + 1); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(index - 1);
    else if (e.key === 'ArrowRight') go(index + 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(total - 1);
    else return;
    e.preventDefault();
  });

  stage.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, moved: 0, time: e.timeStamp };
    dragged = false;
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag.moved = e.clientX - drag.x;
    if (!dragged && Math.abs(drag.moved) > 8) {
      dragged = true;
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    }
    if (dragged) render(index - drag.moved / step());
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var moved = drag.moved, quick = e.timeStamp - drag.time < 300;
    drag = null;
    stage.classList.remove('is-dragging');
    if (!dragged) return;
    var steps = Math.round(-moved / step());
    if (steps === 0 && (Math.abs(moved) > 60 || (quick && Math.abs(moved) > 30))) steps = moved < 0 ? 1 : -1;
    if (e.type === 'pointercancel') steps = 0;
    go(index + steps);
  }
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);
  window.addEventListener('resize', function () { render(index); });

  box.classList.add('is-ready');
  stage.scrollLeft = 0;
  go(0);
})();
