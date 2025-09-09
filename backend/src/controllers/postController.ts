import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Post } from "../entities/Post";
import { User } from "../entities/User";
import { Like } from "../entities/Like";

export const getPosts = async (req: Request, res: Response) => {
    const posts = await AppDataSource.getRepository(Post).find({
        relations: ["user", "likes"]
    });
    res.json(posts);
};

export const createPost = async (req: Request, res: Response) => {
    const { mensaje } = req.body;
    const userId = (req as any).userId;

    const user = await AppDataSource.getRepository(User).findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    const post = AppDataSource.getRepository(Post).create({ mensaje, user });
    await AppDataSource.getRepository(Post).save(post);

    res.json(post);
};

export const likePost = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id; // de authMiddleware
        const postId = parseInt(req.params.id);

        const postRepo = AppDataSource.getRepository(Post);
        const likeRepo = AppDataSource.getRepository(Like);
        const userRepo = AppDataSource.getRepository(User);

        const post = await postRepo.findOne({ where: { id: postId } });
        if (!post) return res.status(404).json({ error: "Post no encontrado" });

        const user = await userRepo.findOne({ where: { id: userId } });
        if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

        const existingLike = await likeRepo.findOne({
            where: { user: { id: userId }, post: { id: postId } },
            relations: ["user", "post"],
        });

        if (existingLike) {
            return res.status(400).json({ error: "Ya diste like a este post" });
        }


        const newLike = likeRepo.create({ user, post });
        await likeRepo.save(newLike);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error al dar like" });
    }
};

