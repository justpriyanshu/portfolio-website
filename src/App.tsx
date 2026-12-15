import Splash from './sections/Splash'
import Header from './sections/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Work from './sections/Work'
import OpenSource from './sections/OpenSource'
import Coding from './sections/Coding'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="t-creative-artsy min-h-screen overflow-x-clip bg-[var(--ca-surface)] text-[var(--ca-ink)] antialiased">
      <div aria-hidden="true" className="ca-grain pointer-events-none fixed inset-0 z-[1] mix-blend-multiply" />
      <Splash />
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <OpenSource />
        <Coding />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
