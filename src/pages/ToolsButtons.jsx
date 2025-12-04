import { useEffect, useState } from "react";
import ClientApi from "../service/ClientApi.js";
import { API_URL } from "../api/ClientUrl.js";
import { toast } from "react-toastify";
import {useNavigate} from "react-router-dom";
import PopupConfirm from "../components/PopupAndToaster/PopupConfirm.jsx";

export function useToolsButtons() {
    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);

    const [title, setTitle] = useState("");
    const [quantity, setQuantity] = useState("");
    const [content, setContent] = useState("");
    const [images, setImage] = useState([]);
    const [categoryId, setCategoryId] = useState("");
    const [selectedId, setSelectedId] = useState(null);
    const [search, setSearch] = useState("");
    const [openPopup, setOpenPopup] = useState(false);
    const [user] = useState(JSON.parse(localStorage.getItem("user")));
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [price, setPrice] = useState("");


    /** View Details Popup */
    const handleViewDetails = (user) => {
        setCurrentUser(user);
        setIsPopupOpen(true);
    };
    const handleClosePopup = () => {
        setIsPopupOpen(false);
        setCurrentUser(null);
    };

    /** Fetch categories */
    async function fetchCategories() {
        try {
            const res = await ClientApi.get(API_URL.GET_CATEGORIES);
            setCategories(res.data || []);
        } catch (err) {
            console.error("Failed to fetch categories", err);
        }
    }

    /** Fetch posts */
    async function fetchPosts(p = 1) {
        try {
            setLoading(true);
            const res = await ClientApi.get(
                `${API_URL.GET_POSTS(p)}&search=${encodeURIComponent(search)}`
            );
            setPosts(res.data.data);
            setPagination(res.data);
        } catch (err) {
            toast.error("Failed to fetch posts");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    /** Create Post */
    async function createPost() {
        if (user.role !== "admin" && user.role !== "author")
            return toast.error("Only Authors Can Create Post");

        if (!title || !content || !categoryId || !images || !quantity || !price)
            return toast.error("All fields are required");

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("content", content);
            images.forEach((img) => formData.append("images[]", img));
            formData.append("category_id", categoryId);
            formData.append("quantity", quantity);
            formData.append("price", price);

            const res = await ClientApi.post(API_URL.CREATE_POST, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setPosts((prev) => [res.data.data, ...prev]);
            resetForm();
            fetchPosts(page);
            toast.success("Post Created Successfully!");
        } catch (err) {
            toast.error("Failed to create post");
            console.error(err);
        }
    }
    /** Edit Post */
    function editPost(id) {
        const post = posts.find((p) => p.id === id);
        if (!post) return toast.error("Post not found");

        setSelectedId(id);
        setTitle(post.title);
        setContent(post.content);
        setCategoryId(post.category_id?.toString() || "");
        setQuantity(post.quantity?.toString() || "");
        setPrice(post.price?.toString() || "");

        if (post.images) {
            try {
                const parsedImages = Array.isArray(post.images)
                    ? post.images
                    : JSON.parse(post.images);

                setImage(parsedImages);
            } catch {
                setImage([]);
            }
        } else {
            setImage([]);
        }
    }

    /** Update Post */
    async function updatePost() {
        if (!selectedId) return toast.error("No Post Selected for Update");
        if (!title || !content || !categoryId || !price)
            return toast.error("All fields are required");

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

            const res = await ClientApi.post(
                API_URL.UPDATE_POST(selectedId),
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            setPosts((prev) =>
                prev.map((p) => (p.id === selectedId ? res.data.data : p))
            );
            resetForm();
            fetchPosts(page);
            toast.success("Post Updated Successfully!");
        } catch (err) {
            toast.error("Failed to Update Post");
            console.error(err.response?.data || err);
        }
    }

    /** Delete Post */
    function deletePost(id) {
        if (user.role !== "admin" && user.role !== "author")
            return toast.error("Unauthorized");

        setSelectedId(id);
        setOpenPopup(true);

    }

    async function handleConfirm() {
        try {
            await ClientApi.delete(API_URL.DELETE_POST(selectedId));
            setPosts((prev) => prev.filter((p) => p.id !== selectedId));
            toast.success("Post Deleted Successfully!");
            setOpenPopup(false);
            fetchPosts(page);
            navigate(-1);

        } catch (err) {
            toast.error("Failed to delete");
            console.error(err);
        }
    }
    function handleCancel() {
        setOpenPopup(false);
    }
    /** Reset form */
    function resetForm() {
        setSelectedId(null);
        setTitle("");
        setContent("");
        setImage([]);
        setCategoryId("");
        setQuantity("");
        setPrice("");
    }

    /** load on mount */
    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchPosts(page);
    }, [page, search]);


    return ({
        posts,
        pagination,
        page,
        setPage,
        search,
        setSearch,
        categories,
        loading,
        images,
        setImage,
        title,
        setTitle,
        content,
        setContent,
        quantity,
        setQuantity,
        categoryId,
        setCategoryId,
        selectedId,
        price,
        setPrice,
        user,

        fetchPosts,
        fetchCategories,
        createPost,
        updatePost,
        deletePost,
        editPost,
        handleConfirm,
        handleCancel,
        handleViewDetails,
        handleClosePopup,

        isPopupOpen,
        currentUser,
        openPopup,
        resetForm,
    });
}
