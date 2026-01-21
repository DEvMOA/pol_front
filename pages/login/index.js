import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import { Loader2 } from "lucide-react";

import Alert from "src/components/Alert";

import { login } from "redux/slice/auth";
import { getToken } from "src/utils/auth";

function Login() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, error, success, errorMessage, isAuthenticated } = useSelector((state) => state.auth);
  const [alert, setAlert] = useState(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Redirect if already logged in
  useEffect(() => {
    const token = getToken();
    if (token || isAuthenticated) {
      router.push("/dashboard");
    }
  }, [router, isAuthenticated]);

  // Handle login success
  useEffect(() => {
    if (success && isAuthenticated) {
      setAlert({ type: "success", message: "Connexion réussie!" });
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    }
  }, [success, isAuthenticated, router]);

  // Handle login error
  useEffect(() => {
    if (error && errorMessage) {
      setAlert({
        type: "error",
        message: errorMessage || "Email ou mot de passe incorrect",
      });
    }
  }, [error, errorMessage]);

  const onSubmit = async (data) => {
    setAlert(null);
    dispatch(login(data));
  };

  return (
    <div className="grid place-items-center min-h-screen py-12 bg-gray-50">
      <div className="w-11/12 md:w-1/2 lg:w-1/3 px-8 pt-12 pb-16 bg-white border border-gray-200 rounded-lg shadow-xl">
        <Link href="/">
          <a className="text-3xl font-bold text-purple-600 hover:text-purple-700 transition-colors block text-center mb-2">
            PowerOnlineLearning
          </a>
        </Link>
        <h2 className="text-2xl font-bold text-center my-4">Connexion</h2>

        {alert && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Controller
            name="email"
            control={control}
            defaultValue=""
            rules={{
              required: "Email is required.",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="votre.email@exemple.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  {...field}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600">{error.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name="password"
            control={control}
            defaultValue=""
            rules={{
              required: "Password is required.",
              minLength: {
                value: 6,
                message: "Your password must be at least 6 characters.",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mot de passe <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  {...field}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600">{error.message}</p>
                )}
              </div>
            )}
          />

          <button
            type="submit"
            className="w-full mt-5 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-4 border-black shadow-lg text-lg"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-white font-bold">Connexion en cours...</span>
              </>
            ) : (
              <span className="text-white font-bold">SE CONNECTER</span>
            )}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-gray-600">
            Vous n&apos;avez pas de compte?{" "}
            <Link href="/signup">
              <a className="text-purple-600 hover:text-purple-700 font-medium">
                S&apos;inscrire
              </a>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
