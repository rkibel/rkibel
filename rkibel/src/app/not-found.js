import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#030712] px-4 text-slate-100">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">Lost in space</p>
        <h1 className="mt-4 text-7xl font-semibold text-white">404</h1>
        <p className="mt-4 text-xl text-slate-300">Page not found</p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full border border-cyan-300/30 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
