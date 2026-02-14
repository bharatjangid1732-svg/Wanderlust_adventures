import { Link } from "react-router-dom";
import { destinations } from "../data/destinations";

export default function Destinations() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Destinations</h1>

      {destinations.map((d) => (
        <Link
          key={d.id}
          to={`/destination/${d.id}`}
          className="block border p-4 rounded"
        >
          {d.name} – ₹{d.price}
        </Link>
      ))}
    </div>
  );
}
