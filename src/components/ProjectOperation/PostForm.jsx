
const PostForm = ({
                      title,
                      setTitle,
                      content,
                      setContent,
                      images,
                      setImage,// This setter should accept a file object
                      categoryId,
                      setCategoryId,
                      categories,
                      selectedId,
                      price,          // ← ADD THIS
                      setPrice,
                      quantity,
                      setQuantity,
                      createPost,
                      updatePost,
                      resetForm,
                      user
                  }) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedId) {
            updatePost();
        } else {
            createPost();
        }
    };

    if (!user) {
        return <p>Loading user data...</p>;
    }

    return (
        (user.role === "admin" || user.role === "author") && (
            <form onSubmit={handleSubmit}  className="max-w-20xl mx-auto p-6"
            >
                {/* CARD */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-8">

                    {/* HEADER */}
                    <div className="flex items-center justify-between pb-4 border-b">
                        <h3 className="text-3xl font-semibold text-gray-900">
                            {selectedId ? "Edit Post" : "Create Post"}
                        </h3>

                        <span className="text-sm px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                {selectedId ? "Editing" : "New Entry"}
            </span>
                    </div>

                    {/* TITLE */}
                    <div className="space-y-2">
                        <label className="text-gray-700 font-medium">Title</label>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white
                           transition"
                            placeholder="Enter post title..."
                        />
                    </div>

                    {/* CONTENT */}
                    <div className="space-y-2">
                        <label className="text-gray-700 font-medium">Content</label>
                        <textarea
                            value={content}
                            rows="5"
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white
                           transition"
                            placeholder="Write your description..."
                        />
                    </div>

                    {/* IMAGE UPLOAD BOX CARD */}
                    <div className="space-y-3">
                        <label className="text-gray-700 font-medium">Images</label>

                        {/* CLICKABLE DROPZONE */}
                        <div
                            onClick={() => document.getElementById("uploadBox").click()}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                                e.preventDefault();
                                const droppedFiles = Array.from(e.dataTransfer.files);
                                setImage((prev) => [...prev, ...droppedFiles]);
                            }}
                            className="
            w-full border-2 border-dashed border-gray-300 rounded-xl bg-gray-50
            p-6 flex flex-col items-center justify-center text-center cursor-pointer
            hover:bg-gray-100 transition
        "
                        >
                            <input
                                id="uploadBox"
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(e) => {
                                    const filesArray = Array.from(e.target.files);
                                    setImage((prev) => [...prev, ...filesArray]);
                                }}
                                className="hidden"
                            />

                            <div className="text-gray-500 text-sm">
                                Click anywhere to upload or drag & drop
                            </div>
                            <div className="text-gray-400 text-xs">
                                PNG, JPG (max 5MB)
                            </div>
                        </div>

                        {/* PREVIEW IMAGES */}
                        {Array.isArray(images) && images.length > 0 && (
                            <div className="grid grid-cols-4 gap-4">
                                {images.map((img, idx) => (
                                    <div key={idx} className="relative group">
                                        <img
                                            src={
                                                img instanceof File
                                                    ? URL.createObjectURL(img)
                                                    : `http://localhost:8000/storage/${img}`
                                            }
                                            className="w-full h-24 object-cover rounded-xl shadow-sm"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setImage((prev) =>
                                                    prev.filter((_, i) => i !== idx)
                                                )
                                            }
                                            className="absolute top-1 right-1 bg-black/60 text-white text-xs
                                           rounded-full w-6 h-6 flex items-center justify-center
                                           opacity-0 group-hover:opacity-100 transition"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* GRID FIELDS */}
                    <div className="grid grid-cols-2 gap-6">

                        {/* Category */}
                        <div className="space-y-2">
                            <label className="text-gray-700 font-medium">Category</label>
                            <select
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            >
                                <option value="">Select category</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Price */}
                        <div className="space-y-2">
                            <label className="text-gray-700 font-medium">Price</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                placeholder="0.00"
                            />
                        </div>

                        {/* Quantity */}
                        <div className="space-y-2">
                            <label className="text-gray-700 font-medium">Quantity</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl
                               focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                placeholder="0"
                            />
                        </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex justify-end pt-4 gap-4">
                        {selectedId && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-5 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
                            >
                                Cancel
                            </button>
                        )}

                        <button
                            type="submit"
                            className="px-6 py-2 rounded-xl bg-blue-600 text-white shadow-md hover:bg-blue-700 transition"
                        >
                            {selectedId ? "Update" : "Create"}
                        </button>
                    </div>
                </div>
            </form>
        )
    );
};

export default PostForm;
