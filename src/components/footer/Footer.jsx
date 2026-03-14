import React, { useState, useEffect } from "react";
import "./footer.css";
import { Link } from "react-router-dom";
import logo from "../../assets/images/cocoLogo2.png";
import galleryImg from "../../assets/images/collage.png";
import axios from "axios";

export default function Footer() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const DOMAIN_NAME = import.meta.env.VITE_DOMAIN_NAME;

  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    fetchContactData();
  }, []);

  const fetchContactData = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/contact-page`, {
        params: { domainName: DOMAIN_NAME },
      });

      let data = null;

      if (response.data) {
        if (Array.isArray(response.data)) {
          data = response.data[0];
        } else if (response.data?.data) {
          data = Array.isArray(response.data.data)
            ? response.data.data[0]
            : response.data.data;
        } else if (response.data?.contactPage) {
          data = response.data.contactPage;
        } else {
          data = response.data;
        }
      }

      setContactData(data);
    } catch (error) {
      console.error("Error fetching footer contact data:", error);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <img src={logo} alt="GreenEnergy Logo" className="footer-logo-img" />
          <p>
            Powering tomorrow with sustainable and renewable energy solutions.
            Building a greener future for everyone.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3 - Gallery */}
        <div className="footer-col">
          <h3>Gallery</h3>
          <div className="footer-gallery">
            <img src={galleryImg} alt="Gallery" className="gallery-img" />
          </div>
        </div>

        {/* Column 4 - Contact Info from Backend */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          {contactData?.email && (
            <p>Email: {contactData.email}</p>
          )}
          {contactData?.phone && (
            <p>Phone: +91 {contactData.phone}</p>
          )}
          {contactData?.address ? (
            <p>{contactData.address}</p>
          ) : (
            <p>Nagpur, Maharashtra</p>
          )}
        </div>

      </div>

      {/* Bottom Bar */}
      {/* <div className="footer-bottom">
        © {new Date().getFullYear()} GreenEnergy. All Rights Reserved.
      </div> */}
    </footer>
  );
}