import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers["authorization"];
    if (!header) return res.status(401).json({ message: "Token requerido" });

    const token = header.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Token inválido" });

    try {
        const decoded = jwt.verify(token, "secreto123") as { id: number };
        (req as any).userId = decoded.id;
        next();
    } catch (error) {
        return res.status(403).json({ message: "Token inválido o expirado" });
    }
};
