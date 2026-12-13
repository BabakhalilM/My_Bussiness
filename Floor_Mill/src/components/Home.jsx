// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import Reviews from '../components/Reviews';
import Gallery from '../components/Gallery';
import ContactForm from '../components/Contactform';
import Machines from './MachineCard';
import Products from './Product';
import WhyChooseUs from './why';
import GrindServices from './Services';

const Home = () => {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      
      <section id="machines">
        <Machines/>
      </section>
      
      <section id="products">
        <Products/>
      </section>
      <section id="services">
        <GrindServices />
      </section>
      <section id="gallery">
        <Gallery />
      </section>
      
      <section id="why-choose-us">
        <WhyChooseUs/>
      </section>
      
      <section id="reviews">
        <Reviews />
      </section>
      
      <section id="contact">
        <ContactForm />
      </section>
    </>
  );
};

export default Home;