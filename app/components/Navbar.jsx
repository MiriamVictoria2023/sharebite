import Link from 'next/link';
export default function Navbar() {
  const user = typeof window !== 'undefined' && localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
  return (
    <nav className="bg-white border-b">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/"><a className="font-bold text-green-700">ShareBite</a></Link>
        <div className="flex items-center gap-3">
          <Link href="/donate"><a>Donate</a></Link>
          <Link href="/request"><a>Request</a></Link>
          <Link href="/impact"><a>Impact</a></Link>
          {user ? <Link href="/dashboard"><a className="px-3 py-1 bg-green-600 text-white rounded">Dashboard</a></Link> : <Link href="/login"><a className="px-3 py-1 border rounded">Login</a></Link>}
        </div>
      </div>
    </nav>
  );
}
