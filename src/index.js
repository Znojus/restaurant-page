import './styles.css';
import loadHomepage from './initial-homepage';
import loadMenu from './menu';
import loadAbout from './about';

loadHomepage();

const pages = {
    home: loadHomepage,
    menu: loadMenu,
    about: loadAbout
};

document.querySelectorAll('nav button').forEach(btn => {
    btn.addEventListener('click', () => pages[btn.dataset.page]());
});

console.log(typeof(pages));