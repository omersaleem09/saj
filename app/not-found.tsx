import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="font-serif text-9xl text-gold-gradient">404</p>
        <h1 className="font-serif text-3xl text-white mt-4">Page Not Found</h1>
        <div className="gold-divider mt-6" />
        <p className="mt-6 text-silver-400">
          The page you're looking for doesn't exist. Perhaps it has been moved
          or deleted.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">
            Return Home
          </Link>
          <Link href="/products" className="btn-outline-gold">
            Browse Collection
          </Link>
        </div>
      </div>
    </div>
  );
}
