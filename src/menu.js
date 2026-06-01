function loadMenu() {
    const content = document.getElementById('content');
    content.innerHTML = '';

    const section = document.createElement('section');
    section.className = 'menu-page';

    const h1 = document.createElement('h1');
    h1.textContent = 'Our Menu';

    const disclaimer = document.createElement('p');
    disclaimer.className = 'disclaimer';
    disclaimer.textContent = 'Chef is not responsible for any life-changing experiences.';

    section.appendChild(h1);
    section.appendChild(disclaimer);

    const menuItems = [
        {
            category: 'Starters',
            dishes: [
                { name: 'Bread', description: 'Just bread. We charge $14 for it anyway.', price: '$14' },
                { name: 'Fancy Water', description: 'Tap water poured very slowly from a height.', price: '$8' },
                { name: 'Mystery Soup', description: 'Even the chef doesn\'t know. Different every time.', price: '$11' },
            ],
        },
        {
            category: 'Mains',
            dishes: [
                { name: 'Pasta Confusion', description: 'Three types of pasta tangled together, served with existential dread.', price: '$19' },
                { name: 'The Burger', description: 'A burger so tall you\'ll need to dislocate your jaw. Worth it.', price: '$17' },
                { name: 'Sad Salad', description: 'Lettuce, one crouton, and a dressing that\'s trying its best.', price: '$13' },
                { name: 'Chef\'s Surprise', description: 'We ran out of everything else. Comes with a smile.', price: '$22' },
            ],
        },
        {
            category: 'Desserts',
            dishes: [
                { name: 'Chocolate Lava Cake', description: 'Molten inside. We promise we didn\'t microwave it.', price: '$9' },
                { name: 'Ice Cream (One Scoop)', description: 'One scoop. Do not ask for two.', price: '$7' },
                { name: 'The Cheesecake', description: 'Has won zero awards. Still delicious.', price: '$8' },
            ],
        },
    ];

    menuItems.forEach(({ category, dishes }) => {
        const h2 = document.createElement('h2');
        h2.textContent = category;
        section.appendChild(h2);

        const table = document.createElement('table');

        dishes.forEach(({ name, description, price }) => {
            const row = document.createElement('tr');

            const nameCell = document.createElement('td');
            const bold = document.createElement('strong');
            bold.textContent = name;
            const desc = document.createElement('span');
            desc.textContent = ' — ' + description;
            nameCell.appendChild(bold);
            nameCell.appendChild(desc);

            const priceCell = document.createElement('td');
            priceCell.textContent = price;

            row.appendChild(nameCell);
            row.appendChild(priceCell);
            table.appendChild(row);
        });

        section.appendChild(table);
    });

    content.appendChild(section);
}

export default loadMenu;