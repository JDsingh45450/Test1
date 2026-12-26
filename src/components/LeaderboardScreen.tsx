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

/* Bold non-pink/violet podium rank badges */
function rankBadgeBg(rank: number): string {
  if (rank === 1) return 'bg-[#FFD60A]';
  if (rank === 2) return 'bg-[#22C3E6]';
  if (rank === 3) return 'bg-[#FF6B1A]';
  return 'bg-white';
}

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
      {/* Arcade Leaderboard Banner */}
      <section className="brutal-pop-in brutal-card bg-[#B8F229] overflow-visible relative">
        <BrutalStickerBurst
          bg="#FF6B1A"
          textColor="#111111"
          size={58}
          className="absolute -top-4 -right-2 z-20"
        >
          LIVE
        </BrutalStickerBurst>
        <div
          className="h-2.5 w-full brutal-stripes brutal-stripe-move rounded-t-[10px] border-b-[3.5px] border-[#111111]"
          aria-hidden="true"
        />
        <div className="p-4 flex items-center gap-3.5 pr-12">
          <div className="shrink-0 brutal-float-b">
            {board === 'tests' ? <BrutalCoolCat size={60} /> : <BrutalRobotMascot size={60} />}
          </div>
          <div className="bg-white border-[3px] border-[#111111] rounded-[12px] shadow-[4px_4px_0_0_#111111] px-3.5 py-2.5 flex-1 min-w-0">
            <span className="font-mono font-extrabold text-[10px] tracking-[0.12em] text-[#2563EB] uppercase block mb-0.5">
              {board === 'tests' ? 'ARENA RANKS' : 'SYLLABUS RACE'}
            </span>
            <p className="font-sans font-bold text-[13px] sm:text-[14px] leading-[1.4] text-[#111111] m-0">
              {board === 'tests'
                ? 'Marks-only board! Only official first-attempt scores count.'
                : 'See who is crushing the GATE 2028 syllabus lecture by lecture!'}
            </p>
          </div>
        </div>
      </section>

      {/* Dual Leaderboard Switcher */}
      <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="Leaderboard type">
        <button
          type="button"
          role="tab"
          aria-selected={board === 'tests'}
          onClick={() => setBoard('tests')}
          className={`brutal-btn brutal-focus min-h-[54px] px-4 font-display font-extrabold text-[16px] text-[#111111] flex items-center justify-center gap-2 cursor-pointer ${
            board === 'tests' ? 'bg-[#FFD60A]' : 'bg-white'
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
          className={`brutal-btn brutal-focus min-h-[54px] px-4 font-display font-extrabold text-[16px] text-[#111111] flex items-center justify-center gap-2 cursor-pointer ${
            board === 'syllabus' ? 'bg-[#22C3E6]' : 'bg-white'
          }`}
        >
          <BookOpen className="w-5 h-5 stroke-[2.8]" />
          <span>Syllabus</span>
        </button>
      </div>

      {board === 'tests' ? (
        <section className="flex flex-col gap-4">
          {/* Cumulative vs per-test filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedTestId('all')}
              className={`brutal-focus h-10 px-3.5 rounded-[10px] border-[3px] border-[#111111] font-display font-extrabold text-[13px] cursor-pointer transition-transform hover:-translate-y-0.5 ${
                selectedTestId === 'all'
                  ? 'bg-[#111111] text-[#FFD60A] shadow-[3px_3px_0_0_#FF6B1A]'
                  : 'bg-white text-[#111111]'
              }`}
            >
              Cumulative Total
            </button>
            {TESTS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTestId(t.id)}
                className={`brutal-focus h-10 px-3.5 rounded-[10px] border-[3px] border-[#111111] font-display font-extrabold text-[13px] cursor-pointer transition-transform hover:-translate-y-0.5 ${
                  selectedTestId === t.id
                    ? 'bg-[#111111] text-[#B8F229] shadow-[3px_3px_0_0_#22C3E6]'
                    : 'bg-white text-[#111111]'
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
                    isMe ? 'bg-[#FFF3B0]' : 'bg-white'
                  }`}
                  style={{ animationDelay: `${Math.min(idx, 6) * 45}ms` }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-[10px] border-[3px] border-[#111111] shadow-[2.5px_2.5px_0_0_#111111] font-display font-extrabold text-[17px] text-[#111111] flex items-center justify-center shrink-0 tabular-nums ${rankBadgeBg(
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
                        <span className="font-display font-extrabold text-[17px] text-[#111111] truncate">
                          {row.profile.displayName}
                        </span>
                        {isMe && (
                          <span className="bg-[#2563EB] text-white px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px]">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-sans font-bold text-[12px] text-[#111111]/75">
                        {row.testsAttempted} official {row.testsAttempted === 1 ? 'test' : 'tests'}
                        {row.gapFromLeader > 0 ? ` · -${row.gapFromLeader} behind #1` : ' · Leading'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-display font-extrabold text-[22px] leading-none text-[#111111] tabular-nums">
                      {row.totalScore}/{row.maxPossibleScore}
                    </div>
                    <div className="inline-block mt-1 px-1.5 py-0.5 rounded-[5px] border-[2px] border-[#111111] bg-[#B8F229] font-mono font-extrabold text-[11px] text-[#111111] tabular-nums">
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
            return (
              <article
                key={row.uid}
                className={`brutal-pop-in brutal-card-sm p-4 flex flex-col gap-3 ${
                  isMe ? 'bg-[#FFF3B0]' : 'bg-white'
                }`}
                style={{ animationDelay: `${Math.min(idx, 6) * 45}ms` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-[10px] border-[3px] border-[#111111] shadow-[2.5px_2.5px_0_0_#111111] font-display font-extrabold text-[17px] text-[#111111] flex items-center justify-center shrink-0 tabular-nums ${rankBadgeBg(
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
                        <span className="font-display font-extrabold text-[17px] text-[#111111] truncate">
                          {row.profile.displayName}
                        </span>
                        {isMe && (
                          <span className="bg-[#2563EB] text-white px-1.5 py-0.5 rounded-[5px] font-mono font-extrabold text-[10px]">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-sans font-bold text-[12px] text-[#111111]/75 tabular-nums">
                        {row.completedCount}/{row.totalLectures} lectures done
                        {row.gapFromLeader > 0 ? ` · -${row.gapFromLeader.toFixed(1)}% behind #1` : ''}
                      </span>
                    </div>
                  </div>

                  <span className="bg-[#5EEAA0] border-[3px] border-[#111111] shadow-[2px_2px_0_0_#111111] rounded-[10px] px-3 py-1 font-display font-extrabold text-[19px] text-[#111111] tabular-nums shrink-0">
                    {row.percentage.toFixed(1)}%
                  </span>
                </div>

                <div className="w-full h-[10px] rounded-full border-[2.5px] border-[#111111] bg-[#F6EFE2] overflow-hidden">
                  <div
                    className="h-full bg-[#22C3E6] transition-[width] duration-300"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>

                {row.subjectBreakdown.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {row.subjectBreakdown.map((sub) => (
                      <span
                        key={sub.subjectId}
                        className="bg-[#F6EFE2] border-[2px] border-[#111111] rounded-[7px] px-2.5 py-1 font-sans font-bold text-[12px] text-[#111111] tabular-nums"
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
