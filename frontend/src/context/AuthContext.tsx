import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

type AuthContextType = {
    token: string | null;
    setToken: (token: string | null) => void;
    logout: () => void; // 👈 agregado
};

const AuthContext = createContext<AuthContextType>({
    token: null,
    setToken: () => {},
    logout: () => {}, // 👈 agregado
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ token, setToken, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
