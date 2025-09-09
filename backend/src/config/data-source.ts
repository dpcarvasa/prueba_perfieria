import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Post } from "../entities/Post";
import { Like } from "../entities/Like";
import dotenv from "dotenv";

dotenv.config();
export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "db",
    port: parseInt(process.env.DB_PORT || "5432"),
    username: "admin",
    password: "admin123",
    database: "socialdb",
    synchronize: true,
    entities: [User, Post, Like],
    migrations: [],
    subscribers: [],
});
