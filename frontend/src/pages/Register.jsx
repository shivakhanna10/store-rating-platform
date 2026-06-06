
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Check } from "lucide-react";

import { registerSchema } from "../utils/validation";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const password = watch("password", "");

  const passwordChecks = [
    {
      label: "8-16 characters",
      valid: password.length >= 8 && password.length <= 16,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const onSubmit = async (data) => {
    try {
      setServerError("");

      const response = await api.post("/auth/register", data);

      login(response.data.user, response.data.token);

      navigate("/stores");
    } catch (error) {
      setServerError(
        error.response?.data?.error || "Registration failed"
      );
    }
  };

  const inputClass =
    "w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:ring-2 focus:ring-stone-800";

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl border shadow-md p-8">
        <h1 className="text-3xl font-bold text-stone-900">
          Create Account
        </h1>

        <p className="text-stone-500 mt-2 mb-6">
          Create your account to start rating stores.
        </p>

        {serverError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium">
              Full Name
            </label>

            <input
              {...register("name")}
              placeholder="John Doe"
              className={`${inputClass} ${
                errors.name ? "border-red-500" : ""
              }`}
            />

            {errors.name && (
              <p className="mt-1 text-xs text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Email
            </label>

            <input
              {...register("email")}
              placeholder="you@example.com"
              className={`${inputClass} ${
                errors.email ? "border-red-500" : ""
              }`}
            />

            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Address
            </label>

            <textarea
              {...register("address")}
              rows={3}
              placeholder="Your address"
              className={`${inputClass} resize-none ${
                errors.address ? "border-red-500" : ""
              }`}
            />

            {errors.address && (
              <p className="mt-1 text-xs text-red-500">
                {errors.address.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Create a password"
                className={`${inputClass} pr-12 ${
                  errors.password ? "border-red-500" : ""
                }`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {password.length > 0 && (
              <div className="mt-3 space-y-2">
                {passwordChecks.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 text-xs"
                  >
                    <Check
                      size={14}
                      className={
                        item.valid
                          ? "text-green-600"
                          : "text-stone-300"
                      }
                    />
                    <span
                      className={
                        item.valid
                          ? "text-green-600"
                          : "text-stone-500"
                      }
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-stone-900 py-3 text-white font-medium hover:bg-stone-800 transition disabled:opacity-50"
          >
            {isSubmitting
              ? "Creating Account..."
              : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-stone-900 hover:underline"style={{ color: 'var(--color-warm-600)' }}
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

