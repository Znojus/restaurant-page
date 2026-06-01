function loadAbout() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const section = document.createElement('section');
    section.className = 'about-page';

    const h1 = document.createElement('h1');
    h1.textContent = 'About Yeeha';

    const img = document.createElement('img');
    img.src = 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900';
    img.alt = 'Inside the Yeeha restaurant';
    img.width = 900;

    const p1 = document.createElement('p');
    p1.textContent = 'Yeeha was founded in 2012 by chef Maria Kowalski with a simple dream: bring honest, delicious food to the neighbourhood. What started as a tiny 20-seat spot has grown into a beloved local institution.';

    const p2 = document.createElement('p');
    p2.textContent = 'Our team of passionate cooks works with local farmers and suppliers every day to make sure what lands on your plate is fresh, seasonal, and full of flavour.';

    const p3 = document.createElement('p');
    p3.textContent = 'We believe great food is best enjoyed in good company. Pull up a chair — you\'re welcome here.';

    const contact = document.createElement('div');
    contact.className = 'contact';

    const h2 = document.createElement('h2');
    h2.textContent = 'Find Us';

    const address = document.createElement('p');
    address.textContent = 'Real Street ·  NotaFakeCity · Open daily 11 AM – 10 PM';

    const phone = document.createElement('p');
    phone.textContent = 'Reservations: 062631*06';

    contact.appendChild(h2);
    contact.appendChild(address);
    contact.appendChild(phone);

    section.appendChild(h1);
    section.appendChild(img);
    section.appendChild(p1);
    section.appendChild(p2);
    section.appendChild(p3);
    section.appendChild(contact);

    content.appendChild(section);
}

export default loadAbout;