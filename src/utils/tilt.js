// Lightweight GPU-friendly 3D tilt handler for cards
export function handleCardTiltMove(e) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * -6;
  const rotateY = ((x - centerX) / centerX) * 6;

  el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
  el.style.setProperty('--mouse-x', `${((x / rect.width) * 100).toFixed(1)}%`);
  el.style.setProperty('--mouse-y', `${((y / rect.height) * 100).toFixed(1)}%`);
}

export function handleCardTiltLeave(e) {
  const el = e.currentTarget;
  el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
}
