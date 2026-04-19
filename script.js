const tooltip = document.getElementById('tooltip');
const hoverTargets = document.querySelectorAll('[data-tip]');

function showTooltip(event) {
  const detail = event.currentTarget.getAttribute('data-tip');
  tooltip.innerHTML = '<strong>Food Web Detail</strong>' + detail;
  tooltip.classList.add('show');
  moveTooltip(event);
}

function moveTooltip(event) {
  const offset = 18;
  let x = event.pageX + offset;
  let y = event.pageY + offset;

  const maxX = window.scrollX + window.innerWidth - tooltip.offsetWidth - 20;
  const maxY = window.scrollY + window.innerHeight - tooltip.offsetHeight - 20;

  if (x > maxX) x = event.pageX - tooltip.offsetWidth - 24;
  if (y > maxY) y = event.pageY - tooltip.offsetHeight - 24;

  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

function hideTooltip() {
  tooltip.classList.remove('show');
}

hoverTargets.forEach(target => {
  target.addEventListener('mouseenter', showTooltip);
  target.addEventListener('mousemove', moveTooltip);
  target.addEventListener('mouseleave', hideTooltip);
});
