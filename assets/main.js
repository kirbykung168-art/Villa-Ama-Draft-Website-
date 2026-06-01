/* ============================================================
   VILLA AMA — interactions
   Calm, sparse motion. Reveal on scroll, draw the emblem,
   a quiet lightbox, and a brand-voiced enquiry handler.
   ============================================================ */
(() => {
  'use strict';

  /* ---- Trigger emblem draw + first reveal once fonts/layout settle ---- */
  window.addEventListener('load', () => {
    document.body.classList.add('is-ready');
    // reveal anything already in view (e.g. the hero)
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
    });
  });

  /* ---- Hero slideshow: gentle cross-fade between villa images ----
     The first slide is eager; the rest carry data-src and are decoded
     just before they first appear, so the hero loads fast but still rotates. */
  const heroMedia = document.getElementById('heroMedia');
  if (heroMedia) {
    const slides = [...heroMedia.querySelectorAll('img')];
    if (slides.length > 1) {
      const HOLD = 6000; // ms each slide rests before the fade
      let cur = 0;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const ensureLoaded = (img) => {
        if (!img.src && img.dataset.src) img.src = img.dataset.src;
      };
      ensureLoaded(slides[1]); // pre-warm the next slide

      if (!reduce) {
        setInterval(() => {
          const next = (cur + 1) % slides.length;
          ensureLoaded(slides[next]);
          slides[cur].classList.remove('is-active');
          slides[next].classList.add('is-active');
          cur = next;
          ensureLoaded(slides[(next + 1) % slides.length]); // warm the one after
        }, HOLD);
      }
    }
  }

  /* ---- Nav: solid background after the hero ---- */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.7);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu drawer ---- */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---- Scroll reveal ---- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* ---- Lightbox (any image marked .zoom, across all sections) ---- */
  const items = [...document.querySelectorAll('.zoom')];
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  let idx = 0;

  const show = (i) => {
    idx = (i + items.length) % items.length;
    lbImg.src = items[idx].src;
    lbImg.alt = items[idx].alt;
  };
  const open = (i) => {
    show(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  items.forEach((img, i) => img.addEventListener('click', () => open(i)));
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => show(idx - 1));
  document.getElementById('lbNext').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  /* ---- Pending links (chat + OTA listings) ----
     LINE / Messenger handles and OTA URLs will be supplied later. Until a real
     href is set, clicking shows a brief, on-brand note instead of jumping to top.
     To go live, just replace href="#" with the real URL and drop the data-pending
     / data-ota attribute (the toast then no longer fires). */
  let toastTimer = null;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
  }

  document.querySelectorAll('[data-pending], [data-ota]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const href = el.getAttribute('href');
      if (href && href !== '#') return; // real link present → let it through
      e.preventDefault();
      if (el.hasAttribute('data-ota')) {
        toast('Listings coming soon — book direct for the best rate.');
        document.getElementById('book').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        const which = el.id === 'chatLine' ? 'LINE' : 'Messenger';
        toast(`${which} chat will be available shortly. Meanwhile, do enquire below.`);
      }
    });
  });

  /* ---- Enquiry form → delivered to the villa inbox via FormSubmit ----
     Static-site friendly: no backend. The form is POSTed (AJAX) to FormSubmit,
     which forwards each enquiry as an email to VILLA_EMAIL. The guest stays on
     the page and sees a calm confirmation.

     SETUP — two one-time steps:
       1. Set VILLA_EMAIL below to the real receiving address.
       2. The FIRST enquiry sent to a new address triggers a FormSubmit
          activation email — open it once and click "Activate" to start
          receiving. (Nothing else to configure; no account needed.)
  */
  const VILLA_EMAIL = 'stay@villaama.com'; // ← replace with the villa's real inbox

  const form = document.getElementById('enquiryForm');
  const note = document.getElementById('formNote');
  const submitBtn = form && form.querySelector('button[type="submit"]');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());

      // honeypot — bots fill hidden fields; humans don't
      if (d._honey) return;

      // light, friendly validation
      if (!d.name || !d.name.trim()) return fail('Please tell us your name.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) return fail('Please enter a valid email.');
      if (d.arrive && d.depart && d.depart < d.arrive) return fail('Departure is before arrival.');

      setSending(true);

      const payload = {
        _subject: `New enquiry — Villa Ama${d.arrive ? ` · ${d.arrive}` : ''}`,
        _template: 'table',   // tidy, readable email layout
        _captcha: 'false',    // required for the AJAX endpoint
        Name: d.name.trim(),
        Email: d.email.trim(),  // FormSubmit uses this as the reply-to address
        Arrival: d.arrive || '—',
        Departure: d.depart || '—',
        Guests: d.guests,
        Occasion: d.occasion || 'A quiet escape',
        Message: d.message ? d.message.trim() : '—',
      };

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(VILLA_EMAIL)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && String(data.success) === 'true') {
          succeed(d.name.trim());
        } else {
          // e.g. address not yet activated, or service error
          setSending(false);
          fail('We could not send that just now. Please email stay@villaama.com directly.');
        }
      } catch {
        setSending(false);
        fail('No connection — please try again, or email stay@villaama.com.');
      }
    });
  }

  function setSending(on) {
    if (!submitBtn) return;
    submitBtn.disabled = on;
    submitBtn.style.opacity = on ? '0.6' : '';
    submitBtn.style.pointerEvents = on ? 'none' : '';
    submitBtn.textContent = on ? 'Sending…' : 'Send enquiry';
    if (on) { note.textContent = ''; }
  }

  function succeed(name) {
    // replace the form with a quiet, gracious confirmation (brand voice).
    // Built with DOM + textContent so any guest input is inert (no innerHTML).
    const wrap = document.createElement('div');
    wrap.className = 'form__thanks';

    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = 'Received';

    const line = document.createElement('p');
    line.className = 'form__thanks-line';
    line.textContent = name ? `Thank you, ${name}.` : 'Thank you.';

    const body = document.createElement('p');
    body.textContent = 'Your enquiry is with us. We reply within a day.';

    wrap.append(eyebrow, line, body);
    form.replaceChildren(wrap);
  }

  function fail(msg) {
    note.textContent = msg;
    note.style.color = '#d9a98a';
  }
})();
