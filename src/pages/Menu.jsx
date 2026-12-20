const sections = [
  {
    title: 'For Healthy Guys',
    items: [
      { name: 'Mummy Salad (Green Salad)', price: '360php' },
      { name: 'Mummy Salad (Caesar Salad)', price: '380php' },
      { name: 'Nachos Salad', price: '440php' },
      { name: 'Edamame', price: '270php', tag: 'Recommended!!' },
      { name: 'Pumpkin Soup', price: '300php' },
    ],
  },
  {
    title: 'For Hungry Guys',
    items: [
      { name: 'French Fries', price: '275php' },
      { name: 'Cheese Sticks', price: '222php' },
      { name: 'Calamares', price: '350php', tag: "Russian roulette — one is so spicy!!" },
      { name: 'KARAAGE (Japanese Style Boneless Fried Chicken)', price: '380php' },
      { name: 'Hungary Sausage (Imported Sausage)', price: 'Regular 460php / Double 880php', tag: 'Recommended!!' },
      { name: 'Prawn TEMPURA', price: '390php' },
      { name: 'Deep Fried Prawn', price: '385php' },
      { name: 'Grilled Squid', price: '520php' },
      { name: 'Grilled Shrimp', price: '600php' },
      {
        name: "Prisoner's Feast (Assorted Platter)",
        price: '999php',
        desc: 'French Fries, Calamares, Deep Fried Prawn, Russian Roulette Cheese Sticks, Karaage',
      },
    ],
  },
  {
    title: 'Our Specialties!!',
    items: [
      { name: "Devil's Claw (Chicken Wings)", price: '599php' },
      { name: 'Beef Steak!! — Dice Steak', price: '980php' },
      { name: 'Beef Steak!! — Sliced Steak', price: '1180php' },
      {
        name: "Prisoner's Plate (USA)",
        price: '595php',
        desc: 'French Fries, Calamares, Beef Steak (Dice), Plain Rice, Glazed Donut',
      },
      {
        name: "Prisoner's Plate (Mexico)",
        price: '500php',
        desc: 'French Fries, Calamares, KARAAGE, Taco Rice, Glazed Donut',
      },
      {
        name: "Prisoner's Plate (Japan)",
        price: '500php',
        desc: 'Deep Fried Prawn, Green Salad, KARAAGE, Plain Rice, Glazed Donut',
      },
    ],
  },
  {
    title: 'Rice Dishes',
    items: [
      { name: 'Eyeball Taco Rice', price: '500php' },
      { name: 'OMU Rice', price: '300php', tag: 'Recommended!!' },
      { name: 'MAKI (Original SUSHI Rolls)', price: '777php' },
      { name: 'Russian Roulette SUSHI', price: '350php', tag: 'One of them is full of wasabi!!' },
      { name: 'Plain Rice', price: '70php' },
      { name: 'Garlic Rice', price: '85php', tag: 'Recommended!!' },
    ],
  },
  {
    title: 'Family Favorite',
    items: [
      { name: 'Pork Sisig', price: '380php' },
      { name: 'Pork Adobo', price: '480php' },
      { name: 'Bulalo Soup', price: '690php' },
      { name: 'Lumpia', price: '295php' },
      { name: 'Crispy Pata', price: '795php' },
    ],
  },
  {
    title: 'Sweet Temptation',
    items: [
      { name: 'Tiramisu', price: '360php' },
      { name: 'MOCHI Icecream', price: '360php' },
      { name: 'Glazed Donuts', price: '280php' },
    ],
  },
  {
    title: 'Quench Your Thirst — Cocktails',
    items: [
      { name: "Warden's Experiment (Assorted Cocktails)", price: '666php' },
      { name: 'Weng Weng (Cocktail) Bag', price: '444php', tag: 'Recommended!!' },
      { name: 'Margarita', price: '420php' },
      { name: 'Tequila Sunrise', price: '420php' },
      { name: 'Black Russian', price: '420php' },
      { name: 'White Russian', price: '420php' },
      { name: 'Screwdriver', price: '380php' },
      { name: 'Gin and Tonic', price: '380php' },
      { name: 'Wodka & Tonic', price: '380php' },
      { name: 'Lemon Drop', price: '380php' },
      { name: 'Rum & Coke', price: '380php' },
      { name: "JackDaniel's & Coke", price: '260php' },
    ],
  },
  {
    title: 'Quench Your Thirst — Beer & More',
    items: [
      { name: 'Asahi Super Dry', price: '260php' },
      { name: 'Corona', price: '260php' },
      { name: 'Heineken', price: '240php' },
      { name: 'Smirnoff Mule', price: '220php' },
      { name: 'Hoegaarden Rosee', price: '250php' },
      { name: 'Hoegaarden Witbier', price: '260php' },
      { name: 'Coke', price: '120php' },
      { name: 'Coke Zero', price: '120php' },
      { name: 'Sprite', price: '120php' },
      { name: 'Royal', price: '120php' },
      { name: 'Schweppes Soda', price: '130php' },
      { name: 'Schweppes Tonic', price: '130php' },
      { name: 'RedBull in can', price: '220php' },
      { name: 'Canada Dry', price: '130php' },
      { name: 'Fresh Fruits Shake', price: '200php' },
    ],
  },
]

function MenuSection({ title, items }) {
  return (
    <div className="menu-section">
      <h3>{title}</h3>
      <ul className="menu-list">
        {items.map((item) => (
          <li key={item.name} className="menu-list__item">
            <div>
              <p className="menu-list__name">{item.name}</p>
              {item.desc && <p className="menu-list__desc">{item.desc}</p>}
              {item.tag && <p className="menu-list__tag">{item.tag}</p>}
            </div>
            <span className="menu-list__price">{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Menu() {
  return (
    <section className="section">
      <p className="eyebrow">Grand Menu</p>
      <h1>Cocktails &amp; Comfort Food</h1>
      <p className="lead">
        A full lineup straight from our Grand Menu — Filipino comfort food, Japanese-style
        bites, hearty platters, and a cocktail list built for a long night in.
      </p>
      <div className="grid grid--2">
        {sections.map((section) => (
          <MenuSection key={section.title} title={section.title} items={section.items} />
        ))}
      </div>
    </section>
  )
}

export default Menu
