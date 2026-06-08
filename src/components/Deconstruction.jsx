import './Deconstruction.css'

const INGREDIENTS = [
  {
    no: '01',
    name: 'Heritage Crust',
    desc: 'A 48-hour cold-fermented dough of stone-ground "00" flour, blistered into a leopard-spotted cornicione.',
    detail: '48h fermentation',
    accent: 'linear-gradient(135deg, #E3A345, #c9882f)',
    emoji: '🌾',
  },
  {
    no: '02',
    name: 'Bufala Mozzarella',
    desc: 'Mozzarella di Bufala from Campania, torn by hand the moment it meets the heat — milky, delicate, alive.',
    detail: 'Delivered fresh daily',
    accent: 'linear-gradient(135deg, #f3e9d8, #d9c9a8)',
    emoji: '🧀',
  },
  {
    no: '03',
    name: 'San Marzano',
    desc: 'D.O.P. tomatoes grown in volcanic Vesuvian soil, crushed raw to keep their bright, sun-soaked acidity.',
    detail: 'Vesuvian D.O.P.',
    accent: 'linear-gradient(135deg, #d12d21, #9e1d14)',
    emoji: '🍅',
  },
  {
    no: '04',
    name: 'Garden Basil',
    desc: 'Sweet Genovese basil, picked the morning of service and laid as the final, fragrant brushstroke.',
    detail: 'Picked at dawn',
    accent: 'linear-gradient(135deg, #2b5931, #1a3a1f)',
    emoji: '🌿',
  },
]

export default function Deconstruction() {
  return (
    <section className="ingredients" id="ingredients">
      <div className="ing-head reveal">
        <span className="eyebrow">The Deconstruction</span>
        <h2 className="section-heading">
          Four elements,<br />
          <em>one obsession.</em>
        </h2>
        <p className="ing-intro muted">
          We treat each component as a single ingredient worth a lifetime of
          mastery. Nothing is hidden — every layer is intentional.
        </p>
      </div>

      <div className="ing-grid">
        {INGREDIENTS.map((it) => (
          <article className="ing-card reveal" key={it.no}>
            <div className="ing-card-top">
              <span className="ing-no">{it.no}</span>
              <span className="ing-icon" style={{ background: it.accent }}>
                {it.emoji}
              </span>
            </div>
            <h3>{it.name}</h3>
            <p>{it.desc}</p>
            <span className="ing-detail">{it.detail}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
