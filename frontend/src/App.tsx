import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import type { PropsWithChildren } from "react";
import Login from "./pages/Login";
import Posts from "./pages/Posts";
import Profile from "./pages/Profile";
import { useAuth } from "./context/AuthContext";

// ✅ Ahora soporta correctamente children con TS
const Protected = ({ children }: PropsWithChildren) => {
    const { token } = useAuth();
    return token ? children : <Navigate to="/" replace />;
};

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route
                    path="/posts"
                    element={
                        <Protected>
                            <Posts />
                        </Protected>
                    }
                />
                <Route
                    path="/profile"
                    element={
                        <Protected>
                            <Profile />
                        </Protected>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}
