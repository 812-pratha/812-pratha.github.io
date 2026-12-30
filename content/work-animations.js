/* ── Work-entry visuals ─────────────────────────────────────────────────
   Embeds looping MP4/WebM videos for the three animated project entries.
   Falls back to poster PNG for prefers-reduced-motion.
   Pauses when off-screen via IntersectionObserver.

   GAN loop        → #entry-medimg  .work-visual
   Text-to-Sketch  → #entry-smlra   .work-visual
   SourceCheck     → #entry-sourcecheck .work-visual
   Futurekind      → #entry-futurekind  .work-visual  (static branded SVG)
   ──────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const BASE = 'content/loops/';

  /* Inject a looping video (or poster image for reduced-motion) into el */
  function setupLoop(el, name, label) {
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const poster  = BASE + name + '_poster.png';

    el.innerHTML = '';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', label);

    if (reduced) {
      const img = document.createElement('img');
      img.src   = poster;
      img.alt   = label;
      img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;';
      el.appendChild(img);
      return;
    }

    const vid = document.createElement('video');
    vid.muted      = true;
    vid.loop       = true;
    vid.playsInline = true;
    vid.preload    = 'metadata';
    vid.poster     = poster;
    vid.setAttribute('aria-label', label);
    vid.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;';

    const webm = document.createElement('source');
    webm.src  = BASE + name + '.webm';
    webm.type = 'video/webm';

    const mp4 = document.createElement('source');
    mp4.src  = BASE + name + '.mp4';
    mp4.type = 'video/mp4';

    vid.appendChild(webm);
    vid.appendChild(mp4);
    el.appendChild(vid);

    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    }, { threshold: 0.35 });
    io.observe(el);
  }

  /* ── Futurekind branded placeholder ─────────────────────────────── */

  function setupFuturekind() {
    const visual = document.querySelector('#entry-futurekind .work-visual');
    if (!visual) return;

    visual.innerHTML = `
      <a href="https://www.electricsheep.is/futurekind" target="_blank" rel="noopener noreferrer"
         title="Visit Electric Sheep Futurekind Fellowship"
         style="position:absolute;inset:0;display:block;text-decoration:none;cursor:pointer;"
         aria-label="Electric Sheep Futurekind Fellowship — visit website">
        <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid meet"
             style="width:100%;height:100%;display:block;">
          <rect width="640" height="480" fill="#0D0820"/>
          <text x="320" y="162" font-family="'Arial Black','Arial',sans-serif"
                font-size="10" font-weight="900" letter-spacing="4" fill="#ffffff" opacity=".3"
                text-anchor="middle">ELECTRIC SHEEP</text>
          <text x="320" y="216" font-family="'Arial Black','Arial',sans-serif"
                font-size="40" font-weight="900" letter-spacing="2" fill="#ffffff"
                text-anchor="middle">FUTUREKIND</text>
          <rect x="130" y="234" width="380" height="56" fill="#FF00CC"/>
          <text x="320" y="273" font-family="'Arial Black','Arial',sans-serif"
                font-size="34" font-weight="900" fill="#000000"
                text-anchor="middle">AI FOR ANIMAL</text>
          <rect x="130" y="296" width="380" height="56" fill="#FF00CC"/>
          <text x="320" y="335" font-family="'Arial Black','Arial',sans-serif"
                font-size="34" font-weight="900" fill="#000000"
                text-anchor="middle">PROTECTION</text>
          <text x="320" y="390" font-family="'Arial Black','Arial',sans-serif"
                font-size="11" letter-spacing="3" fill="#ffffff" opacity=".25"
                text-anchor="middle">electricsheep.is ↗</text>
          <text x="320" y="430" font-family="'Caveat','Caveat Brush',cursive"
                font-size="26" fill="#FF00CC" opacity=".7"
                text-anchor="middle">coming soon</text>
        </svg>
      </a>`;
  }

  /* ── Init ────────────────────────────────────────────────────────── */

  document.addEventListener('DOMContentLoaded', () => {
    setupFuturekind();

    setupLoop(
      document.querySelector('#entry-medimg .work-visual'),
      'gan',
      'Animated explainer of how a GAN learns to generate images'
    );
    setupLoop(
      document.querySelector('#entry-smlra .work-visual'),
      'text_to_sketch',
      'Animated loop turning a text description into a face sketch'
    );
    setupLoop(
      document.querySelector('#entry-sourcecheck .work-visual'),
      'sourcecheck',
      'Animated loop showing a claim checked against its source'
    );
  });

})();
