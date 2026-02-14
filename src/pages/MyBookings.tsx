import { useEffect, useState } from "react";

type Booking = {
  _id: string;
  sessionId: string;
  userId: string;
  amount: number;
  email: string;
  createdAt: string;
};

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      setLoading(false);
      return;
    }

    fetch(`http://localhost:5000/bookings/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-10">Loading bookings...</div>;
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {bookings.length === 0 && <p>No bookings found.</p>}

      <div className="space-y-4">
        {bookings.map((b) => (
          <div key={b._id} className="border p-4 rounded shadow">
            <p><strong>Booking ID:</strong> {b.sessionId}</p>
            <p><strong>Amount:</strong> ₹{b.amount}</p>
            <p><strong>Email:</strong> {b.email}</p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(b.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
