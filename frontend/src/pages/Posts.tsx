import { useEffect, useState } from "react";
import { getPosts, createPost, likePost, unlikePost } from "../services/api";
import Navbar from "../components/Navbar";

type User = {
    id: number;
    nombre: string;
    apellido: string;
    alias: string;
};

type Post = {
    id: number;
    mensaje: string;
    fecha: string;
    user: User;
    likes: number;
};

export default function Posts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [mensaje, setMensaje] = useState("");


    const fetchPosts = async () => {
        try {
            const data = await getPosts();
            setPosts(data);
        } catch (err) {
            console.error("Error al obtener posts:", err);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    // Crear nuevo post
    const handleCreatePost = async () => {
        if (!mensaje.trim()) return;

        try {
            const newPost = await createPost(mensaje);
            setPosts([newPost, ...posts]);
            setMensaje("");
        } catch (err) {
            console.error("Error al crear post:", err);
        }
    };


    const toggleLike = async (postId: number) => {
        try {
            const post = posts.find((p) => p.id === postId);
            if (!post) return;

            if (post.likes > 0) {
                await unlikePost(postId);
                setPosts(
                    posts.map((p) =>
                        p.id === postId ? { ...p, likes: p.likes - 1 } : p
                    )
                );
            } else {
                await likePost(postId);
                setPosts(
                    posts.map((p) =>
                        p.id === postId ? { ...p, likes: p.likes + 1 } : p
                    )
                );
            }
        } catch (err) {
            console.error("Error al dar/quitar like:", err);
        }
    };

    return (
        <div>
            <Navbar />
            <div className="max-w-xl mx-auto mt-6 p-4">
                <div className="flex space-x-2 mb-4">
                    <input
                        type="text"
                        className="border rounded px-2 py-1 flex-1"
                        value={mensaje}
                        onChange={(e) => setMensaje(e.target.value)}
                        placeholder="Escribe un nuevo post..."
                    />
                    <button
                        onClick={handleCreatePost}
                        className="bg-blue-600 text-white px-4 rounded"
                    >
                        Publicar
                    </button>
                </div>

                <div className="space-y-4">
                    {posts.map((post) => (
                        <div
                            key={post.id}
                            className="border rounded p-4 shadow hover:shadow-lg transition"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold">@{post.user.alias}</span>
                                <span className="text-sm text-gray-500">
                                    {new Date(post.fecha).toLocaleString()}
                                </span>
                            </div>
                            <p className="mb-2">{post.mensaje}</p>
                            <button
                                onClick={() => toggleLike(post.id)}
                                className="text-blue-600 hover:underline"
                            >
                                ❤️ {post.likes}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
