function loadHomepage() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const hero = document.createElement('section');
    hero.className = 'hero';

    const img = document.createElement('img');
    img.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900';
    img.alt = 'A beautifully plated dish at Yeeha Restaurant';
    img.width = 900;

    const h1 = document.createElement('h1');
    h1.textContent = 'Welcome to Yeeha';

    const tagline = document.createElement('p');
    tagline.className = 'tagline';
    tagline.textContent = 'Where every bite tells a story.';

    hero.appendChild(img);
    hero.appendChild(h1);
    hero.appendChild(tagline);

    const about = document.createElement('section');
    about.className = 'about';

    const h2 = document.createElement('h2');
    h2.textContent = 'A Table Worth Coming Back To';

    const p1 = document.createElement('p');
    p1.textContent = 'Nestled in the heart of the city, Yeeha is more than a restaurant — it\'s an experience. We source the finest local ingredients, craft each dish with care, and serve it all in a warm, welcoming atmosphere that feels like home.';

    const p2 = document.createElement('p');
    p2.textContent = 'Whether you\'re joining us for a quiet dinner for two or a lively celebration with friends, our kitchen is ready to make it unforgettable. Come hungry. Leave happy.';

    const p3 = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = 'Open daily · 11 AM – 10 PM · Reservations welcome';
    p3.appendChild(strong);

    about.appendChild(h2);
    about.appendChild(p1);
    about.appendChild(p2);
    about.appendChild(p3);

    content.appendChild(hero);
    content.appendChild(about);
}

export default loadHomepage;