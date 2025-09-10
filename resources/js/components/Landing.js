import React from 'react';

import Header from './Header';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import WhatweOffer from './WhatweOffer';
import Support from './Support';
import Footer from './Footer';


const Landing = () => {
    return (
        <div className="landing">
            <Header />
            <Hero />
            <HowItWorks />
            <WhatweOffer />
            <Support />
            <Footer />
        </div>
    );
};

export default Landing;
