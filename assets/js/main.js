
for (const root of document.querySelectorAll('[data-tabs]')) {
    const tabs = [...root.querySelectorAll('[data-tab]')];
    const panels = [...root.querySelectorAll('[data-panel]')];

    root.querySelector('.tab-list').setAttribute('role', 'tablist');

    function select(id, focus = false) {
        tabs.forEach(t => {
            const active = t.dataset.tab === id;

            t.setAttribute('aria-selected', String(active));
            t.tabIndex = active ? 0 : -1;

            if (active && focus) {
                t.focus();
            }
        });

        panels.forEach(p => {
            p.hidden = p.id !== id;
        });
    }

    tabs.forEach((t, i) => {
        t.id = 'tab-' + t.dataset.tab;
        t.setAttribute('role', 'tab');
        t.setAttribute('aria-controls', t.dataset.tab);

        const p = panels.find(p => p.id === t.dataset.tab);

        p.setAttribute('role', 'tabpanel');
        p.setAttribute('aria-labelledby', t.id);
        p.tabIndex = 0;

        t.addEventListener('click', e => {
            e.preventDefault();

            select(t.dataset.tab);
            history.replaceState(null, '', '#' + t.dataset.tab);
        });

        t.addEventListener('keydown', e => {
            let j;

            if (['ArrowDown', 'ArrowRight'].includes(e.key)) {
                j = (i + 1) % tabs.length;
            } else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) {
                j = (i + tabs.length - 1) % tabs.length;
            } else if (e.key === 'Home') {
                j = 0;
            } else if (e.key === 'End') {
                j = tabs.length - 1;
            } else if (e.key === ' ' || e.key === 'Enter') {
                j = i;
            } else {
                return;
            }

            e.preventDefault();

            select(tabs[j].dataset.tab, true);
            history.replaceState(null, '', '#' + tabs[j].dataset.tab);
        });
    });

    const initial = location.hash.slice(1);

    select(
        tabs.some(t => t.dataset.tab === initial)
            ? initial
            : tabs[0].dataset.tab
    );
}