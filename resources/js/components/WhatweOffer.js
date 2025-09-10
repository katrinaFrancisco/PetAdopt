import React from 'react';

const WhatweOffer = () => {
    return (
        <div className="what-we-offer">
            <div className="what-we-offer-content">
                <h1 className="headerr">What We Offer</h1>
                <p className="slogan">Where One Visit Can Change Two Lives</p>
                <div className="services-container">
                    <div className="service-column-left">
                        <button className="service-item">
                            <img src="/Images/solar_paw-bold-duotone.svg" alt="Paw Icon" className="service-icon" />
                            <span className="service-name">Animal Adoption</span>
                        </button>
                        <button className="service-item">
                            <img src="/Images/solar_paw-broken.svg" alt="Dog Training Icon" className="service-icon" />
                            <span className="service-name">Animal Training</span>
                        </button>
                        <button className="service-item">
                            <img src="/Images/solar_paw-bold-duotone.svg" alt="Paw Icon" className="service-icon" />
                            <span className="service-name">Animal Rescue</span>
                        </button>
                    </div>
                    <div className="dog-image">
                        <img src="/Images/dogoffer.svg" alt="Golden Retriever" className="dog-photo" />
                    </div>
                    <div className="service-column-right">
                        <button className="service-item">
                            <img src="/Images/solar_paw-bold-duotone.svg" alt="Paw Icon" className="service-icon" />
                            <span className="service-name">Pet Sitter</span>
                        </button>
                        <button className="service-item">
                            <img src="/Images/solar_paw-broken.svg" alt="Dog Training Icon" className="service-icon" />
                            <span className="service-name">Pet Supplies</span>
                        </button>
                        <button className="service-item">
                            <img src="/Images/solar_paw-bold-duotone.svg" alt="Paw Icon" className="service-icon" />
                            <span className="service-name">Pet Grooming</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhatweOffer;