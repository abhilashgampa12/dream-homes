import PropertyCard from "./PropertyCard";

function Properties() {
  return (
    <section className="properties">

      <h2>Featured Properties</h2>

      <div className="property-container">

        <PropertyCard
          title="Luxury Villa"
          price="₹1.2 Crore"
          location="Hyderabad"
        />

        <PropertyCard
          title="Modern Apartment"
          price="₹75 Lakhs"
          location="Hyderabad"
        />

        <PropertyCard
          title="Residential Plot"
          price="₹45 Lakhs"
          location="Hyderabad"
        />

      </div>

    </section>
  );
}

export default Properties;