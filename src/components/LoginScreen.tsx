import { useAuth } from '../contexts/AuthContext';
import {
  BrutalAsterisk,
  BrutalBackdropShapes,
  BrutalCoolCat,
  BrutalMugBuddy,
  BrutalPlusStamp,
  BrutalRobotMascot,
  BrutalStickerBurst,
  BrutalStripedCircle,
  BrutalZigZag,
} from './brutal/BrutalDecor';

export function LoginScreen() {
  const { signInWithGoogle, authBusy, authError } = useAuth();

  return (
    <div className="brutal-canvas min-h-screen w-full flex flex-col overflow-x-hidden relative">
      <BrutalBackdropShapes />

      <main className="relative z-10 flex-1 w-full px-4 sm:px-6 py-7 sm:py-11 flex items-center justify-center">
        <div className="w-full max-w-[490px] flex flex-col gap-5 text-left">
          {/* Editorial Top Header Strip */}
          <div className="brutal-pop-in flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 bg-[#164452] border-[3px] border-[#181615] rounded-[9px] shadow-[3px_3px_0_0_#C85A32] flex items-center justify-center font-mono font-extrabold text-[15px] text-[#F5EFE4] shrink-0">
                G/
              </span>
              <span className="font-display font-extrabold text-[22px] tracking-tight text-[#181615]">
                GATE <span className="text-[#4B6CB7]">2028</span>
              </span>
            </div>

            <span className="brutal-stamp bg-[#62B89A] px-2.5 py-1 font-mono font-extrabold text-[10px] sm:text-[11px] text-[#181615] uppercase tracking-wider shrink-0">
              Any Gmail Works
            </span>
          </div>

          {/* Oversized Stacked Poster Headline */}
          <div className="brutal-pop-in relative py-1" style={{ animationDelay: '60ms' }}>
            <div className="absolute -top-3 right-0 sm:right-2 pointer-events-none">
              <BrutalStripedCircle size={74} stripeColor="#E8A87C" />
            </div>
            <div className="absolute bottom-1 right-3 sm:right-6 rotate-[12deg] pointer-events-none">
              <BrutalPlusStamp size={38} color="#4B6CB7" />
            </div>

            <div className="relative z-10 flex flex-col leading-[0.95] select-none">
              <span className="font-display font-extrabold text-[44px] sm:text-[56px] tracking-tight text-[#181615]">
                COMPILE
              </span>
              <span className="font-display font-extrabold text-[46px] sm:text-[58px] tracking-tight text-[#C85A32] brutal-text-outline my-0.5">
                YOUR
              </span>
              <span className="font-display font-extrabold text-[44px] sm:text-[56px] tracking-tight text-[#164452] flex items-center gap-2">
                <span>RANK.</span>
                <BrutalAsterisk size={36} color="#A8BC44" />
              </span>
            </div>
          </div>

          {/* Mascot Squad Stage — Mid-Century Cerulean + Apricot Starburst */}
          <div
            className="brutal-pop-in brutal-card bg-[#2E7D9A] p-3.5 sm:p-4 flex items-center justify-between gap-2 relative overflow-visible"
            style={{ animationDelay: '120ms' }}
          >
            <BrutalStickerBurst
              bg="#E8A87C"
              textColor="#181615"
              size={68}
              className="absolute -top-6 -right-1.5 z-20"
            >
              <span className="text-[10px] tracking-tight">SQUAD</span>
            </BrutalStickerBurst>

            <div className="flex items-end justify-around w-full gap-1 pt-1">
              <div className="brutal-float-a flex flex-col items-center">
                <BrutalRobotMascot size={72} />
                <span className="mt-1 bg-[#164452] text-[#FFFCF7] px-2.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px] tracking-wider border-[1.5px] border-[#181615]">
                  BOT
                </span>
              </div>
              <div className="brutal-float-b flex flex-col items-center">
                <BrutalCoolCat size={72} />
                <span className="mt-1 bg-[#1E5641] text-[#FFFCF7] px-2.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px] tracking-wider border-[1.5px] border-[#181615]">
                  CAT
                </span>
              </div>
              <div className="brutal-float-a flex flex-col items-center">
                <BrutalMugBuddy size={72} />
                <span className="mt-1 bg-[#8F4A2B] text-[#FFFCF7] px-2.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px] tracking-wider border-[1.5px] border-[#181615]">
                  FUEL
                </span>
              </div>
            </div>
          </div>

          {/* Sign-In Action Poster Card */}
          <section
            className="brutal-pop-in brutal-card bg-[#FFFCF7] w-full overflow-hidden relative"
            style={{ animationDelay: '180ms' }}
          >
            <div
              className="h-3 w-full brutal-stripes-sage brutal-stripe-move border-b-[3.5px] border-[#181615]"
              aria-hidden="true"
            />
            <div className="p-5 sm:p-6 flex flex-col gap-4">
              <p className="font-sans font-bold text-[15px] leading-[1.45] text-[#4A443F] m-0 border-l-[5px] border-[#C85A32] pl-3">
                First attempt locks your leaderboard marks. Practice anytime after, tick off lectures, and race the squad.
              </p>

              {/* 3 Distinct Rich Stat Tiles */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#164452] text-[#FFFCF7] rounded-[9px] px-2.5 py-2 text-center border-[2.5px] border-[#181615] shadow-[2.5px_2.5px_0_0_#181615]">
                  <span className="font-display font-extrabold text-[18px] leading-none text-[#DFA026] block tabular-nums">
                    02
                  </span>
                  <span className="font-mono font-bold text-[9px] uppercase tracking-wider">
                    Packs
                  </span>
                </div>
                <div className="bg-[#7A9A6B] text-[#181615] rounded-[9px] px-2.5 py-2 text-center border-[2.5px] border-[#181615] shadow-[2.5px_2.5px_0_0_#181615]">
                  <span className="font-display font-extrabold text-[18px] leading-none block">
                    ∞
                  </span>
                  <span className="font-mono font-extrabold text-[9px] uppercase tracking-wider">
                    Practice
                  </span>
                </div>
                <div className="bg-[#4B6CB7] text-[#FFFCF7] rounded-[9px] px-2.5 py-2 text-center border-[2.5px] border-[#181615] shadow-[2.5px_2.5px_0_0_#181615]">
                  <span className="font-display font-extrabold text-[18px] leading-none block">
                    #1
                  </span>
                  <span className="font-mono font-bold text-[9px] uppercase tracking-wider">
                    Live Ranks
                  </span>
                </div>
              </div>

              {authError && (
                <p
                  role="alert"
                  className="brutal-card-sm bg-[#B83227] text-[#FFFCF7] px-4 py-2.5 text-[14px] font-extrabold m-0"
                >
                  {authError}
                </p>
              )}

              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={authBusy}
                className="brutal-btn brutal-focus w-full min-h-[58px] px-4 bg-[#C85A32] font-display font-extrabold text-[16px] sm:text-[18px] text-[#FFFCF7] flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span className="w-8 h-8 rounded-[8px] bg-[#FFFCF7] border-[3px] border-[#181615] flex items-center justify-center font-display font-extrabold text-[16px] text-[#181615] shrink-0">
                  G
                </span>
                <span>{authBusy ? 'Signing in...' : 'Continue with Google'}</span>
              </button>
            </div>
          </section>

          <div className="flex items-center justify-between px-1" aria-hidden="true">
            <BrutalZigZag width={58} color="#2E7D9A" />
            <span className="font-mono font-extrabold text-[10px] tracking-[0.16em] text-[#4A443F] uppercase">
              Study Hub · Edition 02
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
