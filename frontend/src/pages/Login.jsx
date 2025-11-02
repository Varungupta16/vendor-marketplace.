import { useState } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function Login({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setUserRole] = useState("customer");
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    setLoading(true);
    try {
      if (isRegister) {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", res.user.uid), { email, role });
        alert("Account created successfully!");
        setRole(role);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        const snap = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (snap.exists()) {
          setRole(snap.data().role);
        } else {
          alert("No role found for this user. Please register first.");
        }
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-yellow-50">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm text-center space-y-5">
        <h1 className="text-3xl font-bold text-blue-600">LocalHub</h1>
        <p className="text-gray-600 text-sm">
          {isRegister
            ? "Create your account to get started"
            : "Welcome back! Please log in"}
        </p>

        <div className="flex flex-col space-y-4 mt-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          {isRegister && (
            <select
              value={role}
              onChange={(e) => setUserRole(e.target.value)}
              className="border border-gray-300 p-2 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            >
              <option value="customer">Customer</option>
              <option value="vendor">Vendor</option>
            </select>
          )}

          <button
            onClick={handleAuth}
            disabled={loading}
            className={`w-full py-2 rounded-lg font-semibold text-white transition-colors ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading
              ? isRegister
                ? "Registering..."
                : "Logging in..."
              : isRegister
              ? "Register"
              : "Login"}
          </button>
        </div>

        <p
          onClick={() => setIsRegister(!isRegister)}
          className="cursor-pointer text-sm text-blue-600 hover:underline mt-3"
        >
          {isRegister
            ? "Already have an account? Login"
            : "New here? Create an account"}
        </p>
      </div>
    </div>
  );
}
