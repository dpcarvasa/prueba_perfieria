import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getProfile } from "../services/api";

type User = {
    nombre: string;
    apellido: string;
    alias: string;
    email: string;
    fechaNacimiento: string;
};

export default function Profile() {
    const { token } = useAuth();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        if (token) {
            getProfile()
                .then(data => setUser(data))
                .catch(() => setUser(null));
        }
    }, [token]);

    if (!user) return <div>Cargando perfil...</div>;

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
            <h2 className="text-2xl font-bold mb-4">Perfil de {user.alias}</h2>
            <p><strong>Nombre:</strong> {user.nombre} {user.apellido}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Fecha de nacimiento:</strong> {new Date(user.fechaNacimiento).toLocaleDateString()}</p>
        </div>
    );
}
