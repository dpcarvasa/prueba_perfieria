import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { Post } from "../entities/Post";
import bcrypt from "bcrypt";

export const seedDatabase = async () => {
    const userRepo = AppDataSource.getRepository(User);
    const postRepo = AppDataSource.getRepository(Post);

    // Si ya hay usuarios, no duplicar
    const count = await userRepo.count();
    if (count > 0) return;

    const users = [
        { nombre: "Ana", apellido: "Lopez", alias: "ana", email: "ana@test.com", password: "1234", fechaNacimiento: new Date("1995-05-10") },
        { nombre: "Luis", apellido: "Perez", alias: "luis", email: "luis@test.com", password: "1234", fechaNacimiento: new Date("1992-08-20") }
    ];

    for (const u of users) {
        const hashed = await bcrypt.hash(u.password, 10);
        const user = userRepo.create({ ...u, password: hashed });
        await userRepo.save(user);

        const post = postRepo.create({ mensaje: `Hola, soy ${u.nombre}`, user });
        await postRepo.save(post);
    }

    console.log(" Seeder ejecutado: usuarios y posts creados");
};
