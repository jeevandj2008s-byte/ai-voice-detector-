import Link from "next/link";
import { Wordmark } from "@/components/layout/wordmark";

export function PublicFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-black text-white select-none">
      <div className="container-vaanix py-12 sm:py-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <div className="max-w-sm">
            <Wordmark size="md" />
            <p className="mt-3 text-sm text-white/55 leading-relaxed">
              Real-time acoustic AI voice-clone verification and family impersonation shield.
              Catch deepfake scams during the call — before the money moves.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h5 className="font-semibold text-white/85 uppercase tracking-[0.12em] text-[11px] mb-3">
                Product
              </h5>
              <ul className="space-y-2 text-white/55">
                <li>
                  <Link href="/how-it-works" className="hover:text-white transition-colors">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="/try" className="hover:text-white transition-colors">
                    Try a check
                  </Link>
                </li>
                <li>
                  <Link href="/radar" className="hover:text-white transition-colors">
                    Scam Radar
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-white/85 uppercase tracking-[0.12em] text-[11px] mb-3">
                Developers
              </h5>
              <ul className="space-y-2 text-white/55">
                <li>
                  <Link href="/developers" className="hover:text-white transition-colors">
                    API Docs
                  </Link>
                </li>
                <li>
                  <Link href="/app" className="hover:text-white transition-colors">
                    Console
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-white/85 uppercase tracking-[0.12em] text-[11px] mb-3">
                Trust &amp; Security
              </h5>
              <ul className="space-y-2 text-white/55">
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <a
                    href="https://cybercrime.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Cyber Crime Portal →
                  </a>
                </li>
                <li>
                  <Link href="/r/call1930" className="hover:text-white transition-colors">
                    Helpline 1930
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} Truly. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/developers" className="hover:text-white transition-colors">
              API
            </Link>
            <Link href="/r/call1930" className="hover:text-white transition-colors">
              Helpline 1930
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
