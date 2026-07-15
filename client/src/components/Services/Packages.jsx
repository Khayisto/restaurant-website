import "../../styles/Packages.css";
import {
  packageOne,
  packageTwo,
  packageIncludes,
} from "../../data/packages";

function Packages() {
  return (
    <section className="packages" id="packages">

      <h2>Catering Packages</h2>

      <div className="package-container">

        <div className="package-card">

          <h3>Package 1</h3>

          {packageOne.map((item, index) => (
            <p key={index}>
              {item.guests} Guests
              <span>{item.price}</span>
            </p>
          ))}

          <strong>Client provides groceries</strong>

        </div>

        <div className="package-card">

          <h3>Package 2</h3>

          {packageTwo.map((item, index) => (
            <p key={index}>
              {item.guests} Guests
              <span>{item.price}</span>
            </p>
          ))}

          <strong>We buy all groceries</strong>

        </div>

        <div className="package-card">

          <h3>Package Includes</h3>

          <ul>

            {packageIncludes.map((item, index) => (
              <li key={index}>{item}</li>
            ))}

          </ul>

          <strong>
            50% Deposit Secures Your Booking
          </strong>

        </div>

      </div>

    </section>
  );
}

export default Packages;