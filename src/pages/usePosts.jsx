import {useState,useEffect} from "react";
import ClientApi from "../service/ClientApi.js";
import { API_URL } from "../api/ClientUrl.js";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";

export function usePosts(){
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [openRatingPopup, setOpenRatingPopup] = useState(false);
    const [selectedPostId, setSelectedPostId] = useState(null);
    const [rating,setRating]=useState("")
    const [note,setNote]=useState("");
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");


    async function fetchPosts(p = 1) {
        try {
            const res = await ClientApi.get(
                `${API_URL.GET_POSTS(p)}&search=${encodeURIComponent(search)}`
            );
            setPosts(res.data.data);
            setPagination(res.data);
        } catch (err) {
            toast.error("Failed to fetch posts");
            console.error(err);
        }
    }
    //add to cart
    async function addToCart(post) {
        try {
            const res = await ClientApi.post(API_URL.ADD_TO_CART(post.id), {
                post_id: post.id,
                quantity: 1
            });
            toast.success(`Added to cart successfully!`);
            navigate("/cart-posts");

        } catch (error) {
            console.error(error);
            toast.info("No available stock for this item");
        }
    }

    //Add likes
    function handleLike(id) {
        try {
            ClientApi.post(API_URL.LIKE_POST(id));
            setPosts((prevPosts) =>
                prevPosts.map((post) =>
                    post.id === id ?
                        {
                            ...post,
                            likes: post.liked ? post.likes - 1 : post.likes + 1,
                            liked: !post.liked // <-- This is crucial
                        } :
                        post
                )
            );
        } catch (err) {
            toast.error("Failed to like the post");
            console.error(err);
        }
    }
    //rating
    async  function handleRatingOpen(postId) {
        setSelectedPostId(postId);
        setRating(null);        // reset previous selection
        setOpenRatingPopup(true);

        await fetchUserRating(postId);
    }
    function handleRatingCancel() {
        setOpenRatingPopup(false);
        setSelectedPostId(null);
        setRating(null);
    }
    async function handleRatingConfirm() {
        if (!selectedPostId) return;
        if (!rating) {
            alert("Please select a rating (1–5).");
            return;
        }
        const originalPost = posts.find(p => p.id === selectedPostId);
        setPosts(prev =>
            prev.map(p =>
                p.id === selectedPostId
                    ? {
                        ...p,
                        ratings: [...(p.ratings || []), rating],
                        average_rating: calculateAverageRating([...(p.ratings || []), rating]),
                    }
                    : p
            )
        );
        setOpenRatingPopup(false);
        try {
            await ClientApi.post(API_URL.RATE_POST(selectedPostId), {
                rating: rating,
                note: note
            });
            toast.success(`Thanks ${user.name} for ratting`)
        } catch (err) {
            setPosts(prev => prev.map(p => (p.id === selectedPostId ? originalPost : p)));
            toast.error("Failed to submit rating");
            console.error(err);
        } finally {
            setSelectedPostId(null);
            setRating(null);
            setNote("");
        }
    }
    function calculateAverageRating(ratings) {
        if (!ratings || ratings.length === 0) return 0;
        const sum = ratings.reduce((a, b) => a + b, 0);
        return Math.round((sum / ratings.length) * 10) / 10; // 1 decimal
    }
    async function fetchUserRating(postId) {
        try {
            const res = await ClientApi.get(`/posts/${postId}/my-rating`);
            setRating(res.data.rating);
            setNote(res.data.notes);
        } catch (err) {
            console.error("Failed to fetch user rating", err);
            setRating(null);
            setNote("");
        }
    }
    useEffect(() => {
        fetchPosts(page);
    }, [page, search]);
    return(
        {
            posts,
            pagination,
            page,
            setPage,
            search,
            setSearch,
            addToCart,
            handleLike,
            handleRatingOpen,
            handleRatingConfirm,
            handleRatingCancel,
            openRatingPopup,
            note,
            setNote,
            rating,
            setRating,
        }

    );
}
