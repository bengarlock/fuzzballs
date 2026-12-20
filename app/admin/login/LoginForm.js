'use client';

import {useState} from "react";
import {APP_BASE_PATH} from "@/app/config";

const INPUT_CLASS = "w-full rounded-lg border border-white/20 bg-gray-900 px-3 py-2 text-white " +
    "focus:outline-none focus:ring-2 focus:ring-white/70";

export default function LoginForm({notice}) {
    const [message, setMessage] = useState(notice);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setSubmitting(true);
        setMessage("");

        try {
            const response = await fetch(`${APP_BASE_PATH}/api/login`, {
                method: "POST",
                headers: {Accept: "application/json", "Content-Type": "application/json"},
                body: JSON.stringify({
                    username: form.get("username"),
                    password: form.get("password"),
                }),
            });
            if (response.ok) {
                // Full page load so the server re-checks the sign-in cookie.
                // eslint-disable-next-line @next/next/no-location-assign-relative-destination
                window.location.assign(`${APP_BASE_PATH}/admin`);
                return;
            }
            const result = await response.json().catch(() => ({}));
            setMessage(result.message || "Sign-in failed.");
        } catch {
            setMessage("Sign-in failed. Please try again.");
        }
        setSubmitting(false);
    };

    return (
        <main className="flex min-h-screen w-full flex-col items-center bg-gray-800 p-8 text-white">
            <form method="post" onSubmit={handleSubmit} className="mt-16 w-full max-w-sm space-y-4">
                <h1 className="text-center text-xl font-semibold">Admin sign in</h1>
                <label className="block text-sm">
                    <span className="mb-1 block">Username</span>
                    <input
                        name="username"
                        autoComplete="username"
                        autoCapitalize="none"
                        required
                        className={INPUT_CLASS}
                    />
                </label>
                <label className="block text-sm">
                    <span className="mb-1 block">Password</span>
                    <input
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        className={INPUT_CLASS}
                    />
                </label>
                <p className="min-h-5 text-sm text-red-300" role="alert">{message}</p>
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-lg bg-green-600 px-4 py-2 font-semibold transition hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-white/70 disabled:cursor-wait disabled:opacity-60"
                >
                    Sign in
                </button>
            </form>
        </main>
    );
}
