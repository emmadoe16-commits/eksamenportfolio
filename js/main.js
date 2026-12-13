// Mobilmenuen dækker toppen af siden. Kun navigationen er aktiv imens.
const toggle = document.querySelector('[data-menu-toggle]');

if (toggle) {
    const desktop = window.matchMedia('(min-width: 768px)');
    const background = document.querySelectorAll('.skip, .header-inner > a, main, footer');

    function setMenu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
        background.forEach(element => {
            element.inert = open;
        });
    }

    function resetMenu() {
        setMenu(false);
        toggle.hidden = desktop.matches;
    }

    toggle.addEventListener('click', () => {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
        toggle.focus();
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setMenu(false);
            toggle.focus();
        }
    });

    desktop.addEventListener('change', resetMenu);
    window.addEventListener('pageshow', resetMenu);
    resetMenu();
}

// Behold browserens egne kontroller som fallback uden JavaScript.
const player = document.querySelector('[data-player]');

if (player) {
    const video = player.querySelector('video');
    const play = player.querySelector('button');
    video.controls = false;
    play.hidden = false;

    play.addEventListener('click', () => {
        play.hidden = true;
        video.controls = true;
        video.focus();
        video.play().catch(() => {
            if (video.error) {
                const download = video.querySelector('a');
                video.replaceWith(download);
                download.focus();
            }
        });
    });
}

// Hvert galleri har sit eget indeks og kan aktiveres med Enter og mellemrum.
document.querySelectorAll('[data-slideshow]').forEach(gallery => {
    const button = gallery.querySelector('button');
    const slides = gallery.querySelectorAll('img');
    let index = 0;

    function showSlide(next) {
        index = (next + slides.length) % slides.length;
        slides.forEach((slide, position) => {
            slide.hidden = position !== index;
        });
        button.setAttribute('aria-label',
            `Billede ${index + 1} af ${slides.length}. ${slides[index].alt}. Vis næste billede`);
    }

    button.disabled = false;
    showSlide(0);
    button.addEventListener('click', () => showSlide(index + 1));
    button.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') showSlide(index - 1);
        if (event.key === 'ArrowRight') showSlide(index + 1);
    });
});

const screenPanel = document.querySelector('[data-screen]');

if (screenPanel) {
    const pause = screenPanel.querySelector('[data-pause]');
    pause.hidden = false;
    screenPanel.classList.add('playing');
    pause.addEventListener('click', () => {
        const paused = screenPanel.classList.toggle('paused');
        pause.setAttribute('aria-label', paused ? 'Fortsæt animation' : 'Sæt animation på pause');
    });
}
