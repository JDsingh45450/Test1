import { useState } from 'react';
import { BookOpen, Trophy } from 'lucide-react';
import { TESTS } from '../data/tests';
import {
  RoadmapLecture,
  RoadmapSubject,
  TestScore,
  UserProfile,
  UserProgress,
} from '../types/platform';
import {
  computeSyllabusLeaderboard,
  computeTestLeaderboard,
} from '../utils/leaderboards';
import { AnimalAvatar } from './mascots/AnimalAvatar';
import {
  BrutalCoolCat,
  BrutalRobotMascot,
  BrutalStickerBurst,
} from './brutal/BrutalDecor';

interface LeaderboardScreenProps {
  currentUid: string;
  profiles: UserProfile[];
  scores: TestScore[];
  progressList: UserProgress[];
  subjects: RoadmapSubject[];
  lectures: RoadmapLecture[];
  initialTestFilter?: string;
}

/* Harmonious podium rank badges — Ochre, Glacier, Apricot, Paper */
function rankBadgeBg(rank: number): string {
  if (rank === 1) return 'bg-[#DFA026] text-[#181615]';
  if (rank === 2) return 'bg-[#99C4D2] text-[#181615]';
  if (rank === 3) return 'bg-[#E8A87C] text-[#181615]';
  return 'bg-[#DFD4C2] text-[#181615]';
}

const PROGRESS_BAR_COLORS = ['#2E7D9A', '#7A9A6B', '#C85A32', '#4B6CB7', '#8F4A2B'];

export function LeaderboardScreen({
  currentUid,
  profiles,
  scores,
  progressList,
  subjects,
  lectures,
  initialTestFilter,
}: LeaderboardScreenProps) {
  const [board, setBoard] = useState<'tests' | 'syllabus'>('tests');
  const [selectedTestId, setSelectedTestId] = useState<string>(initialTestFilter ?? 'all');

  const testRows = computeTestLeaderboard(
    profiles,
    scores,
    TESTS,
    selectedTestId === 'all' ? undefined : selectedTestId
  );

  const syllabusRows = computeSyllabusLeaderboard(
    profiles,
    progressList,
    subjects,
    lectures
  );

  return (
    <div className="w-full flex flex-col gap-5 text-left">
      {/* Editorial Leaderboard Banner — Deep Pine Emerald */}
      <section className="brutal-pop-in brutal-card bg-[#1E5641] overflow-visible relative">
        <BrutalStickerBurst
          bg="#E8A87C"
          textColor="#181615"
          size={58}
          className="absolute -top-4 -right-2 z-20"
        >
          LIVE
        </BrutalStickerBurst>
        <div
          className="h-2.5 w-full brutal-stripes-lime brutal-stripe-move rounded-t-[10px] border-b-[3.5px] border-[#181615]"
          aria-hidden="true"
        />
        <div className="p-4 flex items-center gap-3.5 pr-12">
          <div className="shrink-0 brutal-float-b">
            {board === 'tests' ? <BrutalCoolCat size={60} /> : <BrutalRobotMascot size={60} />}
          </div>
          <div className="bg-[#FFFCF7] border-[3px] border-[#181615] rounded-[12px] shadow-[4px_4px_0_0_#181615] px-3.5 py-2.5 flex-1 min-w-0">
            <span className="font-mono font-extrabold text-[10px] tracking-[0.12em] text-[#1E5641] uppercase block mb-0.5">
              {board === 'tests' ? 'ARENA RANKS' : 'SYLLABUS RACE'}
            </span>
            <p className="font-sans font-bold text-[13px] sm:text-[14px] leading-[1.4] text-[#181615] m-0">
              {board === 'tests'
                ? 'Marks-only board! Only official first-attempt scores count.'
                : 'See who is crushing the GATE 2028 syllabus lecture by lecture!'}
            </p>
          </div>
        </div>
      </section>

      {/* Dual Leaderboard Switcher — Cerulean / Sage */}
      <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="Leaderboard type">
        <button
          type="button"
          role="tab"
          aria-selected={board === 'tests'}
          onClick={() => setBoard('tests')}
          className={`brutal-btn brutal-focus min-h-[54px] px-4 font-display font-extrabold text-[16px] flex items-center justify-center gap-2 cursor-pointer ${
            board === 'tests' ? 'bg-[#2E7D9A] text-[#FFFCF7]' : 'bg-[#FFFCF7] text-[#181615]'
          }`}
        >
          <Trophy className="w-5 h-5 stroke-[2.8]" />
          <span>Test Marks</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={board === 'syllabus'}
          onClick={() => setBoard('syllabus')}
          className={`brutal-btn brutal-focus min-h-[54px] px-4 font-display font-extrabold text-[16px] flex items-center justify-center gap-2 cursor-pointer ${
            board === 'syllabus' ? 'bg-[#7A9A6B] text-[#181615]' : 'bg-[#FFFCF7] text-[#181615]'
          }`}
        >
          <BookOpen className="w-5 h-5 stroke-[2.8]" />
          <span>Syllabus</span>
        </button>
      </div>

      {board === 'tests' ? (
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTestId('all')}
              className={`brutal-focus h-10 px-3.5 rounded-[10px] border-[3px] border-[#181615] font-display font-extrabold text-[13px] cursor-pointer transition-transform hover:-translate-y-0.5 ${
                selectedTestId === 'all'
                  ? 'bg-[#C85A32] text-[#FFFCF7] shadow-[3px_3px_0_0_#181615]'
                  : 'bg-[#FFFCF7] text-[#181615]'
              }`}
            >
              Cumulative Total
            </button>
            {TESTS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTestId(t.id)}
                className={`brutal-focus h-10 px-3.5 rounded-[10px] border-[3px] border-[#181615] font-display font-extrabold text-[13px] cursor-pointer transition-transform hover:-translate-y-0.5 ${
                  selectedTestId === t.id
                    ? `${idx % 2 === 0 ? 'bg-[#164452] text-[#F5EFE4]' : 'bg-[#4B6CB7] text-[#FFFCF7]'} shadow-[3px_3px_0_0_#181615]`
                    : 'bg-[#FFFCF7] text-[#181615]'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {testRows.map((row, idx) => {
              const isMe = row.uid === currentUid;
              return (
                <article
                  key={row.uid}
                  className={`brutal-pop-in brutal-card-sm p-4 flex items-center justify-between gap-3 ${
                    isMe ? 'bg-[#EDE3D1]' : 'bg-[#FFFCF7]'
                  }`}
                  style={{ animationDelay: `${Math.min(idx, 6) * 45}ms` }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-[10px] border-[3px] border-[#181615] shadow-[2.5px_2.5px_0_0_#181615] font-display font-extrabold text-[17px] flex items-center justify-center shrink-0 tabular-nums ${rankBadgeBg(
                        row.rank
                      )}`}
                    >
                      #{row.rank}
                    </span>
                    <AnimalAvatar
                      presetId={row.profile.presetId}
                      avatarType={row.profile.avatarType}
                      avatarData={row.profile.avatarData}
                      photoUrl={row.profile.photoUrl}
                      displayName={row.profile.displayName}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-extrabold text-[17px] text-[#181615] truncate">
                          {row.profile.displayName}
                        </span>
                        {isMe && (
                          <span className="bg-[#164452] text-[#F5EFE4] px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px]">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-sans font-bold text-[12px] text-[#4A443F]">
                        {row.testsAttempted} official {row.testsAttempted === 1 ? 'test' : 'tests'}
                        {row.gapFromLeader > 0 ? ` · -${row.gapFromLeader} behind #1` : ' · Leading'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-display font-extrabold text-[22px] leading-none text-[#181615] tabular-nums">
                      {row.totalScore}/{row.maxPossibleScore}
                    </div>
                    <div className="inline-block mt-1 px-1.5 py-0.5 rounded-[5px] border-[2px] border-[#181615] bg-[#A8BC44] font-mono font-extrabold text-[11px] text-[#181615] tabular-nums">
                      {row.percentage.toFixed(1)}%
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-3">
          {syllabusRows.map((row, idx) => {
            const isMe = row.uid === currentUid;
            const barColor = PROGRESS_BAR_COLORS[idx % PROGRESS_BAR_COLORS.length];
            return (
              <article
                key={row.uid}
                className={`brutal-pop-in brutal-card-sm p-4 flex flex-col gap-3 ${
                  isMe ? 'bg-[#EDE3D1]' : 'bg-[#FFFCF7]'
                }`}
                style={{ animationDelay: `${Math.min(idx, 6) * 45}ms` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-[10px] border-[3px] border-[#181615] shadow-[2.5px_2.5px_0_0_#181615] font-display font-extrabold text-[17px] flex items-center justify-center shrink-0 tabular-nums ${rankBadgeBg(
                        row.rank
                      )}`}
                    >
                      #{row.rank}
                    </span>
                    <AnimalAvatar
                      presetId={row.profile.presetId}
                      avatarType={row.profile.avatarType}
                      avatarData={row.profile.avatarData}
                      photoUrl={row.profile.photoUrl}
                      displayName={row.profile.displayName}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-extrabold text-[17px] text-[#181615] truncate">
                          {row.profile.displayName}
                        </span>
                        {isMe && (
                          <span className="bg-[#164452] text-[#F5EFE4] px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px]">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-sans font-bold text-[12px] text-[#4A443F] tabular-nums">
                        {row.completedCount}/{row.totalLectures} lectures done
                        {row.gapFromLeader > 0 ? ` · -${row.gapFromLeader.toFixed(1)}% behind #1` : ''}
                      </span>
                    </div>
                  </div>

                  <span className="bg-[#62B89A] border-[3px] border-[#181615] shadow-[2px_2px_0_0_#181615] rounded-[10px] px-3 py-1 font-display font-extrabold text-[19px] text-[#181615] tabular-nums shrink-0">
                    {row.percentage.toFixed(1)}%
                  </span>
                </div>

                <div className="w-full h-[10px] rounded-full border-[2.5px] border-[#181615] bg-[#F5EFE4] overflow-hidden">
                  <div
                    className="h-full transition-[width] duration-300"
                    style={{ width: `${row.percentage}%`, backgroundColor: barColor }}
                  />
                </div>

                {row.subjectBreakdown.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {row.subjectBreakdown.map((sub) => (
                      <span
                        key={sub.subjectId}
                        className="bg-[#DFD4C2] border-[2px] border-[#181615] rounded-[7px] px-2.5 py-1 font-sans font-bold text-[12px] text-[#181615] tabular-nums"
                      >
                        {sub.title}: {sub.completed}/{sub.total} ({sub.percentage.toFixed(0)}%)
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
