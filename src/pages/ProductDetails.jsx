import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ClientApi from "../service/ClientApi.js";
import { API_URL } from "../api/ClientUrl.js";
import { usePosts } from "./usePosts.jsx";
import RatingPopup from "../components/PopupAndToaster/RattingPopup.jsx";
import { useToolsButtons } from "./ToolsButtons.jsx";
import PopupConfirm from "../components/PopupAndToaster/PopupConfirm.jsx";
import EditPostPopup from "../components/PopupAndToaster/editPost.jsx";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [images, setImages] = useState([]);
    const [index, setIndex] = useState(0);

    const {
        addToCart,
        handleLike,
        handleRatingOpen,
        openRatingPopup,
        rating,
        setRating,
        note,
        setNote,
        handleRatingConfirm,
        handleRatingCancel,
    } = usePosts();

    const {
        deletePost,
        openPopup,
        handleConfirm,
        handleCancel,
        categories,
        fetchPosts,
    } = useToolsButtons();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [currentPost, setCurrentPost] = useState(null);

    function openEdit(selectedPost) {
        setCurrentPost(selectedPost);
        setIsEditOpen(true);
    }

    function handleUpdate(updatedPost) {
        setPost(updatedPost);
        fetchPosts();
        setIsEditOpen(false);
    }

    useEffect(() => {
        async function fetchPost() {
            try {
                const res = await ClientApi.get(API_URL.GET_POST(id));
                const data = res.data.data;

                setPost(data);
                const imgs = Array.isArray(data.images)
                    ? data.images
                    : JSON.parse(data.images || "[]");

                setImages(imgs);
            } catch (err) {
                console.error("Failed to fetch post", err);
            }
        }

        fetchPost();
    }, [id]);

    if (!post) return <p>Loading post...</p>;

    const handleLocalLike = () => {
        handleLike(post.id);
        setPost((prev) => ({ ...prev, liked: !prev.liked }));
    };

    const nextImage = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className="max-w-5xl mx-auto p-6">

            {/* Back */}
            <button
                onClick={() => navigate(-1)}
                className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
                ← Back
            </button>

            {/* FLEX WRAPPER */}
            <div className="flex flex-col md:flex-row gap-8">

                {/* LEFT - Images */}
                <div className="w-full md:w-1/2 flex flex-col items-center ">
                    {images.length > 0 ? (
                        <div className="flex items-center gap-3">
                            <button
                                onClick={prevImage}
                                className="text-2xl hover:bg-gray-200 rounded-full px-2"
                            >
                                ❮
                            </button>

                            <img
                                src={`http://localhost:8000/storage/${images[index]}`}
                                alt="post"
                                className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-lg border"
                            />

                            <button
                                onClick={nextImage}
                                className="text-2xl hover:bg-gray-200 rounded-full px-2"
                            >
                                ❯
                            </button>
                        </div>
                    ) : (
                        <p>No Images</p>
                    )}
                </div>

                {/* RIGHT - Content */}
                <div className="w-full md:w-1/2">

                    {/* Title */}
                    <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

                    {/* Body */}
                    <div className=" bg-gray-100 space-y-3 mb-6">
                        <p>{post.content}</p>
                        <p><strong>Category:</strong> {post.category?.name || "-"}</p>
                        <p><strong>Author:</strong> {post.user?.name || "-"}</p>
                        <p><strong>Available:</strong> {post.quantity}</p>
                        <p><strong>Price:</strong> ₹{post.price}</p>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3">
                        {user.role === "user" && (
                            <>
                                <button
                                    onClick={() => addToCart(post)}
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    🛒 Add to Cart
                                </button>

                                <button
                                    onClick={handleLocalLike}
                                    className="px-4 py-2 bg-red-200 rounded hover:bg-red-300"
                                >
                                    {post.liked ? "❤️" : "👍"}
                                </button>

                                <button
                                    onClick={() => handleRatingOpen(post.id)}
                                    className="px-3 py-2 bg-yellow-200 rounded hover:bg-yellow-300"
                                >
                                    ⭐ Rate
                                </button>
                            </>
                        )}

                        {(user.role === "admin" || user.role === "author") && (
                            <>
                                <button
                                    className="border px-3 py-2 rounded hover:bg-blue-200"
                                    onClick={() => openEdit(post)}
                                >
                                    ✏️ Edit
                                </button>

                                <button
                                    className="border px-3 py-2 rounded hover:bg-red-300"
                                    onClick={() => deletePost(post.id)}
                                >
                                    🗑️ Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Popups */}
            <RatingPopup
                open={openRatingPopup}
                message="Rate this post"
                rating={rating}
                setRating={setRating}
                note={note}
                setNote={setNote}
                onConfirm={handleRatingConfirm}
                onCancel={handleRatingCancel}
            />

            <PopupConfirm
                open={openPopup}
                message="Are you sure you want to delete this post?"
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />

            {isEditOpen && currentPost && (
                <EditPostPopup
                    open={isEditOpen}
                    onClose={() => setIsEditOpen(false)}
                    postData={currentPost}
                    categories={categories}
                    onUpdate={handleUpdate}
                />
            )}
        </div>
    );
}

export default ProductDetails;
