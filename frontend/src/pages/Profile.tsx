import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-slate-800">Profile</h1>
          <button
            type="button"
            onClick={handleLogout}
            className="text-sm font-medium text-slate-600 hover:text-slate-800"
          >
            Sign out
          </button>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Your account</h2>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm font-medium text-slate-500">User ID</dt>
              <dd className="mt-1 text-slate-800 font-mono text-sm">{user?.userId ?? '—'}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-slate-500">
            This is a protected route. You are authenticated via JWT.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block text-sm font-medium text-slate-600 hover:text-slate-800"
          >
            ← Back to sign in
          </Link>
        </div>
      </main>
    </div>
  );
}
