import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const data = await registerUser({
        name,
        email,
        password,
      });

      setMessage(data.message);

      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Flower Banner */}
        <div className="h-56">
          <img
            src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=1600&auto=format&fit=crop"
            alt="Flowers"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Form */}
        <div className="p-8 md:p-10">

          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-pink-600">
              🌷 Join Talulot Flowers
            </h1>

            <p className="mt-3 text-slate-500">
              Create an account and start ordering beautiful bouquets for every occasion.
            </p>
          </div>

          {message && (
            <div className="mt-6 rounded-xl bg-pink-100 p-3 text-center text-pink-700">
              {message}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-4"
          >
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
              className="w-full rounded-2xl border border-pink-100 bg-pink-50 px-4 py-4 outline-none transition focus:border-pink-500 focus:bg-white"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              className="w-full rounded-2xl border border-pink-100 bg-pink-50 px-4 py-4 outline-none transition focus:border-pink-500 focus:bg-white"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              className="w-full rounded-2xl border border-pink-100 bg-pink-50 px-4 py-4 outline-none transition focus:border-pink-500 focus:bg-white"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-4 font-bold text-white shadow-lg transition hover:scale-[1.02]"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500">
              Already have an account?
            </p>

            <Link
              to="/login"
              className="mt-2 inline-block font-bold text-pink-600 hover:text-pink-700"
            >
              Login Here →
            </Link>
          </div>

          <div className="mt-8 flex justify-center gap-3 text-3xl">
            🌹 💐 🌷 🌻
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-sm text-slate-500 hover:text-pink-600"
            >
              ← Back to Shop
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;