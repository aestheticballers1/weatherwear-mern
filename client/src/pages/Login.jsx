
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = formData.email.trim();

    if (!email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      await login({
        email,
        password: formData.password,
      });

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#172033] flex flex-col">

      {/* Header */}
      <header className="border-b border-[#E2E8F0] bg-white px-6 md:px-12 py-5">
        <Link to="/" className="inline-block">
          <span className="text-2xl font-bold tracking-tight">
            Weather<span className="text-[#2563EB]">Wear</span>
            <span className="text-[#2563EB]">.</span>
          </span>
        </Link>
      </header>

      {/* Login section */}
      <section className="flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-md">

          <div className="mb-9">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#64748B] mb-4">
              WELCOME BACK
            </p>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Dress smart.
              <br />
              <span className="text-[#2563EB]">
                Every day.
              </span>
            </h1>

            <p className="mt-4 text-[#64748B] text-sm leading-6">
              Sign in to explore weather insights and
              personalized clothing recommendations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold mb-2"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#2563EB]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full border border-[#CBD5E1] bg-white px-4 py-3 pr-12 text-sm outline-none transition-colors focus:border-[#2563EB]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-0 top-0 h-full px-4 text-[#64748B] hover:text-[#172033]"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#172033] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#26364D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>

          </form>

          {/* Registration link */}
          <p className="mt-8 text-center text-sm text-[#64748B]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Create an account
            </Link>
          </p>

        </div>
      </section>

      {/* Footer
      <footer className="border-t border-[#E2E8F0] bg-white px-6 py-5 text-center">
        <p className="text-xs tracking-wide text-[#64748B]">
          WEATHER INTELLIGENCE · PERSONAL STYLE
        </p>
      </footer> */}

    </main>
  );
}
