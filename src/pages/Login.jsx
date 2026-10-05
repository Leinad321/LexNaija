import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./Login.css";

const friendlyError = (code) =>
  ({
    "auth/email-already-in-use": "That email is already registered. Try signing in.",
    "auth/invalid-credential": "Wrong email or password, or no account yet. Create one first.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/missing-password": "Please enter your password.",
    "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
    "auth/operation-not-allowed": "Email/Password sign-in is not enabled in the Firebase console.",
    "auth/network-request-failed": "Network problem. Check your connection.",
  }[code] || `Something went wrong (${code || "unknown"}).`);

export default function Login() {
  const [params] = useSearchParams();
  const [isRegister, setIsRegister] = useState(params.get("mode") === "register");
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      if (isRegister) {
        const cred = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
        await updateProfile(cred.user, { displayName: form.name.trim() });
        // Registration details are stored in Firestore. Never store the password.
        await setDoc(doc(db, "users", cred.user.uid), {
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          createdAt: serverTimestamp(),
        });
      } else {
        await signInWithEmailAndPassword(auth, form.email.trim(), form.password);
      }
      navigate("/chat");
    } catch (err) {
      console.error(err);
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setError("");
    setInfo("");
    if (!form.email) return setError("Enter your email above first, then click reset.");
    try {
      await sendPasswordResetEmail(auth, form.email.trim());
      setInfo("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(friendlyError(err.code));
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
        <p className="login-sub">
          {isRegister
            ? "Save your conversations and pick up where you left off."
            : "Sign in to see your saved chats."}
        </p>

        {isRegister && (
          <>
            <input name="name" placeholder="Full name" value={form.name} onChange={onChange} required autoComplete="name" />
            <input name="phone" type="tel" placeholder="Phone number (optional)" value={form.phone} onChange={onChange} autoComplete="tel" />
          </>
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required autoComplete="email" />
        <input
          name="password" type="password" placeholder="Password (6+ characters)"
          value={form.password} onChange={onChange} required
          autoComplete={isRegister ? "new-password" : "current-password"}
        />

        {error && <p className="login-error" role="alert">{error}</p>}
        {info && <p className="login-info">{info}</p>}

        <button type="submit" className="login-submit" disabled={loading}>
          {loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
        </button>

        {!isRegister && (
          <button type="button" className="login-link" onClick={handleReset}>
            Forgot password?
          </button>
        )}

        <button type="button" className="login-link" onClick={() => { setIsRegister(!isRegister); setError(""); setInfo(""); }}>
          {isRegister ? "Already have an account? Sign in" : "No account? Create one"}
        </button>

        <div className="login-divider"><span>or</span></div>

        <Link to="/chat" className="login-guest">Continue as guest</Link>
        <p className="login-note">Guest chats are not saved once you close the page.</p>
      </form>
    </div>
  );
}