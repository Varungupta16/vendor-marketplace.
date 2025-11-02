import { useState } from "react";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function Login({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setUserRole] = useState("customer");
  const [isRegister, setIsRegister] = useState(false);

  const handleAuth = async () => {
    try {
      if (isRegister) {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", res.user.uid), { email, role });
        alert("Account created successfully!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        const snap = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (snap.exists()) setRole(snap.data().role);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">LocalHub</h1>
        <p className="login-subtitle">
          {isRegister ? "Create an account" : "Welcome back! Please log in"}
        </p>

        <div className="login-form">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          {isRegister && (
            <select onChange={(e) => setUserRole(e.target.value)}>
              <option value="customer">Customer</option>
              <option value="vendor">Vendor</option>
            </select>
          )}
          <button onClick={handleAuth}>
            {isRegister ? "Register" : "Login"}
          </button>
        </div>

        <p
          className="toggle-link"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login"
            : "New here? Register"}
        </p>
      </div>
    </div>
  );
}
