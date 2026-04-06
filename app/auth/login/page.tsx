"use client";

import { authService } from "@/services/authApi";
import { loginSchema, LoginSchema } from "@/validations/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { FC } from "react";
import { useForm } from "react-hook-form";

const Login: FC = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginSchema) => {
    const response = await authService.login(data);
    console.log(response);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-10 shadow-xl">
        {/* Header */}
        <div className="text-center">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            New here?{" "}
            <Link
              href="/auth/register"
              className="font-medium text-purple-600 hover:text-purple-500"
            >
              Create an account
            </Link>
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                {...register("email")}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2.5 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 sm:text-sm"
              />
              <p className="text-red-500 text-[12px] mt-1.5">
                {errors.email?.message}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2.5 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 sm:text-sm"
              />
              <p className="text-red-500 text-[12px] mt-1.5">
                {errors.password?.message}
              </p>
            </div>
            <Link
              href="/auth/register"
              className="text-xs font-bold text-right text-purple-600 hover:text-purple-500"
            >
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="flex w-full justify-center rounded-lg bg-purple-600 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-purple-700 focus:outline-none  active:scale-[0.98]"
          >
            {isSubmitting ? "submitting" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
