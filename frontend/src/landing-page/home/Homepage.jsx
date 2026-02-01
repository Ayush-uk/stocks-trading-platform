import React from 'react';
import Navbar from '../navbar';
import Hero from './Herooo';
import Awards from './Awardsss';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccount from '../Openaccount';
import Footer from '../Footer';

function Homepage() {
    return (
        <>
            <Navbar />
            <Hero />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
            <Footer />
        </>
    );
}

export default Homepage;
