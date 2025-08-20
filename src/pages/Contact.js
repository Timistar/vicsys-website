import React from 'react';
import Clients from '../components/Clients';
import Cta from '../components/Cta';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Portfolio from '../components/Portfolio';
import Services from '../components/Services';

const Home = () => {
    return (
        <>
            <Hero 
                title="Welcome to Vicsys Technology Solution" 
                subtitle="Your trusted partner for ICT Solutions – Networking, Web Development, Camera Installation & Smart Business Tools." 
                buttonText="Get Started" 
                buttonLink="/contact"
            />
            <Intro 
                text="At Vicsys Technology Solution, we deliver top-quality ICT solutions that help businesses grow. From professional networking setup to modern POS systems and AI-powered tools, we’ve got you covered." 
            />
            <Services />
            <Portfolio />
            <Clients />
            <Cta 
                title="Let’s Build Something Great Together" 
                text="Looking for reliable ICT solutions? Whether it’s networking, POS, or security, Vicsys Technology Solution is ready to serve you." 
                buttonText="Contact Us" 
                buttonLink="/contact"
            />
            <Footer 
                company="Vicsys Technology Solution"
                address="Sawmill, Alakia, Ibadan, Nigeria"
                phone="+234 916 840 2229"
                email="info@vicsystech.com"
                copyright="© 2025 Vicsys Technology Solution. All rights reserved."
            />
        </>
    )
}

export default Home;
