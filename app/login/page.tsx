import { Wordmark } from "@/components/wordmark";
import { LoginForm } from "./login-form";

export const metadata = {
  title: "Sign in — KNC",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-zinc-200">
        <div className="mx-auto w-full max-w-6xl px-6 py-5">
          <Wordmark />
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Sign in to KNC
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              Enter your credentials to access internal tools.
            </p>
          </div>
          <LoginForm />
        </div>
      </main>

      <footer className="border-t border-zinc-200 py-6">
        <div className="mx-auto w-full max-w-6xl px-6 text-center text-xs text-zinc-500">
          Internal use only.
        </div>
      </footer>
    </div>
  );
}
