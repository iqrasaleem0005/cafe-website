import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Services from './components/Services'
import Booking from './components/Booking'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="menu">
          <Menu />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="booking" style={{ backgroundColor: '#3E2723', color: '#FFFFFF' }}>
          <Booking />
        </section>
        <section id="reviews">
          <Reviews />
        </section>
        <section id="contact" style={{ backgroundColor: '#FFF8E1' }}>
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
