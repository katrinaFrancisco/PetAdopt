import React from 'react';

const HowItWorks = () => {
    return (
        <div className="how-it-works">
            <div className="how-it-works-content">
                <h2 className="section-title">How It Works</h2>
                <div className="process-flow">
                    <div className="process-line"></div>
                    <div className="process-step">
                        <div className="step-node"></div>
                        <h3 className="step-title">Find Your Pet</h3>
                        <p className="step-description">Select a pet from our adoption list.</p>
                    </div>
                    <div className="process-step">
                        <div className="step-node"></div>
                        <h3 className="step-title">Know Your Pet</h3>
                        <p className="step-description">Schedule a visit with the chosen one.</p>
                    </div>
                    <div className="process-step">
                        <div className="step-node"></div>
                        <h3 className="step-title">Take Your Pet Home</h3>
                        <p className="step-description">Follow the adoption process.</p>
                    </div>
                </div>
                <div className="find-pet-section">
                    <div className="find-pet-header">
                        <div className="cat-peek-container">
                            <img src="/Images/catnilili.svg" alt="Cat Peek" className="cat-peek-image" />
                        </div>
                        <h2 className="find-pet-title">FIND YOUR NEW BEST FRIEND</h2>
                    </div>
                    <p className="find-pet-subtitle">Browse pets from our network of over 14,500 shelters and rescues.</p>
                    <div className="pet-categories">
                        <button className="category-card">
                            <img src="/Images/cil_dog.svg" alt="Dogs Icon" className="category-icon" />
                            <h3 className="category-title">Dogs</h3>
                        </button>
                        <button className="category-card">
                            <img src="/Images/cil_cat.svg" alt="Cats Icon" className="category-icon" />
                            <h3 className="category-title">Cats</h3>
                        </button>
                        <button className="category-card">
                            <img src="/Images/ion_paw-outline.svg" alt="Other Animals Icon" className="category-icon" />
                            <h3 className="category-title">Other Animals</h3>
                        </button>
                        <button className="category-card">
                            <img src="/Images/streamline-sharp_pet-friendly-hotel.svg" alt="Shelters & Rescues Icon" className="category-icon" />
                            <h3 className="category-title">Shelters & Rescues</h3>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;