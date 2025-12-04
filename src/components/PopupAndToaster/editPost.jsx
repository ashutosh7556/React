import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import ClientApi from "../../service/ClientApi.js";
import { API_URL } from "../../api/ClientUrl.js";
import {useNavigate} from "react-router-dom";

export default function EditPostPopup({
                                          open,
                                          onClose,
                                          postData,      // The post object to edit
                                          categories,    // List of categories
                                          onUpdate,      // Callback to trigger after successful update
                                      }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [images, setImages] = useState([]);
    const navigate=useNavigate();

    useEffect(() => {
        if (postData) {
            setTitle(postData.title || "");
            setContent(postData.content || "");
            setCategoryId(postData.category_id?.toString() || "");
            setQuantity(postData.quantity?.toString() || "");
            setPrice(postData.price?.toString() || "");
            if (postData.images) {
                try {
                    const parsedImages = Array.isArray(postData.images)
                        ? postData.images
                        : JSON.parse(postData.images);
                    setImages(parsedImages);
                } catch {
                    setImages([]);
                }
            } else {
                setImages([]);
            }
        }
    }, [postData]);

    if (!open) return null;

    // Handle file input changes
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setImages((prev) => [...prev, ...files]);
    };

    const handleRemoveImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleUpdate = async () => {
        if (!title || !content || !categoryId || !price) {
            return toast.error("All fields are required");
        }

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("content", content);
            formData.append("category_id", categoryId);
            formData.append("quantity", quantity);
            formData.append("price", price);

            const newFiles = images.filter((img) => img instanceof File);
            const existingImages = images.filter((img) => typeof img === "string");

            newFiles.forEach((file) => formData.append("new_images[]", file));
            formData.append("existing_images", JSON.stringify(existingImages));
            formData.append("_method", "PUT");

            const res = await ClientApi.post(API_URL.UPDATE_POST(postData.id), formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            toast.success("Post Updated Successfully!");
            onUpdate(res.data.data); // Pass updated post back to parent
            onClose(); // Close popup
            navigate(-1);
        } catch (err) {
            toast.error("Failed to Update Post");
            console.error(err.response?.data || err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-xl shadow-lg">
                <h2 className="text-xl font-bold mb-4">Edit Post</h2>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full mb-2 p-2 border rounded"
                />

                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full mb-2 p-2 border rounded"
                    rows={4}
                />

                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full mb-2 p-2 border rounded"
                >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                <input
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full mb-2 p-2 border rounded"
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full mb-2 p-2 border rounded"
                />

                <div className="mb-2">
                    <input type="file" multiple onChange={handleImageChange} />
                    <div className="flex gap-2 mt-2 flex-wrap">
                        {images.map((img, idx) => (
                            <div key={idx} className="relative">
                                {typeof img === "string" ? (
                                    <img
                                        src={`http://localhost:8000/storage/${img}`}
                                        alt={`img-${idx}`}
                                        className="w-20 h-20 object-cover rounded"
                                    />
                                ) : (
                                    <span className="block w-20 h-20 bg-gray-200 rounded flex items-center justify-center">
                                        {img.name}
                                    </span>
                                )}
                                <button
                                    onClick={() => handleRemoveImage(idx)}
                                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end gap-2 mt-4">
                    <button
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        onClick={handleUpdate}
                    >
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
}
