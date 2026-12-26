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
import { PandaMascot } from './mascots/PandaMascot';

interface LeaderboardScreenProps {
  currentUid: string;
  profiles: UserProfile[];
  scores: TestScore[];
  progressList: UserProgress[];
  subjects: RoadmapSubject[];
  lectures: RoadmapLecture[];
  initialTestFilter?: string;
}

function rankBadgeBg(rank: number): string {
  if (rank === 1) return 'bg-[#FFDE38]';
  if (rank === 2) return 'bg-[#C3ACFF]';
  if (rank === 3) return 'bg-[#FF85B5]';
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
    <div className="w-full flex flex-col gap-6 text-left">
      <PandaMascot
        size="sm"
        mood="cheer"
        speech={
          board === 'tests'
            ? 'Marks-only leaderboard! Nobody can peek at anyone else’s answers — only official first-attempt scores count.'
            : 'See who is crushing the GATE 2028 syllabus! Tick off lectures in the Roadmap tab to climb.'
        }
      />

      {/* Dual Leaderboard Switcher */}
      <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="Leaderboard type">
        <button
          type="button"
          role="tab"
          aria-selected={board === 'tests'}
          onClick={() => setBoard('tests')}
          className={`brutal-btn brutal-focus min-h-[54px] px-4 font-display font-extrabold text-[16px] text-[#161616] flex items-center justify-center gap-2 cursor-pointer ${
            board === 'tests' ? 'bg-[#FFDE38]' : 'bg-white'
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
          className={`brutal-btn brutal-focus min-h-[54px] px-4 font-display font-extrabold text-[16px] text-[#161616] flex items-center justify-center gap-2 cursor-pointer ${
            board === 'syllabus' ? 'bg-[#93E8BC]' : 'bg-white'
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
              className={`brutal-focus h-10 px-3.5 rounded-[10px] border-[3px] border-[#161616] font-display font-extrabold text-[13px] cursor-pointer ${
                selectedTestId === 'all'
                  ? 'bg-[#161616] text-[#FFDE38]'
                  : 'bg-white text-[#161616]'
              }`}
            >
              Cumulative Total
            </button>
            {TESTS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTestId(t.id)}
                className={`brutal-focus h-10 px-3.5 rounded-[10px] border-[3px] border-[#161616] font-display font-extrabold text-[13px] cursor-pointer ${
                  selectedTestId === t.id
                    ? 'bg-[#161616] text-[#FFDE38]'
                    : 'bg-white text-[#161616]'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {testRows.map((row) => {
              const isMe = row.uid === currentUid;
              return (
                <article
                  key={row.uid}
                  className={`brutal-card-sm p-4 flex items-center justify-between gap-3 ${
                    isMe ? 'bg-[#FFF3B8]' : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-[10px] border-[3px] border-[#161616] font-display font-extrabold text-[17px] text-[#161616] flex items-center justify-center shrink-0 tabular-nums ${rankBadgeBg(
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
                        <span className="font-display font-extrabold text-[17px] text-[#161616] truncate">
                          {row.profile.displayName}
                        </span>
                        {isMe && (
                          <span className="bg-[#161616] text-white px-1.5 py-0.5 rounded-[5px] font-display font-extrabold text-[10px]">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-sans font-bold text-[12px] text-[#161616]/75">
                        {row.testsAttempted} official {row.testsAttempted === 1 ? 'test' : 'tests'}
                        {row.gapFromLeader > 0 ? ` · -${row.gapFromLeader} behind #1` : ' · Leading'}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-display font-extrabold text-[22px] leading-none text-[#161616] tabular-nums">
                      {row.totalScore}/{row.maxPossibleScore}
                    </div>
                    <div className="font-display font-extrabold text-[12px] text-[#161616]/75 tabular-nums mt-0.5">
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
          {syllabusRows.map((row) => {
            const isMe = row.uid === currentUid;
            return (
              <article
                key={row.uid}
                className={`brutal-card-sm p-4 flex flex-col gap-3 ${
                  isMe ? 'bg-[#FFF3B8]' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-[10px] border-[3px] border-[#161616] font-display font-extrabold text-[17px] text-[#161616] flex items-center justify-center shrink-0 tabular-nums ${rankBadgeBg(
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
                        <span className="font-display font-extrabold text-[17px] text-[#161616] truncate">
                          {row.profile.displayName}
                        </span>
                        {isMe && (
                          <span className="bg-[#161616] text-white px-1.5 py-0.5 rounded-[5px] font-display font-extrabold text-[10px]">
                            YOU
                          </span>
                        )}
                      </div>
                      <span className="font-sans font-bold text-[12px] text-[#161616]/75 tabular-nums">
                        {row.completedCount}/{row.totalLectures} lectures done
                        {row.gapFromLeader > 0 ? ` · -${row.gapFromLeader.toFixed(1)}% behind #1` : ''}
                      </span>
                    </div>
                  </div>

                  <span className="bg-[#93E8BC] border-[3px] border-[#161616] rounded-[10px] px-3 py-1 font-display font-extrabold text-[19px] text-[#161616] tabular-nums shrink-0">
                    {row.percentage.toFixed(1)}%
                  </span>
                </div>

                {row.subjectBreakdown.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {row.subjectBreakdown.map((sub) => (
                      <span
                        key={sub.subjectId}
                        className="bg-[#FFF8E8] border-[2px] border-[#161616] rounded-[7px] px-2.5 py-1 font-sans font-bold text-[12px] text-[#161616] tabular-nums"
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
