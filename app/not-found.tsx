import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-primary text-white hover:bg-primary-light transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  )
}
