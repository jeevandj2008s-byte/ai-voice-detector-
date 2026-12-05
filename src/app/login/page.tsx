'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, Lock, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Card } from '@/components/ui/card';

function LoginContent() {
  const searchParams = useSearchParams();
  const rawNext = searchParams?.get('next') ?? '/app';
  const nextPath = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/app';
  const authError = searchParams?.get('error');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    authError === 'auth_callback_failed'
      ? 'Google sign-in could not be completed. Please try again.'
      : null
  );

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });

      if (oauthError) {
        setError('Unable to start Google sign-in right now. Verify Google OAuth is enabled in Supabase.');
        setLoading(false);
      }
    } catch {
      setError('Unable to connect to authentication service. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Subtle Lime Green Ambient Splash */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[460px] rounded-full bg-[#A3E635]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          Back to Truly
        </Link>

        <Card className="p-8 sm:p-10 bg-[#08080A] border border-white/15 rounded-3xl space-y-7 text-center">
          <div className="flex flex-col items-center space-y-3">
            <div className="size-14 overflow-hidden rounded-full border border-white/20 bg-black">
              <Image
                src="/images/truly-logo.jpg"
                alt="Truly logo"
                width={56}
                height={56}
                className="h-full w-full object-cover scale-125"
              />
            </div>
            <div className="text-2xl font-bold tracking-tight text-white">
              Truly<span className="text-teal">.</span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Sign in to your <span className="font-editorial text-teal text-[1.12em]">Shield</span>
            </h1>
            <p className="text-sm text-white/65 leading-relaxed">
              Authenticate securely with Google via Supabase to manage your family circle, call checks, and alerts.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-tint border border-red/40 text-red-text text-xs font-medium text-left"
            >
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full h-12 rounded-xl bg-white text-black font-semibold text-sm flex items-center justify-center gap-3 hover:bg-white/90 active:scale-[0.98] transition-[transform,background-color] duration-150 disabled:opacity-50 cursor-pointer"
          >
            <svg className="size-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{loading ? 'Redirecting to Google...' : 'Continue with Google'}</span>
          </button>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2 text-xs text-white/50">
            <div className="flex items-center justify-center gap-1.5">
              <Lock className="size-3.5 text-teal" />
              <span>Protected by Supabase Auth &amp; PostgreSQL Row-Level Security</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="size-3.5 text-teal" />
              <span>Server-verified sessions · Zero password storage</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black text-white flex items-center justify-center text-sm text-white/60">
          Loading sign-in...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
