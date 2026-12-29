import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Seo } from '../../components/common/Seo';

export function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <>
      <Seo
        title="Reset Password – Ujjain Puja"
        description="Reset your demo password for Ujjain Puja."
        canonicalPath="/reset-password"
      />
      <section className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white border border-[#E8D9C3] rounded-2xl p-8 shadow-sm">
          <h1 className="font-display text-2xl font-bold text-[#35251D]">Reset Password</h1>
          <p className="text-sm text-[#665045] mt-1.5">
            Simulated password reset screen. Signed-in users can update passwords directly inside
            their dashboard.
          </p>

          {done ? (
            <div className="mt-6 bg-[#FBF2E4] border border-[#D4A64A] rounded-xl p-5 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#E87516] mx-auto" />
              <p className="text-sm text-[#35251D]">Demo password reset flow completed.</p>
              <Link
                to="/login"
                className="inline-block px-5 py-2 rounded-lg bg-[#701F27] text-white text-xs font-semibold"
              >
                Return to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="reset-pwd" className="block text-sm font-medium text-[#35251D] mb-1">
                  New Password
                </label>
                <input
                  id="reset-pwd"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C3] bg-[#FFF9F0]/60 text-sm"
                />
              </div>
              <div>
                <label htmlFor="reset-confirm" className="block text-sm font-medium text-[#35251D] mb-1">
                  Confirm New Password
                </label>
                <input
                  id="reset-confirm"
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C3] bg-[#FFF9F0]/60 text-sm"
                />
              </div>
              {error && <p role="alert" className="text-xs text-[#701F27]">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white text-sm font-semibold cursor-pointer"
              >
                Update Password (Demo)
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
