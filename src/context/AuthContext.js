
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        // Check if user is logged in
        const role = localStorage.getItem("role");
        const name = localStorage.getItem("name");
        const email = localStorage.getItem("email");
        if (role && email) {
            setCurrentUser({ role, name, email });
        }
    }, []);

    const login = async (email, password, role) => {
        const response = await fetch("http://localhost:5001/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password, role }),
        });

        const data = await response.json();
        if (data.success) {
            localStorage.setItem("role", data.role);
            localStorage.setItem("name", data.name);
            localStorage.setItem("email", data.email);
            setCurrentUser({ role: data.role, name: data.name, email: data.email });
            return data;
        } else {
            throw new Error(data.message);
        }
    };

    const register = async (name, email, password, role) => {
        const response = await fetch("http://localhost:5001/api/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, password, role }),
        });

        const data = await response.json();
        if (!data.success) {
            throw new Error(data.message);
        }
        return data;
    };

    const logout = () => {
        localStorage.clear();
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
