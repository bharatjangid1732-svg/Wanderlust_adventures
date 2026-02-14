import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe("pk_test_your_public_key");

export default function StripeWrapper({ children }: any) {
  return <Elements stripe={stripePromise}>{children}</Elements>;
}
