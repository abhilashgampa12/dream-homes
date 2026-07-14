import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [properties, setProperties] = useState([]);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  // Fetch all properties
  const fetchProperties = async () => {
    try {
      const res = await axios.get("https://backend-pu5m.onrender.com/properties");
      setProperties(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Add property
  const addProperty = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://backend-pu5m.onrender.com/properties", {
        title,
        price,
        location,
      });

      setTitle("");
      setPrice("");
      setLocation("");

      fetchProperties();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete property
  const deleteProperty = async (id) => {
    try {
      await axios.delete(`https://backend-pu5m.onrender.com/properties/${id}`);
      fetchProperties();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="App">
      <h1>🏡 Dream Homes</h1>

      <form onSubmit={addProperty}>
        <input
          type="text"
          placeholder="Property Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Add Property</button>
      </form>

      <hr />

      {properties.map((property) => (
        <div
          key={property._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>{property.title}</h2>

          <p>
            <strong>Price:</strong> ₹{property.price}
          </p>

          <p>
            <strong>Location:</strong> {property.location}
          </p>

          <button
            onClick={() => deleteProperty(property._id)}
            style={{
              backgroundColor: "red",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;