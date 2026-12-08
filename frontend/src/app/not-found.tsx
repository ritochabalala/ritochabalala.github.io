import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="min-h-screen grid place-items-center px-6 text-center">
            <div className="max-w-md">
                <p className="text-xs uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">404</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    Page not found
                </h1>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                    The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link href="/" className="btn-primary">Back to home</Link>
                    <Link href="/#projects" className="btn-ghost">Projects</Link>
                    <Link href="/#contact" className="btn-ghost">Contact</Link>
                </div>
            </div>
        </main>
    );
}
