import React from 'react';

const Support = () => {
    return (
        <div className="support">
            <div className="support-content">
                <h1 className="headerrr">Support</h1>
                <div className="animal-image">
                        <img src="/Images/rabbit.svg" alt="Rabbit" className="animal-photo" />
                </div>
                <div className="support-container">
                    <button className="support-item">
                        <img src="/Images/adopt.svg" alt="Adopt Icon" className="support-icon" />
                        <div className="support-text">
                            <h2 className="support-title">Adopt</h2>
                            <p className="support-description">Provide comfort & care to rescued animals</p>
                        </div>
                    </button>
                    <button className="support-item">
                        <img src="/Images/donate.svg" alt="Donate Icon" className="support-icon" />
                        <div className="support-text">
                            <h2 className="support-title">Donate</h2>
                            <p className="support-description">Donate for feed and medical care of animals</p>
                        </div>
                    </button>
                    <button className="support-item">
                        <img src="/Images/foster.svg" alt="Foster Icon" className="support-icon" />
                        <div className="support-text">
                            <h2 className="support-title">Foster</h2>
                            <p className="support-description">Be foster parents to animals in need</p>
                        </div>
                    </button>
                </div>
                <div className="parrot-image">
                    <img src="/Images/parrot.svg" alt="Parrot" className="parrot-photo" />
                </div>
            </div>
        </div>
    );
};

export default Support;