import PostList from "./PostList";
import PostForm from "./PostForm.jsx";
import "../../StyleSheets/PostOperation.css";
import PopupConfirm from "../PopupAndToaster/PopupConfirm.jsx";
import ViewPosts from "../PopupAndToaster/ViewPosts.jsx";
import {useToolsButtons} from "../../pages/ToolsButtons.jsx";

function  PostOperation() {

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const{
           posts,
            pagination,
            page,
            setPage,
            search,
            setSearch,
            handleConfirm,
            handleCancel,
            deletePost,
            updatePost,
            fetchCategories,
            setLoading,
            editPost,
            createPost,
            handleViewDetails,
            handleClosePopup,
            isPopupOpen,
            currentUser,
            categories,
            loading,
            openPopup,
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
           resetForm,
            setImage,
           images,

    }=useToolsButtons();


    //Rating

    return (
        <div className="posts-container">

            {user.role !== "users" && (
                <h3 style={{ color: "darkblue" }}>Best Offer For You MR.{user.name}</h3>
            )}

            <PostForm
                title={title}
                setTitle={setTitle}
                content={content}
                setContent={setContent}
                categoryId={categoryId}
                setCategoryId={setCategoryId}
                categories={categories}
                selectedId={selectedId}
                createPost={createPost}
                updatePost={updatePost}
                resetForm={resetForm}
                setImage={setImage}
                images={images}
                user={user}
                price={price}
                setPrice={setPrice}
                quantity={quantity}
                setQuantity={setQuantity}
            />

            <input type="text"  placeholder="Search posts..."  value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ margin: "10px 0", padding: "5px", width: "300px" }}
            />


            <PostList
                posts={posts}
                pagination={pagination}
                setLoading={setLoading}
                loading={loading}
                page={page}
                setPage={setPage}
            >
                {(post) => (
                    <div className="flex gap-2  bg-amber-200 " >
                        {(user.role === "admin" || user.role === "author") && (
                            <>
                                <button onClick={() => editPost(post.id)}>✏️</button>
                                <button onClick={() => deletePost(post.id)}>🗑️</button>
                                <button onClick={() => handleViewDetails(post)}>👁</button>
                            </>
                        )}
                    </div>
                )}
            </PostList>
            <PopupConfirm
                open={openPopup}
                message="Are you sure you want to delete this post?"
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
            <ViewPosts
                open={isPopupOpen}
                userData={currentUser}
                onClose={handleClosePopup}
            />
        </div>
    );
}
export default PostOperation;
