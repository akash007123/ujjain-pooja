import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Seo } from '../../components/common/Seo';

export function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (identifier.trim().length < 4) {
      setError('Please enter your registered email address or mobile number.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <>
      <Seo
        title="Forgot Password – Ujjain Puja"
        description="Request a simulated password reset link for your Ujjain Puja demo account."
        canonicalPath="/forgot-password"
      />
      <section className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white border border-[#E8D9C3] rounded-2xl p-8 shadow-sm">
          <h1 className="font-display text-2xl font-bold text-[#35251D]">Forgot Password</h1>
          <p className="text-sm text-[#665045] mt-1.5">
            Enter your email or mobile number to preview the password reset workflow (demo mode).
          </p>

          {sent ? (
            <div className="mt-6 bg-[#FBF2E4] border border-[#D4A64A] rounded-xl p-5 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#E87516] mx-auto" />
              <p className="text-sm font-medium text-[#35251D]">
                Simulated reset link prepared for <strong>{identifier}</strong>.
              </p>
              <Link
                to="/reset-password"
                className="inline-block px-5 py-2 rounded-lg bg-[#701F27] text-white text-xs font-semibold"
              >
                Continue to Reset Password Demo
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="forgot-id" className="block text-sm font-medium text-[#35251D] mb-1">
                  Email or Mobile Number
                </label>
                <input
                  id="forgot-id"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8D9C3] bg-[#FFF9F0]/60 text-sm"
                />
                {error && <p role="alert" className="text-xs text-[#701F27] mt-1">{error}</p>}
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#E87516] hover:bg-[#C8600D] text-white text-sm font-semibold cursor-pointer"
              >
                Send Reset Link (Demo)
              </button>
            </form>
          )}

          <p className="text-sm text-center mt-6 pt-4 border-t border-[#E8D9C3]">
            <Link to="/login" className="text-[#701F27] font-semibold hover:underline">
              Back to Sign In
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
