import { Router } from "express";
import {getPosts, createPost, likePost } from "../controllers/postController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authMiddleware, getPosts);
router.post("/", authMiddleware, createPost);
router.post("/:id/like", authMiddleware, likePost);

export default router;


/**
 * @swagger
 * tags:
 *   name: Posts
 *   description: Endpoints de publicaciones
 */

/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: Lista todas las publicaciones
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de posts
 */

/**
 * @swagger
 * /api/posts:
 *   post:
 *     summary: Crea una nueva publicación
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               mensaje:
 *                 type: string
 *                 example: "Mi primer post 🚀"
 *     responses:
 *       201:
 *         description: Post creado correctamente
 */

/**
 * @swagger
 * /api/posts/like:
 *   post:
 *     summary: Da like a una publicación
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               postId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Like agregado
 */
