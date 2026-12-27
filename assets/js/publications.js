
(() => {
  const root = document.getElementById('publication-tabs');
  if (!root) return;

  const list = root.querySelector('.pub-tabs');
  const tabs = [...list.querySelectorAll('button')];
  const panels = tabs.map(tab =>
    document.getElementById(tab.getAttribute('aria-controls'))
  );

  if (panels.some(panel => !panel)) return;

  list.setAttribute('role', 'tablist');

  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].tabIndex = 0;

    tab.addEventListener('click', () => select(i));

    tab.addEventListener('keydown', event => {
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];

      if (next === undefined) return;

      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }

  select(0);
})();
