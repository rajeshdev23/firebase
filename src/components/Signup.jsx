import React, { useState } from "react";
import { useFirebase } from "../context/Firebase";
import { FcGoogle } from "react-icons/fc";

const Signup = () => {
  const firebase = useFirebase();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const result = await firebase.signupUserWithEmailAndPassword(email, password);

      // Save user data to Firebase
      await firebase.putData(`users/${result.user.uid}`, {
        name,
        email,
      });

      alert("Signup successful!");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    setLoading(true);
    try {
      await firebase.signupWithGoogle();
      alert("Signed up with Google!");
    } catch (err) {
      console.error(err);
      setError("Google signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Create Your Account
        </h2>

        {error && (
          <p className="text-red-600 text-sm text-center mb-4">{error}</p>
        )}

        {/* Name Input */}
        <input
          type="text"
          className="w-full mb-4 border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          value={name}
        />

        {/* Email Input */}
        <input
          type="email"
          className="w-full mb-4 border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          value={email}
        />

        {/* Password Input */}
        <input
          type="password"
          className="w-full mb-6 border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          value={password}
        />

        {/* Signup Button */}
        <button
          onClick={handleSignup}
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white text-xl font-medium transition ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="px-3 text-gray-500 text-sm">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Google Signup */}
        <button
          onClick={handleGoogleSignup}
          disabled={loading}
          className="w-full py-3 flex items-center justify-center gap-3 border border-gray-300 rounded-xl text-gray-700 text-lg font-medium hover:bg-gray-50 transition"
        >
          <FcGoogle size={24} />
          Continue with Google
        </button>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
