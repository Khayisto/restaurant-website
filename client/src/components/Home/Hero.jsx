import "../../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-tagline">
          Every Meal Is An Invitation
        </p>

        <h1>
          THE INVITED CHEF
        </h1>

        <p className="hero-description">
          Premium catering for weddings,
          corporate functions,
          birthdays,
          baby showers,
          braais and private celebrations.
        </p>

        <div className="hero-buttons">

          <a href="#contact" className="primary-btn">
            Book Now
          </a>

          <a href="#packages" className="secondary-btn">
            View Packages
          </a>

        </div>

      </div>

      <div className="scroll-indicator">
        ↓ Scroll
      </div>

    </section>
  );
}

export default Hero;