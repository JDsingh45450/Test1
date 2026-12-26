import { useAuth } from '../contexts/AuthContext';
import { PandaMascot } from './mascots/PandaMascot';

export function LoginScreen() {
  const { signInWithGoogle, authBusy, authError } = useAuth();

  return (
    <main className="brutal-canvas min-h-screen w-full px-5 py-8 flex items-center justify-center overflow-x-hidden">
      <div className="w-full max-w-[420px] flex flex-col items-center gap-6">
        <PandaMascot size="lg" mood="wave" />

        <section className="brutal-card bg-white w-full overflow-hidden text-left">
          <div className="h-4 w-full brutal-stripes border-b-[4px] border-[#161616]" aria-hidden="true" />
          <div className="p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="brutal-stamp bg-[#FF85B5] px-2.5 py-0.5 font-display font-extrabold text-[12px] text-[#161616] self-start tracking-wide uppercase">
                GATE 2028 Squad
              </span>
              <h1 className="font-display font-extrabold text-[34px] leading-[1.06] tracking-tight text-[#161616] m-0">
                Study Hub &amp; Quiz Arena
              </h1>
              <p className="font-sans font-bold text-[15px] leading-[1.45] text-[#161616]/80 m-0">
                First attempt locks your leaderboard marks. Practice anytime after, track lectures, and race your friends.
              </p>
            </div>

            {authError && (
              <p
                role="alert"
                className="brutal-card-sm bg-[#FF85B5] px-4 py-2.5 text-[14px] font-extrabold text-[#161616] m-0"
              >
                {authError}
              </p>
            )}

            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              disabled={authBusy}
              className="brutal-btn brutal-focus w-full min-h-[58px] px-4 bg-[#FFDE38] font-display font-extrabold text-[16px] sm:text-[18px] text-[#161616] flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span className="w-8 h-8 rounded-[8px] bg-white border-[3px] border-[#161616] flex items-center justify-center font-display font-extrabold text-[16px] text-[#161616] shrink-0">
                G
              </span>
              <span>{authBusy ? 'Signing in...' : 'Continue with Google'}</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
