import { useEffect } from 'react'
import './Menu.css'

const MENU = [
  { name: 'Margherita', tags: 'Bufala · San Marzano · Basil', price: '18', signature: true },
  { name: 'Quattro Formaggi', tags: 'Mozzarella · Pecorino · Gorgonzola · Parmigiano', price: '20' },
  { name: 'Prosciutto & Rucola', tags: 'Parma Ham · Arugula · Parmigiano', price: '19' },
  { name: 'Tartufo', tags: 'Black Truffle · Porcini · Fior di Latte', price: '24', signature: true },
  { name: "Diavola 'Nduja", tags: 'Calabrian Sausage · Chili · Honey', price: '19' },
  { name: 'Burrata Estiva', tags: 'Burrata · Heirloom Tomato · Basil Oil', price: '22' },
]

export default function Menu() {
  useEffect(() => {
    const magnets = document.querySelectorAll('.magnetic')
    const move = (e) => {
      const btn = e.currentTarget
      const r = btn.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const y = e.clientY - r.top - r.height / 2
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`
    }
    const reset = (e) => { e.currentTarget.style.transform = 'translate(0,0)' }
    magnets.forEach((m) => {
      m.addEventListener('mousemove', move)
      m.addEventListener('mouseleave', reset)
    })
    return () => magnets.forEach((m) => {
      m.removeEventListener('mousemove', move)
      m.removeEventListener('mouseleave', reset)
    })
  }, [])

  return (
    <section className="menu" id="menu">
      <div className="menu-head reveal">
        <span className="eyebrow">The Menu</span>
        <h2 className="section-heading">
          A short list,<br /><em>endlessly refined.</em>
        </h2>
      </div>

      <ul className="menu-list">
        {MENU.map((item) => (
          <li className="menu-row reveal" key={item.name}>
            <div className="menu-row-main">
              <h3>
                {item.name}
                {item.signature && <span className="menu-flag">Signature</span>}
              </h3>
              <p>{item.tags}</p>
            </div>
            <span className="menu-dots" />
            <span className="menu-price">€{item.price}</span>
          </li>
        ))}
      </ul>

      {/* Reservation CTA */}
      <div className="reserve reveal">
        <div className="reserve-bg" />
        <div className="reserve-content">
          <span className="eyebrow eyebrow-light">Reservations</span>
          <h2 className="reserve-title">
            A table is<br /><em>waiting for you.</em>
          </h2>
          <p>Open Tuesday – Sunday · 12:00 – 23:00 · Via Toledo, Napoli</p>
          <button className="btn btn-cream magnetic">Reserve a Table</button>
        </div>
      </div>
    </section>
  )
}
