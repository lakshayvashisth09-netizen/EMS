import { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    handleLogin(email, password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="border-2 border-gray-500 py-10 px-10">
        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-4"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="enter your email"
            className="border-2 border-emerald-600 rounded-full px-2 py-2 text-black outline-none bg-transparent"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
            placeholder="enter your password"
            className="border-2 border-emerald-600 px-3 py-2 rounded-full text-black outline-none bg-transparent mt-4"
          />

          <button className="border-2 bg-emerald-600 px-3 py-2 rounded-full text-white mt-4">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
