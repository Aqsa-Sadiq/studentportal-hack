import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      alert("Signup Successful!");
      navigate("/biodata"); 
    } catch (error) {
      
      if (error.code === "auth/email-already-in-use") {
        alert("This email is already registered. Please login instead.");
        navigate("/"); 
      } else if (error.code === "auth/invalid-email") {
        alert("Invalid email address");
      } else if (error.code === "auth/weak-password") {
        alert("Password should be at least 6 characters");
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Student Signup</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={signup}>Signup</button>

       <p>
  Already have an account? <Link to="/">Login</Link>
</p>


      </div>
    </div>
  );
}
