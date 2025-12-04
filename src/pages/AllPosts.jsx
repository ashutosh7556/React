import React from "react";
import { usePosts } from "./usePosts.jsx";
import PostList from "../components/ProjectOperation/PostList.jsx";

function AllPosts() {
    const { posts, pagination, page, setPage } = usePosts();

    const postsToShow = posts; // All posts; slice for dashboard if needed

    return (
        <div className="text-sm text-gray-600 space-y-1 mb-3 "  >
            <h2 className="text-3xl  mb-6">Product:{postsToShow.length}</h2>

            {/* Display total posts */}
            {postsToShow.length === 0 ? (
                <p className="text-center mt-10">No posts available</p>
            ) : (
                <p className="text-center mt-4 font-medium">Total: {postsToShow.length}</p>
            )}
            {/* Optional PostList for pagination */}
            {postsToShow.length > 0 && (
                <PostList
                    posts={postsToShow}
                    pagination={pagination}
                    page={page}
                    setPage={setPage}
                />
            )}
        </div>
    );
}
export default AllPosts;
