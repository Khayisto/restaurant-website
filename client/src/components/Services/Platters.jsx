import "../../styles/Platters.css";
import platters from "../../data/platters";

function Platters() {

    return (

        <section className="platters" id="platters">

            <h2>Featured Platters</h2>

            <div className="platter-grid">

                {platters.map((platter) => (

                    <div className="platter-card" key={platter.id}>

                        <h3>{platter.name}</h3>

                        <p>{platter.description}</p>

                        <div className="prices">

                            {platter.prices.map((price, index) => (

                                <p key={index}>

                                    Serves {price.serves}

                                    <span>{price.price}</span>

                                </p>

                            ))}

                        </div>

                        <button>Order Now</button>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Platters;