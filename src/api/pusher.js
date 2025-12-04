import Pusher from "pusher-js";

const pusher = new Pusher(import.meta.env.VITE_PUSHER_APP_KEY, {
    cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER || "mt1",
    wsHost: import.meta.env.VITE_PUSHER_HOST || "127.0.0.1",
    wsPort: parseInt(import.meta.env.VITE_PUSHER_PORT) || 8080, // <-- match Reverb
    forceTLS: false, // Reverb uses ws, not wss
    enabledTransports: ["ws"], // WebSocket only
});

export default pusher;
