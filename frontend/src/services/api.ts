import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
});


api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


export const login = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });

    return res.data.token;
};

export const getPosts = async () => {
    const res = await api.get("/posts");
    return res.data;
};

export const createPost = async (mensaje: string) => {
    const res = await api.post("/posts", { mensaje });
    return res.data;
};

export const getProfile = async () => {
    const res = await api.get("/users/profile");
    return res.data;
};


export const likePost = async (postId: number) => {
    const res = await api.post(`/posts/${postId}/like`);
    return res.data;
};


export const unlikePost = async (postId: number) => {
    const res = await api.delete(`/posts/${postId}/like`);
    return res.data;
};

export default api;
