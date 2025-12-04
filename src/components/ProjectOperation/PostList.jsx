import React from "react";
import { useNavigate } from "react-router-dom";


function PostList({ posts, children }) {
    const navigate =useNavigate();

    if (!posts || posts.length === 0) return <p>No posts found.</p>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 cursor-pointer  " >
            {posts.map((post) => {
                let images = [];

                // Parse image JSON
                try {
                    images = Array.isArray(post.images)
                        ? post.images
                        : JSON.parse(post.images || "[]");
                } catch {
                    images = [];
                }

                return (
                    <div
                        key={post.id}
                          className="bg-white shadow-md rounded-xl p-4 border hover:scale-[1.02] transition hover:bg-blue-200 hover:text-white cursor-pointer"
                        onClick={() => navigate(`/product_details/${post.id}`)}
                    >
                        {/* Title */}
                        <h2 className="text-xl font-semibold mb-2 line-clamp-2">
                            {post.title}
                        </h2>
                        {/* ONE IMAGE ONLY */}
                        <div className="m-2 w-80 rounded-2xl mt-2">
                            {images.length > 0 ? (
                                <img
                                    src={`http://localhost:8000/storage/${images[0]}`}
                                    alt={post.title}
                                    className="w-full h-40 object-cover rounded-lg"
                                />
                            ) : (
                                <p className="text-gray-500">No Image</p>
                            )}
                        </div>
                        {/* Content */}
                        <p className="text-gray-700 mb-2 line-clamp-1 ">{post.content}</p>
                        {/* Meta Info */}
                        <div >
                            <p  ><strong>Category:</strong> {post.category?.name || "-"}</p>
                            <p><strong>Author:</strong> {post.user?.name || "-"}</p>
                            <p><strong>Available:</strong> {post.quantity}</p>
                            <p><strong>Price:</strong> ₹{post.price}</p>
                        </div>
                        {/* Actions */}
                        <div>{children ? children(post) : null}</div>
                    </div>
                );
            })}
        </div>
    );
}
export default PostList;

