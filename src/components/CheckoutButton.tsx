type Props = {
  amount: number;
};

export default function CheckoutButton({ amount }: Props) {

  const handleCheckout = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const res = await fetch("http://localhost:5000/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          userId,
        }),
      });

      const data = await res.json();

      // Redirect to Stripe checkout page
      window.location.href = data.url;
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      className="bg-black text-white px-6 py-2 rounded"
    >
      Pay ₹{amount}
    </button>
  );
}
