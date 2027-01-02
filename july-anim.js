// Hiệu ứng dùng chung cho mọi trang July
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ease = 'cubic-bezier(.2,.8,.2,1)';
  const css = document.createElement('style');
  // :where để không ghi đè giao diện sẵn có
  css.textContent = `:where(button,.btn){transition:translate .25s,filter .25s}
@media(hover:hover){:where(button,.btn):hover{translate:0 -2px;filter:brightness(1.12)}}
.ja-veil{position:fixed;inset:0;z-index:99999;background:#000;pointer-events:none;opacity:0}
.ja-dot{position:fixed;z-index:99998;width:20px;height:20px;margin:-10px;border-radius:50%;border:2px solid #9ecbff;pointer-events:none}`;
  document.head.append(css);
  const veil = document.createElement('div');
  veil.className = 'ja-veil';
  document.body.append(veil);
  const fade = (from, to, ms) => veil.animate([{ opacity: from }, { opacity: to }], { duration: ms, easing: ease, fill: 'forwards' });
  fade(1, 0, 500);
  addEventListener('pageshow', e => e.persisted && fade(1, 0, 300));

  // Nội dung trượt lên khi cuộn tới (không đụng thanh nav)
  const io = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, i) => {
    io.unobserve(e.target);
    e.target.animate([{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: Math.min(i, 6) * 80, easing: ease, fill: 'backwards' });
  }), { threshold: .08 });
  document.querySelectorAll('h1,h2,section,article,details,table,.card,.panel').forEach(x => x.closest('nav') || io.observe(x));

  // Nhấn nút: nảy nhẹ và lan vòng tròn
  addEventListener('pointerdown', e => {
    const b = e.target.closest('button,a,.btn,[role=button]');
    if (!b) return;
    b.animate([{ scale: 1 }, { scale: .94 }, { scale: 1 }], { duration: 260, easing: ease });
    const d = document.createElement('i');
    d.className = 'ja-dot';
    d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px';
    document.body.append(d);
    d.animate([{ scale: .3, opacity: .9 }, { scale: 3, opacity: 0 }], { duration: 500, easing: ease }).onfinish = () => d.remove();
  });

  // Chuyển trang mờ dần
  addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.host !== location.host || !u.pathname.endsWith('.html') || u.pathname === location.pathname) return;
    e.preventDefault();
    fade(0, 1, 220).onfinish = () => location.href = u.href;
  });
})();
