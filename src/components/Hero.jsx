import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Hero.css'

const PIZZA_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCudwMMb6mZ28A5irH5p5JUK0czAGt-iuUWWqoWWxE0TI28AA7ooEXRoH9w4DYcPRdP3tAVVtNlAMMm201Rlpujw8LE2IWUDV4d9q2p4rNFJWe0K8sGyzWon2dz3k0r7yvGJy5j2TJ6Xlw-nrtokOniLHzh2wz_8phwo3QEPRNwuLFISwgXR3CKdS_x3KX45U5azEAefpid5IauqiDY5SKmcxvTmEKXlEGt_cuzmZ_UUT6BnB1bRJT9e109PNVmzMJFWuxn0Zsk9VaT'

export default function Hero() {
  const navRef = useRef(null)

  useEffect(() => {
    // Entrance animation — wrapped in a context + fromTo so it is
    // StrictMode-safe (revert() restores styles cleanly on re-mount).
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-text > *',
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      )
      gsap.fromTo(
        '.hero-media',
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out', delay: 0.25 }
      )
    })

    // Navbar background on scroll
    const onScroll = () => {
      if (!navRef.current) return
      navRef.current.classList.toggle('scrolled', window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Magnetic buttons
    const magnets = document.querySelectorAll('.magnetic')
    const move = (e) => {
      const btn = e.currentTarget
      const r = btn.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const y = e.clientY - r.top - r.height / 2
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`
    }
    const reset = (e) => {
      e.currentTarget.style.transform = 'translate(0,0)'
    }
    magnets.forEach((m) => {
      m.addEventListener('mousemove', move)
      m.addEventListener('mouseleave', reset)
    })

    return () => {
      ctx.revert()
      window.removeEventListener('scroll', onScroll)
      magnets.forEach((m) => {
        m.removeEventListener('mousemove', move)
        m.removeEventListener('mouseleave', reset)
      })
    }
  }, [])

  return (
    <section className="hero">
      <nav className="navbar" ref={navRef}>
        <div className="navbar-brand">Neapolitan&nbsp;Space</div>
        <div className="navbar-links">
          <a href="#ingredients">Ingredients</a>
          <a href="#process">Process</a>
          <a href="#menu">Menu</a>
        </div>
        <button className="btn btn-dark magnetic">Reserve</button>
      </nav>

      <div className="hero-inner">
        <div className="hero-text">
          <span className="eyebrow">Wood-Fired · Napoli est. 1998</span>
          <h1 className="hero-title">
            Elevated
            <em>Neapolitan</em>
          </h1>
          <p className="hero-sub">
            Where ancestral technique meets the precision of a modern gallery.
            Every ingredient is an intentional brushstroke.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="btn btn-dark magnetic">Explore the Menu</a>
            <a href="#process" className="btn btn-ghost">Our Craft →</a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>48h</strong>
              <span>Fermentation</span>
            </div>
            <div>
              <strong>450°C</strong>
              <span>Wood Fire</span>
            </div>
            <div>
              <strong>90s</strong>
              <span>To Perfection</span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-glow" />
          <img src={PIZZA_IMG} alt="Margherita pizza" className="hero-pizza" />
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
