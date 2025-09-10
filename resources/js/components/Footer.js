import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="contact-form">
                <h2>Contact Us</h2>
                <form>
                    <input type="text" placeholder="Name:" />
                    <input type="email" placeholder="Email:" />
                    <textarea placeholder="Details:" rows="3"></textarea>
                    <button type="submit">Submit</button>
                </form>
            </div>
            <div className="contact-info">
                <p><img src="/Images/mdi_location.svg" alt="Location" /> Kangkong st. Purok 10 Tambakan Brgy. Doongan, Butuan City</p>
                <p><img src="/Images/ic_baseline-phone.svg" alt="Phone" /> +63 911 2222 333</p>
                <p><img src="/Images/iconamoon_email-bold.svg" alt="Email" /> pawtner123@gmail.com</p>
                <div className="social-links-container">
                    <div className="social-links">
                        <a href="#"><img src="/Images/fb.svg" alt="Facebook" /> Facebook</a>
                        <a href="#"><img src="/Images/x.svg" alt="Twitter" /> Twitter</a>
                        <a href="#"><img src="/Images/insta.svg" alt="Instagram" /> Instagram</a>
                        <a href="#"><img src="/Images/utube.svg" alt="YouTube" /> Youtube</a>
                    </div>
                </div>
            </div>
            <div className="logo-social">
                <img src="/Images/footlogo.svg" alt="Paw Logo" />
                <img src="/Images/footcat.svg" alt="Cat" />
            </div>
        </footer>
    );
};

export default Footer;