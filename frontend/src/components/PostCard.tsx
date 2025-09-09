import type { FC } from "react";

type Props = {
    post: {
        id: number;
        mensaje: string;
        fecha: string;
        user?: { alias: string };
        likes?: { id: number }[];
    };
    onLike: (postId: number) => void;
};

const PostCard: FC<Props> = ({ post, onLike }) => {
    return (
        <div className="bg-white p-4 rounded shadow mb-4">
            <div className="flex justify-between">
                <div>
                    <div className="font-bold">@{post.user?.alias || "unknown"}</div>
                    <div className="text-sm text-gray-500">
                        {new Date(post.fecha).toLocaleString()}
                    </div>
                </div>
                <div className="text-sm text-gray-600">
                    {post.likes?.length || 0}
                </div>
            </div>
            <p className="mt-3">{post.mensaje}</p>
            <div className="mt-3">
                <button
                    onClick={() => onLike(post.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                >
                    Like
                </button>
            </div>
        </div>
    );
};

export default PostCard;
