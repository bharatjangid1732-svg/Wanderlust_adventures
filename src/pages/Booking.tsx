import { useParams } from "react-router-dom";
import { destinations } from "../data/destinations";
import Map from "../components/Map";
import { useState } from "react";
import CheckoutButton from "../components/CheckoutButton";


export default function Booking() {

  const { id } = useParams();
  const destination = destinations.find((d) => d.id === id);

  if (!destination) return <div>Destination not found</div>;

  const [guests, setGuests] = useState(1);
  const total = guests * destination.price;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">{destination.name}</h1>

      <Map
        lat={destination.lat}
        lng={destination.lng}
        name={destination.name}
      />

      <input
        type="number"
        value={guests}
        min={1}
        onChange={(e) => setGuests(Number(e.target.value))}
        className="border p-2"
      />

      <p>Total: ₹{total}</p>

      <CheckoutButton amount={total} />
    </div>
  );
}