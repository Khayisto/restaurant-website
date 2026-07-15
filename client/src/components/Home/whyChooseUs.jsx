import "../../styles/WhyChooseUs.css";
import whyChooseUs from "../../data/WhyChooseUs";

function WhyChooseUs() {
  return (
    <section className="why-section">

      <h2>Why Choose The Invited Chef?</h2>

      <p className="why-subtitle">
        We don't just prepare food—we create memorable dining experiences for every occasion.
      </p>

      <div className="why-grid">

        {whyChooseUs.map((item) => (

          <div className="why-card" key={item.id}>

            <div className="why-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;