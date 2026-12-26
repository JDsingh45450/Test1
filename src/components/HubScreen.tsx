import { useState } from 'react';
import { ArrowLeft, FileText, FolderOpen, Lock, Play, PlayCircle, RefreshCw, Trophy } from 'lucide-react';
import { FolderAccent, TEST_FOLDERS, TestDefinition, getTestsByFolder } from '../data/tests';
import { TestScore } from '../types/platform';
import { formatMarksLabel } from '../utils/grading';
import {
  BrutalAsterisk,
  BrutalCoolCat,
  BrutalMugBuddy,
  BrutalRobotMascot,
  BrutalStickerBurst,
  BrutalStripedCircle,
} from './brutal/BrutalDecor';

interface HubScreenProps {
  uid: string;
  scores: TestScore[];
  onStartOfficial: (test: TestDefinition) => void;
  onViewReport: (test: TestDefinition) => void;
  onPracticeAgain: (test: TestDefinition) => void;
  onOpenLeaderboard: (testId?: string) => void;
}

/* Vibrant non-pink/violet folder palette */
function accentBg(accent: FolderAccent, idx = 0): string {
  if (idx % 4 === 1) return 'bg-[#22C3E6]';
  switch (accent) {
    case 'yellow':
      return 'bg-[#FFD60A]';
    case 'lilac':
      return 'bg-[#22C3E6]';
    case 'pink':
      return 'bg-[#FF6B1A]';
    case 'mint':
      return 'bg-[#B8F229]';
  }
}

function stripeForFolder(idx: number): string {
  return idx % 2 === 0 ? 'brutal-stripes-lime' : 'brutal-stripes-orange';
}

export function HubScreen({
  uid,
  scores,
  onStartOfficial,
  onViewReport,
  onPracticeAgain,
  onOpenLeaderboard,
}: HubScreenProps) {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(
    TEST_FOLDERS.length === 1 ? TEST_FOLDERS[0].id : null
  );

  const myScoresByTest = new Map<string, TestScore>();
  for (const s of scores) {
    if (s.uid === uid) myScoresByTest.set(s.testId, s);
  }

  const activeFolder = selectedFolderId
    ? TEST_FOLDERS.find((f) => f.id === selectedFolderId) ?? null
    : null;
  const activeFolderIdx = activeFolder
    ? TEST_FOLDERS.findIndex((f) => f.id === activeFolder.id)
    : 0;
  const folderTests = activeFolder ? getTestsByFolder(activeFolder.id) : [];

  return (
    <div className="w-full flex flex-col gap-5 text-left">
      {/* Mascot Crew Banner (Robot + Cat + Speech Poster) */}
      <section className="brutal-pop-in brutal-card bg-[#FFD60A] overflow-hidden relative">
        <div
          className="h-2.5 w-full brutal-stripes-cobalt brutal-stripe-move border-b-[3.5px] border-[#111111]"
          aria-hidden="true"
        />
        <div className="p-4 flex items-center gap-3 sm:gap-4">
          <div className="shrink-0 brutal-float-a">
            {activeFolder ? (
              <BrutalCoolCat size={62} />
            ) : (
              <BrutalRobotMascot size={64} />
            )}
          </div>
          <div className="bg-white border-[3px] border-[#111111] rounded-[12px] shadow-[4px_4px_0_0_#111111] px-3.5 py-2.5 flex-1 min-w-0 relative">
            <span className="font-mono font-extrabold text-[10px] tracking-[0.12em] text-[#2563EB] uppercase block mb-0.5">
              {activeFolder ? `FOLDER // ${activeFolder.name}` : 'MISSION CONTROL'}
            </span>
            <p className="font-sans font-bold text-[13px] sm:text-[14px] leading-[1.4] text-[#111111] m-0">
              {activeFolder
                ? 'First attempt locks onto the leaderboard forever. Practice as many times as you want after!'
                : 'Pick a subject folder to launch your tests & DPPs. Stack marks and climb #1!'}
            </p>
          </div>
          <div className="hidden sm:block shrink-0">
            <BrutalMugBuddy size={58} />
          </div>
        </div>
      </section>

      {!activeFolder ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5" aria-label="Test folders">
          {TEST_FOLDERS.map((folder, idx) => {
            const tests = getTestsByFolder(folder.id);
            const completedCount = tests.filter((t) => myScoresByTest.has(t.id)).length;
            const totalMarks = tests.reduce((sum, t) => sum + t.maxScore, 0);
            const hasY2K = tests.some((t) => t.theme === 'y2k');
            const headerBg = idx === 0 ? 'bg-[#FFD60A]' : 'bg-[#B8F229]';
            const cardShadow = idx === 0 ? 'brutal-card-orange' : 'brutal-card-cobalt';

            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => setSelectedFolderId(folder.id)}
                className={`brutal-pop-in brutal-btn brutal-focus ${cardShadow} bg-white overflow-visible p-0 text-left flex flex-col cursor-pointer relative`}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {/* Floating starburst corner sticker */}
                <BrutalStickerBurst
                  bg={hasY2K ? '#22C3E6' : '#FF6B1A'}
                  textColor="#111111"
                  size={54}
                  className="absolute -top-4 -right-3 z-20"
                >
                  {hasY2K ? 'Y2K!' : `${tests.length}X`}
                </BrutalStickerBurst>

                <div
                  className={`${headerBg} w-full px-4 py-4 rounded-t-[10px] border-b-[4px] border-[#111111] flex items-center justify-between gap-2 pr-12`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-10 h-10 rounded-[9px] bg-white border-[3px] border-[#111111] shadow-[2px_2px_0_0_#111111] flex items-center justify-center shrink-0">
                      <FolderOpen className="w-5 h-5 stroke-[3] text-[#111111]" />
                    </span>
                    <span className="font-display font-extrabold text-[22px] sm:text-[24px] text-[#111111] truncate">
                      {folder.name}
                    </span>
                  </div>
                </div>

                <div className={`h-2 w-full ${stripeForFolder(idx)} border-b-[3px] border-[#111111]`} aria-hidden="true" />

                <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1 justify-between">
                  <p className="font-sans font-bold text-[14px] sm:text-[15px] text-[#111111]/85 m-0">
                    {folder.description}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="bg-[#111111] text-[#FFD60A] rounded-[7px] px-2.5 py-1 font-mono font-extrabold text-[11px] tabular-nums">
                      {completedCount}/{tests.length} LOCKED
                    </span>
                    <span className="bg-[#F6EFE2] border-[2.5px] border-[#111111] rounded-[7px] px-2.5 py-1 font-display font-extrabold text-[12px] text-[#111111] tabular-nums">
                      {formatMarksLabel(totalMarks)}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      ) : (
        <section className="flex flex-col gap-4" aria-label={`Contents of ${activeFolder.name}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {TEST_FOLDERS.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSelectedFolderId(null)}
                  className="brutal-btn brutal-focus h-11 px-3.5 bg-white font-display font-extrabold text-[15px] text-[#111111] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[3]" />
                  <span>Folders</span>
                </button>
              )}
              <div
                className={`brutal-stamp ${accentBg(activeFolder.accent, activeFolderIdx)} px-3.5 py-1.5 flex items-center gap-2 min-w-0`}
              >
                <FolderOpen className="w-5 h-5 stroke-[2.8] text-[#111111] shrink-0" />
                <h1 className="font-display font-extrabold text-[22px] text-[#111111] m-0 truncate">
                  {activeFolder.name}
                </h1>
              </div>
            </div>
            <BrutalAsterisk size={28} color="#B8F229" className="hidden sm:block" />
          </div>

          <div className="flex flex-col gap-5">
            {folderTests.map((test, tIdx) => {
              const officialScore = myScoresByTest.get(test.id);
              const isLocked = Boolean(officialScore);
              const isY2K = test.theme === 'y2k';

              return (
                <article
                  key={test.id}
                  className="brutal-pop-in brutal-card bg-white overflow-hidden relative"
                  style={{ animationDelay: `${tIdx * 80}ms` }}
                >
                  <div
                    className={`px-4 sm:px-5 py-3.5 border-b-[4px] flex flex-wrap items-center justify-between gap-2 ${
                      isY2K
                        ? 'bg-[#FF99D6] border-[#5B21B6]'
                        : isLocked
                          ? 'bg-[#5EEAA0] border-[#111111]'
                          : 'bg-[#FF6B1A] border-[#111111]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                      <span
                        className={`px-2 py-0.5 rounded-[6px] font-mono font-extrabold text-[11px] uppercase tracking-wider shrink-0 ${
                          isY2K
                            ? 'bg-[#5B21B6] text-white'
                            : 'bg-[#111111] text-[#FFD60A]'
                        }`}
                      >
                        {test.kind === 'dpp' ? 'DPP' : 'TEST'}
                      </span>
                      {isY2K ? (
                        <span className="bg-[#6EF2DF] border-[2px] border-[#5B21B6] text-[#2E1065] px-2 py-0.5 rounded-[6px] font-mono font-extrabold text-[10px] tracking-wider shrink-0">
                          Y2K
                        </span>
                      ) : (
                        <span className="bg-[#B8F229] border-[2px] border-[#111111] text-[#111111] px-2 py-0.5 rounded-[6px] font-mono font-extrabold text-[10px] tracking-wider shrink-0">
                          ZINE
                        </span>
                      )}
                      <h2
                        className={`font-display font-extrabold text-[21px] sm:text-[24px] m-0 break-words ${
                          isY2K ? 'text-[#2E1065]' : 'text-[#111111]'
                        }`}
                      >
                        {test.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      {isLocked && officialScore ? (
                        <span
                          className={`bg-white border-[3px] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[14px] flex items-center gap-1.5 tabular-nums ${
                            isY2K
                              ? 'border-[#5B21B6] text-[#2E1065]'
                              : 'border-[#111111] text-[#111111]'
                          }`}
                        >
                          <Lock className="w-3.5 h-3.5 stroke-[3]" />
                          <span>
                            {officialScore.score}/{officialScore.maxScore}
                          </span>
                        </span>
                      ) : (
                        <span
                          className={`bg-white border-[3px] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[14px] tabular-nums ${
                            isY2K
                              ? 'border-[#5B21B6] text-[#2E1065]'
                              : 'border-[#111111] text-[#111111]'
                          }`}
                        >
                          {formatMarksLabel(test.maxScore)}
                        </span>
                      )}
                    </div>
                  </div>

                  {!isY2K && (
                    <div
                      className="h-2.5 w-full brutal-stripes brutal-stripe-move border-b-[3px] border-[#111111]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="p-4 sm:p-5 flex flex-col gap-4 relative">
                    {!isY2K && (
                      <div className="hidden sm:block absolute top-4 right-4 opacity-90 pointer-events-none">
                        <BrutalStripedCircle size={48} stripeColor="#22C3E6" />
                      </div>
                    )}

                    <p className="font-sans font-bold text-[15px] leading-[1.45] text-[#111111]/85 m-0 sm:pr-14">
                      {test.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono font-extrabold text-[#111111]">
                      <span className="bg-[#F6EFE2] border-[2px] border-[#111111] rounded-[6px] px-2 py-0.5">
                        {test.questions.length} Qs
                      </span>
                      <span className="bg-[#F6EFE2] border-[2px] border-[#111111] rounded-[6px] px-2 py-0.5">
                        {formatMarksLabel(test.maxScore)}
                      </span>
                      {isLocked && officialScore && (
                        <span className="bg-[#B8F229] border-[2px] border-[#111111] rounded-[6px] px-2 py-0.5">
                          Attempt #1: {officialScore.percentage.toFixed(1)}%
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {!isLocked ? (
                        <button
                          type="button"
                          onClick={() => onStartOfficial(test)}
                          className="brutal-btn brutal-focus min-h-[54px] px-6 bg-[#FFD60A] font-display font-extrabold text-[18px] text-[#111111] flex items-center gap-2 cursor-pointer"
                        >
                          <Play className="w-5 h-5 stroke-[3]" />
                          <span>Start Official Test</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onViewReport(test)}
                            className="brutal-btn brutal-focus min-h-[52px] px-5 bg-[#22C3E6] font-display font-extrabold text-[16px] text-[#111111] flex items-center gap-2 cursor-pointer"
                          >
                            <FileText className="w-4.5 h-4.5 stroke-[2.8]" />
                            <span>View Official Report</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onPracticeAgain(test)}
                            className="brutal-btn brutal-focus min-h-[52px] px-5 bg-[#B8F229] font-display font-extrabold text-[16px] text-[#111111] flex items-center gap-2 cursor-pointer"
                          >
                            <RefreshCw className="w-4.5 h-4.5 stroke-[2.8]" />
                            <span>Practice Again</span>
                          </button>
                          {test.solutionVideoUrl && (
                            <a
                              href={test.solutionVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="brutal-btn brutal-focus min-h-[52px] px-5 bg-[#FF6B1A] font-display font-extrabold text-[16px] text-[#111111] flex items-center gap-2 no-underline"
                            >
                              <PlayCircle className="w-4.5 h-4.5 stroke-[2.8]" />
                              <span>Solution Video</span>
                            </a>
                          )}
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenLeaderboard(test.id)}
                        className="brutal-btn brutal-focus min-h-[52px] px-4 bg-white font-display font-extrabold text-[15px] text-[#111111] flex items-center gap-2 cursor-pointer"
                      >
                        <Trophy className="w-4 h-4 stroke-[2.8]" />
                        <span>Marks</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
