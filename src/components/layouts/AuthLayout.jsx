import { Link } from "react-router";
import { PencilLine } from "lucide-react";

function AuthLayout({ children }) {
  // L4 => View
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-page items-center px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-ink">
            <PencilLine className="size-6 text-primary" aria-hidden="true" />
            Blog
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-page px-4 py-10">
        <div className="mx-auto max-w-md">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
