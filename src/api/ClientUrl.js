    export const CLIENT_URL = "http://127.0.0.1:8000/api";

    export const API_URL = {
        GET_POSTS: (page = 1) => `/posts?page=${page}`,
        GET_POST: (id) => `/posts/${id}`,
        CREATE_POST: "/posts",
        GET_USER:"/login",
        LOGOUT: "/logout",
        GET_CATEGORIES:"/categories",
        UPDATE_POST: (id) => `/posts/${id}`,
        DELETE_POST: (id) => `/posts/${id}`,
        UPDATE_PROFILE_IMAGE: "/profile/update-image",
        SEND_CHAT_MESSAGE: "/send_message",
        // Stripe
        CREATE_PAYMENT_INTENT: "/create-payment-intent",
        //Likes
        LIKE_POST: (id) => `/posts/like/${id}`,
        UNLIKE_POST:"/posts/unlike/${id}",
        //Ratting
        RATE_POST: (id) => `/posts/rate/${id}`,
        //Adding Cart Functionality
        ADD_TO_CART: (id) => `/cart/add/${id}`,
        REMOVE_FROM_CART: (id) => `/cart/remove/${id}`,
        GET_CART_POSTS: "/cart/posts/",
        UPDATE_CART_QUANTITY: (id) => `/cart/update/${id}`,

        //payment success mail
        PAYMENT_SUCCESS_MAIL: "/payment/success",
    };
