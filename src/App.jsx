import { useEffect, useState } from "react";
import Login from "./comments/auth/login.jsx";
import Employedasboard from "./comments/dasboard/employedasboard.jsx";
import Admindasboard from "./comments/dasboard/admindasboard.jsx";
import { getlocalstorage, setlocalstorage } from "./utils/localstorage.jsx";

const App = () => {
  const [userRole, setUserRole] = useState(null); // "admin" | "employee" | null

  useEffect(() => {
    const hasEmployees = localStorage.getItem("Employees");
    const hasAdmin = localStorage.getItem("Admin");
    if (!hasEmployees || !hasAdmin) setlocalstorage();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("loggedInUser");
    if (saved) {
      const { role } = JSON.parse(saved);
      setUserRole(role || null);
    }
  }, []);

  const handleLogin = (email, password) => {
    const { Employees = [], Admin = [] } = getlocalstorage() || {};

    const isAdmin = Admin.some((a) => a.email === email && a.password === password);
    if (isAdmin) {
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin", email }));
      setUserRole("admin");
      return;
    }

    const isEmployee = Employees.some((e) => e.email === email && e.password === password);
    if (isEmployee) {
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", email }));
      setUserRole("employee");
      return;
    }

    alert("Invalid credentials");
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUserRole(null);
  };

  return (
    <>
      {!userRole && <Login handleLogin={handleLogin} />}
      {userRole === "admin" && <Admindasboard onLogout={handleLogout} />}
      {userRole === "employee" && <Employedasboard onLogout={handleLogout} />}
    </>
  );
};

export default App;
