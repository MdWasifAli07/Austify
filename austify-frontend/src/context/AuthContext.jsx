import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const saved = localStorage.getItem("austify_user");
    if(saved) setUser(JSON.parse(saved));
  },[]);

  const login = ({ email, role }) => {
    const u = { email, role };
    setUser(u);
    localStorage.setItem("austify_user", JSON.stringify(u));
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("austify_user");
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
