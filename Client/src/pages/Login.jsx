import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const data = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      setMessage("Login successful!");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Login failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="h-56">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1600&auto=format&fit=crop"
            alt="Flowers"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-8 md:p-10">

          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-pink-600">
              🌷 Welcome Back
            </h1>

            <p className="mt-3 text-slate-500">
              Sign in and continue shopping your favorite flowers.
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
              {loading ? "Logging In..." : "Login"}
            </button>

          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500">
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="mt-2 inline-block font-bold text-pink-600 hover:text-pink-700"
            >
              Create Account →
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

export default Login;