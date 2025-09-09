import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { User } from "./User";
import { Like } from "./Like";

@Entity("posts")
export class Post {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    mensaje: string;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha: Date;

    @ManyToOne(() => User, (user) => user.posts)
    user: User;

    @OneToMany(() => Like, (like) => like.post)
    likes: Like[];
}
