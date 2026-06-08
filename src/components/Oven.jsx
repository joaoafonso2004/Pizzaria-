import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import './Oven.css'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    no: '01',
    title: 'The Dough Rests',
    desc: 'Forty-eight hours of slow, cold fermentation develops a crust that is light, digestible and impossibly airy.',
  },
  {
    no: '02',
    title: 'The Fire Roars',
    desc: 'A live oak fire pushes the dome past 450°C — the only temperature that yields a true Neapolitan char.',
  },
  {
    no: '03',
    title: 'Ninety Seconds',
    desc: 'A single rotation, a breath of smoke, and the pizza emerges blistered, fragrant and alive with flavour.',
  },
]

export default function Oven() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animated count-up on the big temperature
      const temp = { val: 0 }
      const tempEl = sectionRef.current.querySelector('.oven-temp-num')
      gsap.to(temp, {
        val: 450,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 55%' },
        onUpdate: () => {
          tempEl.textContent = Math.round(temp.val)
        },
      })

      // Parallax glow
      gsap.to('.oven-ember', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Steps stagger in
      gsap.from('.oven-step', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.oven-steps', start: 'top 80%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="oven" id="process" ref={sectionRef}>
      <div className="oven-ember" />
      <div className="oven-grain" />

      <div className="oven-inner">
        <div className="oven-stat">
          <span className="eyebrow eyebrow-light">The Process</span>
          <div className="oven-temp">
            <span className="oven-temp-num">0</span>
            <span className="oven-deg">°C</span>
          </div>
          <p className="oven-stat-label">Ninety seconds in the wood fire</p>
          <p className="oven-stat-desc">
            Heat is our most demanding ingredient. The roar of the oak,
            the breath of smoke, the precise instant the crust blisters —
            this is where craft becomes ritual.
          </p>
        </div>

        <ol className="oven-steps">
          {STEPS.map((s) => (
            <li className="oven-step" key={s.no}>
              <span className="oven-step-no">{s.no}</span>
              <div className="oven-step-body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
