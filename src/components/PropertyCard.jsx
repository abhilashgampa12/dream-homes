function PropertyCard({ title, price, location }) {
  return (
    <div className="property-card">
      <h3>{title}</h3>
      <h4>{price}</h4>
      <p>{location}</p>

      <button>View Details</button>
    </div>
  );
}

export default PropertyCard;