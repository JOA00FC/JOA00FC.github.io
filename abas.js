// Keep shared download links and the browser's back button working.
const main = document.querySelector('main');
const panels = [...main.querySelectorAll(':scope > section')];
const links = [...document.querySelectorAll('header nav a')];
function showSection() {
  const target = document.getElementById(location.hash.slice(1));
  const panel = target?.closest('main > section') || panels[0];
  for (const section of panels) section.hidden = section !== panel;
  main.querySelector('.strip').hidden = panel !== panels[0];
  for (const link of links) {
    const destination = document.getElementById(link.hash.slice(1));
    if (destination?.closest('main > section') === panel) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (target && target !== main && target !== panel && panel.contains(target)) target.scrollIntoView();
  else if (target !== main) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showSection);
showSection();
