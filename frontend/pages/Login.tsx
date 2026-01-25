
// import React, { useState } from 'react';
// import { MOCK_USERS } from '../constants';
// import { User } from '../types';

// interface LoginProps {
//   onLogin: (user: User) => void;
// }

// const Login: React.FC<LoginProps> = ({ onLogin }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const user = MOCK_USERS.find(u => u.email === email);
//     if (user) {
//       onLogin(user);
//     } else {
//       setError('Invalid credentials. Try: john@example.com (Patient), sarah@medivault.com (Doctor), or admin@medivault.com (Admin)');
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
//       <div className="max-w-md w-full">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl text-white text-3xl font-bold mb-4 shadow-lg shadow-blue-200">M</div>
//           <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
//           <p className="text-slate-500 mt-2">Access your secure medical portal</p>
//         </div>

//         <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
//               <input
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="email@example.com"
//                 className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
//               <input
//                 type="password"
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••"
//                 className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
//               />
//             </div>

//             {error && (
//               <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100">
//                 {error}
//               </div>
//             )}

//             <button
//               type="submit"
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-blue-200 transition-all transform active:scale-[0.98]"
//             >
//               Sign In
//             </button>
//           </form>

//           <div className="mt-8 pt-6 border-t border-slate-100 text-center">
//             <p className="text-slate-500 text-sm">Demo Accounts:</p>
//             <div className="flex flex-wrap justify-center gap-2 mt-2">
//               <button onClick={() => setEmail('john@example.com')} className="text-xs bg-slate-100 px-2 py-1 rounded hover:bg-slate-200">Patient</button>
//               <button onClick={() => setEmail('sarah@medivault.com')} className="text-xs bg-slate-100 px-2 py-1 rounded hover:bg-slate-200">Doctor</button>
//               <button onClick={() => setEmail('admin@medivault.com')} className="text-xs bg-slate-100 px-2 py-1 rounded hover:bg-slate-200">Admin</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as React from "react"; // <-- Add this on top of TSX file


interface User {
  id: string;
  name: string;
  email: string;
  role: "Patient" | "Doctor" | "Admin";
}

const Login = () => {
  const [isLogin, setIsLogin] = useState(true); // toggle between login/signup
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"Patient" | "Doctor" | "Admin">("Patient");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      setSuccess("Signup successful! You can now login.");
      setTimeout(() => {
        setIsLogin(true);
        setName("");
        setEmail("");
        setPassword("");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl text-white text-3xl font-bold mb-4 shadow-lg shadow-blue-200">
            {isLogin ? "M" : "S"}
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{isLogin ? "Login" : "Sign Up"}</h1>
          <p className="text-slate-500 mt-2">
            {isLogin ? "Access your secure medical portal" : "Create your secure account"}
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
          <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {!isLogin && (
             <div>
  <label
    htmlFor="role"
    className="block text-sm font-medium text-slate-700 mb-1"
  >
    Role
  </label>
  <select
    id="role"
    value={role}
    onChange={(e) =>
      setRole(e.target.value as "Patient" | "Doctor" | "Admin")
    }
    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
  >
    <option value="Patient">Patient</option>
    <option value="Doctor">Doctor</option>
    <option value="Admin">Admin</option>
  </select>
</div>

            )}

            {error && <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100">{error}</div>}
            {success && <div className="p-3 rounded-lg bg-green-50 text-green-600 text-sm border border-green-100">{success}</div>}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-blue-200 transition-all transform active:scale-[0.98]"
            >
              {isLogin ? "Sign In" : "Sign Up"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-500 text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <span
                className="text-blue-600 cursor-pointer hover:underline"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                  setSuccess("");
                }}
              >
                {isLogin ? "Sign Up" : "Login"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

