import { createContext, useContext, useState } from "react";

export interface LoggedInUser {
    id: number;
    username: string;
    fullName: string;
    role: string;
}

interface AuthContextType {
    user: LoggedInUser | null;
    setUser: (user: LoggedInUser | null) => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    setUser: () => {},
});

export const AuthProvider = ({
                                 children,
                             }: {
    children: React.ReactNode;
}) => {

    const [user, setUser] = useState<LoggedInUser | null>(null);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
