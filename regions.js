// The anchors and all eleven entries remain readable when JavaScript is unavailable.
const atlas = document.querySelector('[data-atlas]');
const list = atlas.querySelector('.places');
const tabs = [...list.querySelectorAll('a')];
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

function selectRegion(index) {
  tabs.forEach((tab, at) => {
    const active = at === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[at].hidden = !active;
  });
}

list.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.id = 'tab-' + panel.id;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectRegion(index);
  });
  tab.addEventListener('keydown', event => {
    let next;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    selectRegion(next);
    tabs[next].focus();
  });
});

const initial = tabs.findIndex(tab => tab.hash === location.hash);
selectRegion(initial >= 0 ? initial : tabs.findIndex(tab => tab.hash === '#area-tohoku'));
window.addEventListener('hashchange', () => {
  const index = tabs.findIndex(tab => tab.hash === location.hash);
  if (index >= 0) {
    selectRegion(index);
    panels[index].scrollIntoView({ block: 'nearest' });
  }
});
