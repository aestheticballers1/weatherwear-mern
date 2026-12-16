
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    style: "Casual",
    activity: "Casual Outing",
    audience: "Unisex",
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

    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name || !email || !formData.password) {
      setError("Please complete all required fields.");
      return;
    }

    if (name.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name,
        email,
        password: formData.password,
        preferences: {
          style: formData.style,
          activity: formData.activity,
          audience: formData.audience,
        },
      });

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const selectClass =
    "w-full border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none focus:border-[#2563EB]";

  const inputClass =
    "w-full border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none focus:border-[#2563EB]";

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#172033] flex flex-col">

      {/* Header */}
      <header className="border-b border-[#E2E8F0] bg-white px-6 md:px-12 py-5">
        <Link to="/login" className="inline-block">
          <span className="text-2xl font-bold tracking-tight">
            Weather<span className="text-[#2563EB]">Wear</span>
            <span className="text-[#2563EB]">.</span>
          </span>
        </Link>
      </header>

      {/* Registration */}
      <section className="flex-1 flex justify-center px-5 py-12">

        <div className="w-full max-w-xl">

          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#64748B] mb-4">
              GET STARTED
            </p>

            <h1 className="text-4xl font-bold tracking-tight">
              Create your account.
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#64748B]">
              Tell us a little about yourself so we can
              personalize your weather-based outfit recommendations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2">
                Full name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2">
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
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-0 top-0 h-full px-4 text-[#64748B]"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#64748B]">
                Use at least 8 characters.
              </p>
            </div>

            {/* Preferences heading */}
            <div className="border-t border-[#E2E8F0] pt-6">
              <h2 className="text-lg font-bold">
                Your preferences
              </h2>

              <p className="mt-1 text-sm text-[#64748B]">
                Customize your recommendations.
              </p>
            </div>

            {/* Style */}
            <div>
              <label htmlFor="style" className="block text-sm font-semibold mb-2">
                Preferred clothing style
              </label>

              <select
                id="style"
                name="style"
                value={formData.style}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="Casual">Casual</option>
                <option value="Formal">Formal</option>
                <option value="Sporty">Sporty</option>
                <option value="Traditional">Traditional</option>
                <option value="Minimal">Minimal</option>
              </select>
            </div>

            {/* Activity */}
            <div>
              <label htmlFor="activity" className="block text-sm font-semibold mb-2">
                Primary activity
              </label>

              <select
                id="activity"
                name="activity"
                value={formData.activity}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="Office">Office</option>
                <option value="College">College</option>
                <option value="Casual Outing">Casual Outing</option>
                <option value="Exercise">Exercise</option>
                <option value="Travel">Travel</option>
              </select>
            </div>

            {/* Audience */}
            <div>
              <label htmlFor="audience" className="block text-sm font-semibold mb-2">
                Clothing category
              </label>

              <select
                id="audience"
                name="audience"
                value={formData.audience}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Unisex">Unisex</option>
              </select>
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
              {loading ? "Creating account..." : "Create account"}
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-[#64748B]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#2563EB] hover:underline"
            >
              Sign in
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
