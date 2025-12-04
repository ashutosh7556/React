import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import ClientApi from "../../service/ClientApi.js";
import { API_URL } from "../../api/ClientUrl.js";
import "../../StyleSheets/PaymentCard.css";
import { toast } from "react-toastify";

function PaymentPopup({ open, selectedProduct, price, onClose, onPaymentSuccess }) {
    const stripe = useStripe();
    const elements = useElements();

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    if (!open) return null;

    const handlePayment = async (e) => {
        e.preventDefault();
        setErrorMsg("");

        if (!stripe || !elements) {
            setErrorMsg("Stripe is loading...");
            return;
        }

        setLoading(true);

        try {
            // 1️⃣ CREATE PAYMENT INTENT
            const res = await ClientApi.post(API_URL.CREATE_PAYMENT_INTENT, {
                post_ids: selectedProduct.post_ids,
                total_amount: selectedProduct.totalAmount,
            });

            const clientSecret = res.data.clientSecret;

            // 2️⃣ CONFIRM PAYMENT (ONLY ONCE)
            const card = elements.getElement(CardElement);

            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: { card },
            });

            if (result.error) {
                setErrorMsg(result.error.message);
                toast.error(result.error.message);
                setLoading(false);
                return;
            }

            // 3️⃣ SUCCESS → NOTIFY BACKEND
            if (result.paymentIntent.status === "succeeded") {
                toast.success("Payment succeeded!");

                await onPaymentSuccess(result.paymentIntent); // 🔥 IMPORTANT
                onClose();
            }

        } catch (err) {
            const msg = err?.response?.data?.message || err.message;
            console.error("🔥 Backend Error:", msg);
            setErrorMsg(msg);
        }
        setLoading(false);
    };

    return (
        <div className="popup-overlay">
            <div className="popup-box">
                <button className="popup-close-btn" onClick={onClose}>×</button>

                <h3>Pay ₹{price}</h3>

                <form onSubmit={handlePayment}>
                    <div style={{ padding: 10, border: "1px solid #ccc", borderRadius: 8 }}>
                        <CardElement />
                    </div>

                    {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

                    <button type="submit" disabled={loading || !stripe}>
                        {loading ? "Processing..." : "Pay Now"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default PaymentPopup;
