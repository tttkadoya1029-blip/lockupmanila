import { useCallback, useEffect, useRef, useState } from 'react'

// Grand Menu pages (public/images/menu/menu-01.jpg … menu-16.jpg)
const pages = [
  { file: 'menu-01.jpg', category: 'Cover', alt: 'Lock-Up Manila Prison Restaurant & Bar — Grand Menu cover' },
  { file: 'menu-02.jpg', category: 'For Healthy Guys', alt: 'Mummy Salad (Green / Caesar) and Nachos Salad' },
  { file: 'menu-03.jpg', category: 'For Healthy Guys', alt: 'Pumpkin Soup and Edamame' },
  { file: 'menu-04.jpg', category: 'For Healthy Guys', alt: 'French Fries, Calamares, Russian Roulette Cheese Sticks' },
  { file: 'menu-05.jpg', category: 'For Hungry Guys', alt: 'Karaage and Hungary Sausage' },
  { file: 'menu-06.jpg', category: 'For Hungry Guys', alt: 'Prawn Tempura and Deep Fried Prawn' },
  { file: 'menu-07.jpg', category: 'For Hungry Guys', alt: 'Grilled Squid and Grilled Shrimp' },
  { file: 'menu-08.jpg', category: 'For Hungry Guys', alt: "Prisoner's Feast (Assorted Platter) 999php" },
  { file: 'menu-09.jpg', category: 'Our Specialties', alt: "Devil's Claw (Chicken Wings) and Beef Steak" },
  { file: 'menu-10.jpg', category: 'Our Specialties', alt: "Prisoner's Plate — USA, Mexico, Japan" },
  { file: 'menu-11.jpg', category: 'Rice Dishes', alt: 'Eyeball Taco Rice and Omu Rice' },
  { file: 'menu-12.jpg', category: 'Rice Dishes', alt: 'Maki, Russian Roulette Sushi, Plain and Garlic Rice' },
  { file: 'menu-13.jpg', category: 'Family Favorite', alt: 'Pork Sisig, Pork Adobo, Bulalo Soup, Lumpia, Crispy Pata' },
  { file: 'menu-14.jpg', category: 'Sweet Temptation', alt: 'Tiramisu, Mochi Ice Cream, Glazed Donuts' },
  { file: 'menu-15.jpg', category: 'Drinks', alt: 'Cocktails and beer' },
  { file: 'menu-16.jpg', category: 'Drinks', alt: 'Soft drinks and shakes' },
]

const categories = [...new Set(pages.map((p) => p.category))]

// Text version (for search engines, screen readers and quick scanning)
const sections = [
  {
    title: 'For Healthy Guys',
    items: [
      { name: 'Mummy Salad (Green Salad)', price: '360php' },
      { name: 'Mummy Salad (Caesar Salad)', price: '380php', tag: 'Recommended!!' },
      { name: 'Nachos Salad', price: '440php' },
      { name: 'Pumpkin Soup', price: '300php' },
      { name: 'Edamame', price: '270php' },
      { name: 'French Fries', price: '275php' },
      { name: 'Calamares', price: '350php' },
      { name: 'Russian Roulette Cheese Sticks', price: '222php', tag: 'One of them is so spicy!!' },
    ],
  },
  {
    title: 'For Hungry Guys',
    items: [
      { name: 'KARAAGE (Japanese Style Boneless Fried Chicken)', price: '380php', tag: 'Recommended!!' },
      { name: 'Hungary Sausage (Imported Sausage)', price: 'Regular 460php / Double 880php' },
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
      { name: 'Eyeball Taco Rice', price: '500php', tag: 'Recommended!!' },
      { name: 'OMU Rice', price: '300php' },
      { name: 'MAKI (Original SUSHI Rolls)', price: '777php', tag: 'Recommended!!' },
      { name: 'Russian Roulette SUSHI', price: '350php', tag: 'One of them is full of wasabi!!' },
      { name: 'Plain Rice', price: '70php' },
      { name: 'Garlic Rice', price: '85php' },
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
    title: 'Quench Your Thirst — Cocktails & Beer',
    items: [
      { name: "Warden's Experiment (Assorted Cocktails)", price: '660php', tag: 'Recommended!!' },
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
      { name: 'Asahi Super Dry', price: '260php' },
      { name: 'Corona', price: '260php' },
      { name: 'Heineken', price: '240php' },
      { name: 'Smirnoff Mule', price: '220php' },
      { name: 'Hoegaarden Rose', price: '250php' },
      { name: 'Hoegaarden Witbier', price: '260php' },
    ],
  },
  {
    title: 'Quench Your Thirst — Soft Drinks',
    items: [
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

function Lightbox({ index, onClose, onPrev, onNext }) {
  const touchX = useRef(null)
  const page = pages[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="menu-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Menu page ${index + 1} of ${pages.length}`}
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (dx > 50) onPrev()
        if (dx < -50) onNext()
        touchX.current = null
      }}
    >
      <button type="button" className="menu-lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <button
        type="button"
        className="menu-lightbox__nav menu-lightbox__nav--prev"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        aria-label="Previous page"
      >
        ‹
      </button>
      <img
        src={`/images/menu/${page.file}`}
        alt={page.alt}
        className="menu-lightbox__img"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        className="menu-lightbox__nav menu-lightbox__nav--next"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        aria-label="Next page"
      >
        ›
      </button>
      <p className="menu-lightbox__count">
        {index + 1} / {pages.length} · {page.category}
      </p>
    </div>
  )
}

function Menu() {
  const [open, setOpen] = useState(null)

  const close = useCallback(() => setOpen(null), [])
  const prev = useCallback(() => setOpen((i) => (i - 1 + pages.length) % pages.length), [])
  const next = useCallback(() => setOpen((i) => (i + 1) % pages.length), [])

  const jumpTo = (category) => {
    const i = pages.findIndex((p) => p.category === category)
    document.getElementById(`menu-page-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="section">
      <p className="eyebrow">Grand Menu</p>
      <h1>Cocktails &amp; Comfort Food</h1>
      <p className="lead">
        A full lineup straight from our Grand Menu — Filipino comfort food, Japanese-style
        bites, hearty platters, and a cocktail list built for a long night in. Tap a page to
        enlarge it.
      </p>

      <nav className="menu-tabs" aria-label="Menu categories">
        {categories.map((c) => (
          <button key={c} type="button" className="menu-tabs__btn" onClick={() => jumpTo(c)}>
            {c}
          </button>
        ))}
      </nav>

      <div className="menu-pages">
        {pages.map((page, i) => (
          <button
            key={page.file}
            id={`menu-page-${i + 1}`}
            type="button"
            className="menu-pages__item"
            onClick={() => setOpen(i)}
            aria-label={`Open menu page ${i + 1}: ${page.alt}`}
          >
            <img
              src={`/images/menu/${page.file}`}
              alt={page.alt}
              loading={i < 2 ? 'eager' : 'lazy'}
              width="1000"
              height="1500"
            />
          </button>
        ))}
      </div>

      <p className="menu-note">Prices inclusive of 12% VAT and subject to 10% service charge.</p>

      <details className="menu-text">
        <summary className="btn btn--ghost">Text menu</summary>
        <div className="grid grid--2">
          {sections.map((section) => (
            <MenuSection key={section.title} title={section.title} items={section.items} />
          ))}
        </div>
      </details>

      {open !== null && <Lightbox index={open} onClose={close} onPrev={prev} onNext={next} />}
    </section>
  )
}

export default Menu
