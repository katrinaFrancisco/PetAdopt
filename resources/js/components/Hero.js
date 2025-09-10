import React from 'react';

const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <div className="text-section">
                    <h1 className="adopt-text">Adopt.</h1>
                    <h2 className="dont-shop-text">Don't Shop.</h2>
                </div>
                <div className="cat-container">
                    <img src="/Images/iringro.svg" alt="Cat" className="cat-image" />
                </div>
                <div className="dog-container">
                    <img src="/Images/iro.svg" alt="Dog" className="dog-image1" />
                </div>
            </div>
        </div>
    );
};

export default Hero;