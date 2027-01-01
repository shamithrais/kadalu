/* Kadalu. The catch tool works without this script (CSS picks the plate and the pair).
   This script adds the live message, the phone scroll, the table-note copy and the demo form reply. */
(function () {
  'use strict';

  var tool = document.getElementById('catch-tool');
  var result = document.getElementById('catch-result');
  var live = document.getElementById('catch-live');
  var noteBtn = document.getElementById('note-btn');
  var noteInput = document.getElementById('note-input');
  var noteLine = document.getElementById('note-line');
  var noteText = document.getElementById('note-text');
  var form = document.getElementById('reserve-form');
  var status = document.getElementById('form-status');
  var visit = document.getElementById('visit');

  var phone = window.matchMedia('(max-width: 720px)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function scrollToEl(el, block) {
    if (!el) return;
    el.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: block || 'start' });
  }

  function current() {
    var fish = tool.querySelector('input[name="fish"]:checked');
    var prep = tool.querySelector('input[name="prep"]:checked');
    if (!fish || !prep) return null;
    return {
      name: fish.getAttribute('data-name') + ', ' + prep.getAttribute('data-suffix'),
      price: fish.getAttribute('data-price')
    };
  }

  function describe(choice) {
    return choice.name + ', \u20B9' + choice.price;
  }

  if (tool) {
    // Keep screen readers on the one plate that is showing.
    var plates = tool.querySelectorAll('.plates img');
    function markPlates() {
      var prep = tool.querySelector('input[name="prep"]:checked');
      if (!prep) return;
      var active = prep.value;
      for (var i = 0; i < plates.length; i++) {
        var on = plates[i].getAttribute('data-plate') === active;
        if (on) plates[i].removeAttribute('aria-hidden');
        else plates[i].setAttribute('aria-hidden', 'true');
      }
    }
    markPlates();

    tool.addEventListener('change', function () {
      markPlates();
      var choice = current();
      if (!choice) return;
      if (live) live.textContent = describe(choice);
      // Phone: bring the result into view after a choice.
      if (phone.matches) scrollToEl(result, 'nearest');
    });
  }

  if (noteBtn && tool) {
    noteBtn.hidden = false;
    noteBtn.addEventListener('click', function () {
      var choice = current();
      if (!choice) return;
      var text = describe(choice);
      if (noteInput) noteInput.value = text;
      if (noteText) noteText.textContent = text;
      if (noteLine) noteLine.hidden = false;
      if (status) status.textContent = '';
      // Show the copied note in the reservation form.
      scrollToEl(visit, 'start');
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.textContent = 'This is a demo website. Nothing was sent and no table is held.';
      }
    });
  }

  // Hero: the photo and the words tilt a little with the mouse. Transform only.
  var hero = document.querySelector('.hero-frame');
  var heroImg = document.querySelector('.hero-img');
  var heroText = document.querySelector('.hero-inner');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  if (hero && heroImg && heroText) {
    var heroFrame = 0;
    var tiltX = 0;
    var tiltY = 0;

    var placeHero = function () {
      heroFrame = 0;
      if (calm.matches || !fine.matches) {
        heroImg.style.translate = '';
        heroText.style.translate = '';
        return;
      }
      heroImg.style.translate = tiltX.toFixed(1) + 'px ' + tiltY.toFixed(1) + 'px';
      heroText.style.translate = (-tiltX * 0.45).toFixed(1) + 'px ' + (-tiltY * 0.45).toFixed(1) + 'px';
    };

    var queueHero = function () {
      if (!heroFrame) heroFrame = requestAnimationFrame(placeHero);
    };

    hero.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse' || calm.matches || !fine.matches) return;
      var box = hero.getBoundingClientRect();
      var nx = (event.clientX - box.left) / box.width - 0.5;
      var ny = (event.clientY - box.top) / box.height - 0.5;
      tiltX = -nx * 26;
      tiltY = -ny * 12;
      queueHero();
    });

    hero.addEventListener('pointerleave', function () {
      tiltX = 0;
      tiltY = 0;
      queueHero();
    });
  }
})();
