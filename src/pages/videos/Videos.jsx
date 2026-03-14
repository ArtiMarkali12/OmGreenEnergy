import React from "react";
import "./Videos.css";
import cocoVideo from "../../assets/videos/coconut2.mp4";
// import cocoVideo from "../../assets/videos/video_coco.mp4";
import cocoVideo1 from "../../assets/videos/cocoVideo1.mp4";
import cocoVideo3 from "../../assets/videos/charcoal_production.mp4";
// import cocoVideo3 from "../../assets/videos/cocoVideo3.mp4";
import charcoalVideo from "../../assets/videos/charcoal.mp4";
import cocoVideoFile from "../../assets/videos/cocoVideo.mp4";
import videoBg from "../../assets/images/video_bg1.png";

const Videos = () => {
  return (
    <div className="videos-page">
      {/* Hero Section */}
      <section
        className="videos-hero"
        style={{ backgroundImage: `url(${videoBg})` }}
      >
        <div className="hero-bg-overlay"></div>
        <div className="hero-content">
          <h1>
            Our <span>Videos</span>
          </h1>
          <p>
            Explore our production process and sustainable solutions through
            visual storytelling
          </p>
        </div>
      </section>

      {/* Main Video Section */}
      <section className="featured-video">
        <div className="video-container">
          <div className="video-header">
            <h2>Production Process</h2>
            <p>
              Watch how we transform coconut waste into premium bio products
            </p>
          </div>
          <div className="video-wrapper featured">
            <video controls>
              <source src={cocoVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Video Gallery Grid */}
      <section className="video-gallery">
        <div className="gallery-header">
          <h2>More Videos</h2>
          <div className="divider"></div>
        </div>

        <div className="gallery-grid">
          {/* Video Card 1 */}
          <div className="video-card">
            <div className="card-video-wrapper">
              <video controls>
                <source src={cocoVideo1} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="card-content">
              <h3></h3>
              <p>Learn about practical of charcoal </p>
            </div>
          </div>

          {/* Video Card 2 */}
          <div className="video-card">
            <div className="card-video-wrapper">
              <video controls>
                <source src={cocoVideo3} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="card-content">
              <h3>Charcoal Producation</h3>
              <p>
                Watch our premium charcoal production process              </p>
            </div>
          </div>

          {/* Video Card 3 */}
          <div className="video-card">
            <div className="card-video-wrapper">
              <video controls>
                <source src={charcoalVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="card-content">
              <h3>Charcoal Production</h3>
              <p>Watch our premium charcoal production process</p>
            </div>
          </div>

          {/* Video Card 4 */}
          <div className="video-card">
            <div className="card-video-wrapper">
              <video controls>
                <source src={cocoVideoFile} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="card-content">
              <h3>Coconut Processing</h3>
              <p>Explore our coconut processing and value-added products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      {/* <section className="video-cta">
        <div className="cta-content">
          <h2>Want to Learn More?</h2>
          <p>Get in touch with us to know more about our products and services</p>
          <a href="/contact" className="cta-button">Contact Us</a>
        </div>
      </section> */}
    </div>
  );
};

export default Videos;
