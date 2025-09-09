import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getProfile } from "../services/api";
import type { FC } from "react";

type User = {
    alias: string;
};

const Navbar: FC = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {

            getProfile()
                .then((res) => setUser(res))
                .catch(() => setUser(null));

    }, []);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
            <div className="flex items-center space-x-6 mx-auto">
               <Link to="/profile" className="hover:underline">
                    Perfil
                </Link>
            </div>
            <div className="flex items-center space-x-4 mb-4">
                {user && <span className="italic">Hola, @{user.alias}</span>}

                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                >
                    Volver
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
