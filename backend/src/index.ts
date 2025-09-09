import express from "express";
import cors from "cors";
import { AppDataSource } from "./config/data-source";
import authRoutes from "./routes/authRoutes";
import postRoutes from "./routes/postRoutes";
import userRoutes from "./routes/userRoutes";
import { seedDatabase } from "./seeds/seed";
import { setupSwagger } from "./config/swagger";



const app = express();

app.use(cors({
    origin: "http://localhost:5174",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);

setupSwagger(app);

app.get("/", (req, res) => {
    res.send("🚀 API Red Social funcionando");
});

AppDataSource.initialize()
    .then(async () => {
        console.log("✅ Conectado a la base de datos");
        await seedDatabase();
        app.listen(8080, () => {
            console.log("🚀 Servidor corriendo en http://localhost:8080");
        });
    })
    .catch((error) => console.log(" Error al conectar DB:", error));