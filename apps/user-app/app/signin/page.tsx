"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "sonner";

export default function SigninPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phone.trim() || !password) {
            toast.error("Please enter both phone number and password");
            return;
        }
        if (isSignUp && !name.trim()) {
            toast.error("Please enter your name");
            return;
        }
        if (isSignUp && !/^[6-9]\d{9}$/.test(phone.trim())) {
            toast.error("Enter a valid 10-digit mobile number");
            return;
        }
        if (isSignUp && password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        setLoading(true);
        try {
            const res = await signIn("credentials", {
                phone: phone.trim(),
                password,
                mode: isSignUp ? "signup" : "signin",
                name: name.trim(),
                redirect: false,
            });

            if (res?.error) {
                toast.error(isSignUp ? "Account creation failed. Please try a different phone number." : "Invalid credentials. Please check your phone number and password.");
                setLoading(false);
            } else if (res?.ok) {
                toast.success(isSignUp ? "Account created successfully! Redirecting..." : "Signed in successfully! Redirecting...");
                setTimeout(() => {
                    router.push("/dashboard");
                    router.refresh();
                }, 400);
            } else {
                toast.error("Something went wrong. Please try again.");
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            toast.error("Network error. Please try again.");
            setLoading(false);
        }
    };

    const handleQuickLogin = (quickPhone: string, quickPass: string) => {
        setPhone(quickPhone);
        setPassword(quickPass);
        setIsSignUp(false);
        toast.info(`Filled demo credentials (${quickPhone})`);
    };

    const tab = (active: boolean) =>
        `flex-1 rounded-full py-2.5 text-xs font-bold transition ${active ? "bg-ink-900 text-white" : "text-ink-500 hover:text-ink-900"}`;
    const field = "relative flex overflow-hidden rounded-2xl border border-line bg-surface transition focus-within:border-ink-900";
    const label = "mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-ink-500";

    return (
        <>
        <Toaster position="top-center" richColors />
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl grid-cols-1 gap-5 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:py-12">

            <section className="relative hidden overflow-hidden rounded-[2rem] bg-ink-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
                <div className="relative">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Digital Wallet</div>
                    <h2 className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight">
                        Add, send and shop from one <span className="font-serif font-normal italic text-accent">wallet</span>
                    </h2>
                </div>
                <div className="relative mx-auto my-10 flex h-48 w-80 -rotate-[5deg] flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-600 via-brand-800 to-ink-900 p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
                    <div className="flex items-center justify-between">
                        <span className="text-base font-extrabold tracking-tight">Pay<span className="text-accent">Flow</span></span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">Wallet</span>
                    </div>
                    <div>
                        <div className="mb-3 h-7 w-10 rounded-md bg-gradient-to-br from-accent to-amber-300/90" />
                        <div className="text-base font-semibold tracking-[0.18em]">•••• •••• •••• ••••</div>
                    </div>
                </div>
                <div className="relative space-y-1 text-xs text-white/60">
                    <div>PayFlow Digital Wallet &amp; E-Commerce Platform</div>
                    <div className="text-[11px] text-white/40">Portfolio Project by Akshat Singhai • Simulated Fintech Demonstration</div>
                </div>
            </section>

            <section className="flex items-center justify-center">
                <div className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-card sm:p-10">
                    <div className="mb-7 flex rounded-full bg-surface p-1">
                        <button type="button" onClick={() => setIsSignUp(false)} className={tab(!isSignUp)}>
                            Sign In
                        </button>
                        <button type="button" onClick={() => setIsSignUp(true)} className={tab(isSignUp)}>
                            Create Account
                        </button>
                    </div>

                    <div className="mb-7">
                        <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
                            {isSignUp ? "Open PayFlow Wallet" : "Welcome back"}
                        </h1>
                        <p className="mt-2 text-sm text-ink-500">
                            {isSignUp
                                ? "Enter your mobile number to create your digital wallet with ₹0 balance."
                                : "Enter your registered mobile number and password to access your wallet."}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {isSignUp && (
                            <div>
                                <label className={label}>Full Name</label>
                                <div className={field}>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your name"
                                        maxLength={40}
                                        className="w-full bg-transparent px-4 py-3 text-sm font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-500 focus:outline-none"
                                    />
                                </div>
                            </div>
                        )}
                        <div>
                            <label className={label}>Mobile Number</label>
                            <div className={field}>
                                <span className="inline-flex items-center border-r border-line px-4 text-xs font-bold text-ink-700">
                                    🇮🇳 +91
                                </span>
                                <input
                                    type="tel"
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="10-digit mobile number"
                                    className="w-full bg-transparent px-4 py-3 text-sm font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className={label}>Password</label>
                            <div className={field}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full bg-transparent px-4 py-3 pr-14 text-sm font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-500 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-500 hover:text-ink-900"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading && (
                                <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                            )}
                            <span>{loading ? "Verifying..." : isSignUp ? "Create Wallet Account" : "Sign In to Wallet"}</span>
                        </button>
                    </form>

                    <div className="mt-7 border-t border-line pt-6">
                        <div className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-ink-500">
                            Quick Demo Logins (For Reviewers)
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => handleQuickLogin("1111111111", "alice")}
                                className="flex flex-col rounded-2xl border border-line px-4 py-3 text-left text-xs transition hover:border-ink-900"
                            >
                                <span className="flex items-center justify-between font-extrabold text-ink-900">
                                    Alice <span>₹195</span>
                                </span>
                                <span className="mt-0.5 text-[11px] text-ink-500">1111111111</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleQuickLogin("2222222222", "bob")}
                                className="flex flex-col rounded-2xl border border-line px-4 py-3 text-left text-xs transition hover:border-ink-900"
                            >
                                <span className="flex items-center justify-between font-extrabold text-ink-900">
                                    Bob <span>₹25</span>
                                </span>
                                <span className="mt-0.5 text-[11px] text-ink-500">2222222222</span>
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-3 text-[11px] text-ink-500">
                        <span>256-Bit SSL</span>
                        <span>•</span>
                        <span>Row-Level Lock</span>
                        <span>•</span>
                        <span>Instant Transfer</span>
                    </div>

                    <div className="mt-4 text-center text-[11px] text-ink-500 lg:hidden">
                        Portfolio Project by Akshat Singhai • Simulated Fintech Demonstration
                    </div>
                </div>
            </section>
        </div>
        </>
    );
}
