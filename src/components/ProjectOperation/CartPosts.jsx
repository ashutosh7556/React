import { useState, useEffect } from "react";
import PaymentPopup from "../PopupAndToaster/PaymentPopup.jsx";
import StripeProvider from "../../api/Stripe.jsx";
import ClientApi from "../../service/ClientApi.js";
import { API_URL } from "../../api/ClientUrl.js";
import DataTable from "react-data-table-component";
import { toast } from "react-toastify";

function CartPosts() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isPayOpen, setIsPayOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetchCartItems();
    }, []);

    const fetchCartItems = async () => {
        try {
            const res = await ClientApi.get(API_URL.GET_CART_POSTS);
            setCartItems(res.data.cart.items || []);
        } catch (err) {
            console.error("Error fetching cart:", err);
        }
    };
    const handleClosePay = () => {
        setIsPayOpen(false);
        setSelectedProduct(null);
    };

    // ⭐ PAY FULL CART TOTAL
    const handlePay = () => {
        const totalAmount = cartItems.reduce(
            (sum, item) => sum + item.total_price,
            0
        );
        const postIds = cartItems.map(item => item.post_id);
        setSelectedProduct({
            totalAmount,
            post_ids:postIds   // ✔ send array
        });
        //remove data from cart after payment success
        setIsPayOpen(true);
    };
    const handlePaymentSuccess = async (paymentIntent) => {
        try {
            console.log("Sending payment success to backend:", paymentIntent.id);

            // Send cart items along with payment intent ID
            const response = await ClientApi.post("/payment/success", {
                payment_intent_id: paymentIntent.id,
                 items: cartItems.map(item => ({
                    title: item.title,
                    quantity: item.quantity,
                    total_price: item.total_price
                }))
            });
            console.log("Payment success response:", response.data);
            toast.success("Payment successful! Email sent to buyer and seller.");
        } catch (error) {
            console.error("Payment success error:", error);
            toast.error("Something went wrong while confirming payment.");
        }
    };


    const removeItem = async (postId) => {
        try {
            await ClientApi.delete(`/cart/remove/${postId}`);
            setCartItems((prev) => prev.filter((item) => item.post_id !== postId));
        } catch (err) {
            console.error("Error removing item:", err);
        }
    };

    const QuantityChange = async (postId, delta) => {
        try {
            const res = await ClientApi.put(
                `/cart/update/${postId}`,
                { quantity: delta },
                { headers: { "Content-Type": "application/json" } }
            );
            setCartItems(res.data.cart.items);

            const updatedItem = res.data.cart.items.find((item) => item.post_id === postId);
            if (updatedItem && updatedItem.quantity === updatedItem.max_quantity && delta > 0) {
                toast.info("You've reached the maximum available quantity for this item.");
            }
        } catch (err) {
            console.error("Error updating quantity:", err);
        }
    };

    // ⭐ DATA TABLE COLUMNS
    const columns = [
        { name: "Title", selector: (row) => row.title, sortable: true },
        { name: "Price", selector: (row) => `₹${row.total_price}`, sortable: true },
        { name: "Quantity", selector: (row) => row.quantity, sortable: true },
        {
            name: "Created",
            selector: (row) => row.created_at ? new Date(row.created_at).toLocaleString() : "-",
            sortable: true
        },
        {
            name: "Updated",
            selector: (row) => row.updated_at ? new Date(row.updated_at).toLocaleString() : "-",
            sortable: true
        },
        {
            name: "Actions",
            cell: (row) => (
                <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => QuantityChange(row.post_id, -1)}>-</button>
                    <span>{row.quantity}</span>
                    <button onClick={() => QuantityChange(row.post_id, +1)}>+</button>

                    <button onClick={() => removeItem(row.post_id)}>🗑️</button>
                </div>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
        },
    ];

    return (
        <div className="content-area">
            <h2>Your Cart</h2>

            {cartItems.length === 0 ? (
                <p>No items in cart.</p>
            ) : (
                <>
                    <DataTable
                        columns={columns}
                        data={cartItems}
                        pagination
                        highlightOnHover
                        striped
                        dense
                    />

                    {/* ⭐ PAY BUTTON AT BOTTOM */}
                    <div style={{ textAlign: "right", marginTop: "20px" }}>
                        <button
                            onClick={handlePay}
                            style={{
                                padding: "12px 25px",
                                backgroundColor: "#28a745",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                fontSize: "18px",
                                cursor: "pointer",
                            }}
                        >
                            Pay Now
                        </button>
                    </div>
                </>
            )}

            {/* Payment Popup */}
            <StripeProvider>
                <PaymentPopup
                    open={isPayOpen}
                    price={selectedProduct?.totalAmount}
                    onClose={handleClosePay}
                    selectedProduct={selectedProduct}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            </StripeProvider>
        </div>
    );
}

export default CartPosts;
