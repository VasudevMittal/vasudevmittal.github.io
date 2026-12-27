
/* ==========================================
   RESEARCH PAGE — THEME SELECTOR
   Measure | Extend | Connect
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

    const selector = document.querySelector('.research-selector');

    if (!selector) return;

    const buttons = Array.from(
        selector.querySelectorAll('[data-theme]')
    );

    const themes = buttons.map(function (button) {
        return button.dataset.theme;
    });

    const panels = themes.map(function (theme) {
        return document.getElementById(theme);
    });


    /* ==========================================
       ACTIVATE RESEARCH THEME
       ========================================== */

    function activateTheme(index, updateURL = true) {

        if (index < 0 || index >= buttons.length) return;

        // Move the terracotta slider
        selector.dataset.active = index;

        // Update buttons and content panels
        buttons.forEach(function (button, i) {

            const active = i === index;

            button.setAttribute(
                'aria-selected',
                String(active)
            );

            button.tabIndex = active ? 0 : -1;

            if (panels[i]) {
                panels[i].hidden = !active;
            }

        });

        // Update URL for direct linking
        if (updateURL) {
            history.replaceState(
                null,
                '',
                '#' + themes[index]
            );
        }
    }


    /* ==========================================
       MOUSE AND TOUCH NAVIGATION
       ========================================== */

    buttons.forEach(function (button, index) {

        button.addEventListener('click', function () {
            activateTheme(index);
        });


        /* ==========================================
           KEYBOARD NAVIGATION
           ========================================== */

        button.addEventListener('keydown', function (event) {

            let nextIndex = index;

            switch (event.key) {

                case 'ArrowRight':
                    nextIndex = (index + 1) % buttons.length;
                    break;

                case 'ArrowLeft':
                    nextIndex =
                        (index - 1 + buttons.length) % buttons.length;
                    break;

                case 'Home':
                    nextIndex = 0;
                    break;

                case 'End':
                    nextIndex = buttons.length - 1;
                    break;

                default:
                    return;
            }

            event.preventDefault();

            activateTheme(nextIndex);
            buttons[nextIndex].focus();

        });

    });


    /* ==========================================
       DIRECT LINKS AND DEFAULT THEME
       ========================================== */

    function loadThemeFromHash() {

        const requestedTheme = window.location.hash.slice(1);

        const requestedIndex = themes.indexOf(requestedTheme);

        // Default to Measure if no valid theme is specified
        activateTheme(
            requestedIndex >= 0 ? requestedIndex : 0,
            false
        );
    }


    /* Initialise the research selector */

    loadThemeFromHash();


    /* Respond to changes in the URL fragment */

    window.addEventListener(
        'hashchange',
        loadThemeFromHash
    );

});
