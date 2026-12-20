const cocktails = [
  { name: 'Vault Old Fashioned', desc: 'Bourbon, demerara, orange bitters', price: '₱380' },
  { name: 'Manila Mule', desc: 'Calamansi vodka, ginger beer, mint', price: '₱320' },
  { name: 'Smoke & Keys', desc: 'Mezcal, pineapple, chili salt rim', price: '₱400' },
  { name: 'Jupiter Sour', desc: 'Rum, egg white, lime, bitters', price: '₱350' },
]

const food = [
  { name: 'Crispy Sisig Tacos', desc: 'Pork sisig, salted egg aioli, chicharon', price: '₱320' },
  { name: 'Bagnet Fries', desc: 'Crispy pork belly bites, spiced vinegar', price: '₱380' },
  { name: 'Lockup Wings', desc: 'Soy-garlic or spicy mango glaze', price: '₱340' },
  { name: 'Truffle Lumpia', desc: 'Ground beef lumpia, truffle mayo', price: '₱300' },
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
              <p className="menu-list__desc">{item.desc}</p>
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
      <p className="eyebrow">Menu</p>
      <h1>Cocktails &amp; Comfort Food</h1>
      <div className="grid grid--2">
        <MenuSection title="Signature Cocktails" items={cocktails} />
        <MenuSection title="Late Night Bites" items={food} />
      </div>
    </section>
  )
}

export default Menu
