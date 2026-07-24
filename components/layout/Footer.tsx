export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 py-10 text-white">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-xl font-bold">StudentHub AI</h2>

        <p className="mt-3 text-slate-400">
          Learn smarter with AI-powered education.
        </p>

        <p className="mt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} StudentHub AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}