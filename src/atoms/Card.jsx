const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', e.clientX - r.left + 'px');
  e.currentTarget.style.setProperty('--y', e.clientY - r.top + 'px');
};
const card =
  'spot rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 transition duration-300 hover:border-[var(--accent)]';
export { spot, card };
