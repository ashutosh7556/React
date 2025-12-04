import PostList from "../components/ProjectOperation/PostList.jsx";
import {usePosts} from "./usePosts.jsx";
import React, {useState} from "react";
import AllPosts from "./AllPosts.jsx";
import {useNavigate} from "react-router-dom";

function Dashboard() {
    const [loading] = useState(false);
    const [showAllPosts, setShowAllPosts] = useState(false); // For "View More" modal
    const navigate=useNavigate()

    const { posts, search, pagination, setSearch, page, setPage } = usePosts();

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    // Show only first 3 posts for dashboard
    const postsToShow = posts.slice(0, 3);

    return (
        <div className="dashboard-container">
            <div className="CardContainer">
                <input
                    type="text"
                    placeholder="Search posts..."
                    value={search}
                    className="bg-green-300 mb-4 p-2 rounded-2xl w-full focus:outline-none"
                    onChange={(e) => setSearch(e.target.value)}
                />
                {/* POSTS LIST (only first 3 posts) */}
                <PostList
                    posts={postsToShow}
                    pagination={pagination}
                    page={page}
                    setPage={setPage}
                />
                {posts.length > 3 && (
                    <div className="flex justify-end mt-4">
                        <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                            onClick={() => navigate("/all_posts")}  >
                            View More
                        </button>
                    </div>
                )}
                {/* VIEW ALL POSTS MODAL */}
                {showAllPosts && (
                    <AllPosts
                        posts={posts}
                        onClose={() => setShowAllPosts(false)}
                    />
                )}
            </div>
        </div>
    );
}

export default Dashboard;
