import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";

export const getProfile = async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    const user = await AppDataSource.getRepository(User).findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    res.json(user);
};

