import { useEffect, useState, useRef } from "react";
import ClientApi from "../service/ClientApi.js";
import pusher from "../api/pusher.js";
import { API_URL } from "../api/ClientUrl.js";
import { toast } from "react-toastify";

export default function Users() {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const messagesEndRef = useRef(null);

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        async function fetchMessages() {
            try {
                const res = await ClientApi.get("/messages");
                setMessages(res.data);
            } catch (err) {
                console.error("Failed to fetch messages:", err);
            }
        }
        fetchMessages();

        pusher.connection.bind("connected", () => {
            console.log("✅ Pusher CONNECTED to WebSockets!");
        });

        pusher.connection.bind("error", (err) => {
            console.error("❌ Pusher connection ERROR:", err);
        });

        const channel = pusher.subscribe("chat");
        channel.bind("MessageSent", (data) => {
            // FIX: Use a functional update to check for duplicates before adding
            setMessages(prev => {
                // Check if a message with this ID already exists
                const isDuplicate = prev.some(message => message.id === data.id);

                if (!isDuplicate) {
                    return [...prev, data];
                }
                // If it is a duplicate, return the previous state unchanged
                return prev;
            });
        });


        return () => {
            channel.unbind_all();
            pusher.unsubscribe("chat");
        };
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    async function sendMessage() {
        if (!text.trim()) return toast.error("Cannot send empty message");
        try {
            const res = await ClientApi.post(API_URL.SEND_CHAT_MESSAGE, { text });
            setText("");
            toast.success("Message sent!");

        } catch (err) {
            console.error("Send message failed:", err.response?.data || err);
            toast.error("Failed to send message");
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl flex flex-col h-[600px] overflow-hidden">
            {/* TOP BAR */}
            <div className="flex items-center gap-3 border-b p-4 bg-gray-50">
                <img
                    src=""
                    className="w-10 h-10 rounded-full object-cover border"
                    alt="user"
                />

                <div className="flex flex-col">
                    <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
                    <p className="text-xs text-green-600 flex items-center gap-1">
                        <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                        Online
                    </p>
                </div>
            </div>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50 to-white">
                {messages.map((m) => {
                    const isMe = m.user === "Me";
                    const username = m.user;
                    return (
                        <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                            <div
                                className={`px-4 py-2 rounded-2xl max-w-[70%] shadow-sm 
              ${isMe
                                    ? "bg-emerald-500 text-white rounded-br-none"
                                    : "bg-white text-gray-700 border rounded-bl-none"} `}
                            >
                                <p className="text-xs opacity-80 font-semibold mb-1">{username}</p>
                                <p>{m.text}</p>
                                <p className="text-[10px] opacity-70 mt-1 text-right">{new Date().toLocaleTimeString().slice(0,5)}</p>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* INPUT BAR */}
            <div className="border-t bg-white p-3 flex items-center gap-2">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 p-3 rounded-2xl border bg-gray-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />

                <button
                    onClick={sendMessage}
                    className="px-5 py-3 rounded-2xl bg-emerald-500 text-white shadow hover:bg-emerald-600 transition"
                >
                    Send
                </button>
            </div>
        </div>

    );
}
