import { useAuth } from '../contexts/AuthContext';
import {
  BrutalAsterisk,
  BrutalBackdropShapes,
  BrutalCoolCat,
  BrutalMarquee,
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
      <BrutalMarquee />
      <BrutalBackdropShapes />

      <main className="relative z-10 flex-1 w-full px-4 sm:px-6 py-6 sm:py-10 flex items-center justify-center">
        <div className="w-full max-w-[490px] flex flex-col gap-5 text-left">
          {/* Editorial Zine Top Header Strip */}
          <div className="brutal-pop-in flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 bg-[#111111] border-[3px] border-[#111111] rounded-[9px] shadow-[3px_3px_0_0_#FF6B1A] flex items-center justify-center font-mono font-extrabold text-[15px] text-[#FFD60A] shrink-0">
                G/
              </span>
              <span className="font-display font-extrabold text-[22px] tracking-tight text-[#111111]">
                GATE <span className="text-[#2563EB]">2028</span>
              </span>
            </div>

            <span className="brutal-stamp bg-[#B8F229] px-2.5 py-1 font-mono font-extrabold text-[10px] sm:text-[11px] text-[#111111] uppercase tracking-wider shrink-0">
              Any Gmail Works
            </span>
          </div>

          {/* Oversized Stacked Poster Headline */}
          <div className="brutal-pop-in relative py-1" style={{ animationDelay: '60ms' }}>
            <div className="absolute -top-3 right-0 sm:right-2 pointer-events-none">
              <BrutalStripedCircle size={74} stripeColor="#FF6B1A" />
            </div>
            <div className="absolute bottom-1 right-3 sm:right-6 rotate-[12deg] pointer-events-none">
              <BrutalPlusStamp size={38} color="#2563EB" />
            </div>

            <div className="relative z-10 flex flex-col leading-[0.95] select-none">
              <span className="font-display font-extrabold text-[44px] sm:text-[56px] tracking-tight text-[#111111]">
                COMPILE
              </span>
              <span className="font-display font-extrabold text-[46px] sm:text-[58px] tracking-tight text-[#FFD60A] brutal-text-outline my-0.5">
                YOUR
              </span>
              <span className="font-display font-extrabold text-[44px] sm:text-[56px] tracking-tight text-[#111111] flex items-center gap-2">
                <span>RANK.</span>
                <BrutalAsterisk size={36} color="#B8F229" />
              </span>
            </div>
          </div>

          {/* Mascot Squad Stage */}
          <div
            className="brutal-pop-in brutal-card bg-[#22C3E6] p-3.5 sm:p-4 flex items-center justify-between gap-2 relative overflow-visible"
            style={{ animationDelay: '120ms' }}
          >
            <BrutalStickerBurst
              bg="#FFD60A"
              size={62}
              className="absolute -top-5 -right-3 z-20"
            >
              SQUAD
            </BrutalStickerBurst>

            <div className="flex items-end justify-around w-full gap-1 pt-1">
              <div className="brutal-float-a flex flex-col items-center">
                <BrutalRobotMascot size={72} />
                <span className="mt-1 bg-[#111111] text-[#B8F229] px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[9px]">
                  BOT
                </span>
              </div>
              <div className="brutal-float-b flex flex-col items-center">
                <BrutalCoolCat size={72} />
                <span className="mt-1 bg-[#111111] text-[#FFD60A] px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[9px]">
                  CAT
                </span>
              </div>
              <div className="brutal-float-a flex flex-col items-center">
                <BrutalMugBuddy size={72} />
                <span className="mt-1 bg-[#111111] text-[#FF6B1A] px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[9px]">
                  FUEL
                </span>
              </div>
            </div>
          </div>

          {/* Sign-In Action Poster Card */}
          <section
            className="brutal-pop-in brutal-card bg-white w-full overflow-hidden relative"
            style={{ animationDelay: '180ms' }}
          >
            <div
              className="h-3.5 w-full brutal-stripes brutal-stripe-move border-b-[4px] border-[#111111]"
              aria-hidden="true"
            />
            <div className="p-5 sm:p-6 flex flex-col gap-4">
              <p className="font-sans font-bold text-[15px] leading-[1.45] text-[#111111]/85 m-0 border-l-[5px] border-[#FF6B1A] pl-3">
                First attempt locks your leaderboard marks. Practice anytime after, tick off lectures, and race the squad.
              </p>

              {/* Micro Stat Blocks (echoing Ref #1!) */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#111111] text-white rounded-[9px] px-2.5 py-2 text-center border-[2.5px] border-[#111111]">
                  <span className="font-display font-extrabold text-[18px] leading-none text-[#FFD60A] block tabular-nums">
                    02
                  </span>
                  <span className="font-mono font-bold text-[9px] uppercase tracking-wider">
                    Packs
                  </span>
                </div>
                <div className="bg-[#B8F229] text-[#111111] rounded-[9px] px-2.5 py-2 text-center border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0_0_#111111]">
                  <span className="font-display font-extrabold text-[18px] leading-none block">
                    ∞
                  </span>
                  <span className="font-mono font-extrabold text-[9px] uppercase tracking-wider">
                    Practice
                  </span>
                </div>
                <div className="bg-[#2563EB] text-white rounded-[9px] px-2.5 py-2 text-center border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0_0_#111111]">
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
                  className="brutal-card-sm bg-[#FF4238] text-white px-4 py-2.5 text-[14px] font-extrabold m-0"
                >
                  {authError}
                </p>
              )}

              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={authBusy}
                className="brutal-btn brutal-focus w-full min-h-[58px] px-4 bg-[#FFD60A] font-display font-extrabold text-[16px] sm:text-[18px] text-[#111111] flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span className="w-8 h-8 rounded-[8px] bg-white border-[3px] border-[#111111] flex items-center justify-center font-display font-extrabold text-[16px] text-[#111111] shrink-0">
                  G
                </span>
                <span>{authBusy ? 'Signing in...' : 'Continue with Google'}</span>
              </button>
            </div>
          </section>

          <div className="flex items-center justify-between px-1" aria-hidden="true">
            <BrutalZigZag width={58} color="#FF6B1A" />
            <span className="font-mono font-extrabold text-[10px] tracking-[0.16em] text-[#111111]/70 uppercase">
              Study Hub · Arena v2
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
