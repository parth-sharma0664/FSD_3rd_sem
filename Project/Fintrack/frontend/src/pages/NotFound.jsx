import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <h1 className="text-6xl font-bold text-emerald-600">404</h1>
      <p className="mt-3 text-lg text-slate-600">Page not found</p>
      <Link to="/" className="mt-6 px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium">Back to Home</Link>
    </div>
  );
}
