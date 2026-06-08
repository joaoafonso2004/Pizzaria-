import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import Deconstruction from './components/Deconstruction'
import Oven from './components/Oven'
import Menu from './components/Menu'
import Footer from './components/Footer'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // ---- Smooth scrolling (Lenis) wired to GSAP ScrollTrigger ----
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // CRITICAL: keep ScrollTrigger in sync with Lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // ---- Reveal-on-scroll system (plays once, never hides again) ----
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    })

    // Make sure positions are measured correctly after layout/images
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 350)

    return () => {
      clearTimeout(t)
      window.removeEventListener('load', refresh)
      ctx.revert()
      lenis.destroy()
    }
  }, [])

  return (
    <div className="app">
      <Hero />
      <Deconstruction />
      <Oven />
      <Menu />
      <Footer />
    </div>
  )
}
