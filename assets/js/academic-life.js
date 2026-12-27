document.addEventListener('DOMContentLoaded', function () {

    const page = document.querySelector('.al-page');

    page.querySelectorAll('.al-resource[href^="#life-"]')
        .forEach(function (link) {

            link.addEventListener('click', function (event) {

                const tab = page.querySelector(
                    '[data-tab="' + link.hash.slice(1) + '"]'
                );

                if (tab) {
                    event.preventDefault();

                    tab.click();
                    tab.focus();
                }

            });

        });

});
