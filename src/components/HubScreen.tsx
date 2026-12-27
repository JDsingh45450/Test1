import { useState } from 'react';
import { ArrowLeft, FileText, FolderOpen, Lock, Play, PlayCircle, RefreshCw, Trophy } from 'lucide-react';
import { TEST_FOLDERS, TestDefinition, getTestsByFolder } from '../data/tests';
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

/* Distinct rich editorial folder themes — zero consecutive repeats! */
const FOLDER_THEMES = [
  {
    headerBg: '#7A9A6B', // Matcha Sage
    headerText: '#181615',
    stripe: 'brutal-stripes-orange',
    burstBg: '#C85A32', // Terracotta
    burstText: '#FFFCF7',
    shadowClass: 'brutal-card-petrol',
    badgeBg: '#164452',
    badgeText: '#F5EFE4',
  },
  {
    headerBg: '#4B6CB7', // Slate Cornflower
    headerText: '#FFFCF7',
    stripe: 'brutal-stripes-apricot',
    burstBg: '#62B89A', // Eucalyptus Mint
    burstText: '#181615',
    shadowClass: 'brutal-card-orange',
    badgeBg: '#1E5641',
    badgeText: '#F5EFE4',
  },
  {
    headerBg: '#2E7D9A', // Mid-Century Cerulean
    headerText: '#FFFCF7',
    stripe: 'brutal-stripes-lime',
    burstBg: '#DFA026', // Vintage Ochre
    burstText: '#181615',
    shadowClass: 'brutal-card-pine',
    badgeBg: '#8F4A2B',
    badgeText: '#FFFCF7',
  },
  {
    headerBg: '#8F4A2B', // Rust Copper
    headerText: '#FFFCF7',
    stripe: 'brutal-stripes-sky',
    burstBg: '#99C4D2',
    burstText: '#181615',
    shadowClass: 'brutal-card-cobalt',
    badgeBg: '#164452',
    badgeText: '#F5EFE4',
  },
] as const;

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
  const activeTheme = FOLDER_THEMES[Math.max(0, activeFolderIdx) % FOLDER_THEMES.length];
  const folderTests = activeFolder ? getTestsByFolder(activeFolder.id) : [];

  return (
    <div className="w-full flex flex-col gap-5 text-left">
      {/* Mascot Crew Banner — Mid-Century Cerulean (distinct from tabs & folders!) */}
      <section className="brutal-pop-in brutal-card bg-[#2E7D9A] overflow-hidden relative">
        <div
          className="h-2.5 w-full brutal-stripes-apricot brutal-stripe-move border-b-[3.5px] border-[#181615]"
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
          <div className="bg-[#FFFCF7] border-[3px] border-[#181615] rounded-[12px] shadow-[4px_4px_0_0_#181615] px-3.5 py-2.5 flex-1 min-w-0 relative">
            <span className="font-mono font-extrabold text-[10px] tracking-[0.12em] text-[#C85A32] uppercase block mb-0.5">
              {activeFolder ? `FOLDER // ${activeFolder.name}` : 'MISSION CONTROL'}
            </span>
            <p className="font-sans font-bold text-[13px] sm:text-[14px] leading-[1.4] text-[#181615] m-0">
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
            const hasNews = tests.some((t) => t.theme === 'newspaper');
            const theme = FOLDER_THEMES[idx % FOLDER_THEMES.length];

            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => setSelectedFolderId(folder.id)}
                className={`brutal-pop-in brutal-btn brutal-focus ${theme.shadowClass} bg-[#FFFCF7] overflow-visible p-0 text-left flex flex-col cursor-pointer relative`}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <BrutalStickerBurst
                  bg={theme.burstBg}
                  textColor={theme.burstText}
                  size={54}
                  className="absolute -top-4 -right-3 z-20"
                >
                  {hasY2K && !hasNews ? 'Y2K!' : `${tests.length}X`}
                </BrutalStickerBurst>

                <div
                  className="w-full px-4 py-4 rounded-t-[10px] border-b-[3.5px] border-[#181615] flex items-center justify-between gap-2 pr-12"
                  style={{ backgroundColor: theme.headerBg, color: theme.headerText }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-10 h-10 rounded-[9px] bg-[#FFFCF7] border-[3px] border-[#181615] shadow-[2px_2px_0_0_#181615] flex items-center justify-center shrink-0">
                      <FolderOpen className="w-5 h-5 stroke-[3] text-[#181615]" />
                    </span>
                    <span className="font-display font-extrabold text-[22px] sm:text-[24px] truncate">
                      {folder.name}
                    </span>
                  </div>
                </div>

                <div className={`h-2 w-full ${theme.stripe} border-b-[3px] border-[#181615]`} aria-hidden="true" />

                <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1 justify-between">
                  <p className="font-sans font-bold text-[14px] sm:text-[15px] text-[#4A443F] m-0">
                    {folder.description}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span
                      className="rounded-[7px] px-2.5 py-1 font-mono font-extrabold text-[11px] tabular-nums border-[2px] border-[#181615]"
                      style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                    >
                      {completedCount}/{tests.length} LOCKED
                    </span>
                    <span className="bg-[#DFD4C2] border-[2.5px] border-[#181615] rounded-[7px] px-2.5 py-1 font-display font-extrabold text-[12px] text-[#181615] tabular-nums">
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
                  className="brutal-btn brutal-focus h-11 px-3.5 bg-[#DFD4C2] font-display font-extrabold text-[15px] text-[#181615] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[3]" />
                  <span>Folders</span>
                </button>
              )}
              <div
                className="brutal-stamp px-3.5 py-1.5 flex items-center gap-2 min-w-0"
                style={{ backgroundColor: activeTheme.headerBg, color: activeTheme.headerText }}
              >
                <FolderOpen className="w-5 h-5 stroke-[2.8] shrink-0" />
                <h1 className="font-display font-extrabold text-[22px] m-0 truncate">
                  {activeFolder.name}
                </h1>
              </div>
            </div>
            <BrutalAsterisk size={28} color="#A8BC44" className="hidden sm:block" />
          </div>

          <div className="flex flex-col gap-5">
            {folderTests.map((test, tIdx) => {
              const officialScore = myScoresByTest.get(test.id);
              const isLocked = Boolean(officialScore);
              const isY2K = test.theme === 'y2k';
              const isNewspaper = test.theme === 'newspaper';

              return (
                <article
                  key={test.id}
                  className={`brutal-pop-in overflow-hidden relative ${
                    isNewspaper
                      ? 'news-box-thick bg-[#FFFFFF]'
                      : 'brutal-card bg-[#FFFCF7]'
                  }`}
                  style={{ animationDelay: `${tIdx * 80}ms` }}
                >
                  <div
                    className={`px-4 sm:px-5 py-3.5 border-b-[3.5px] flex flex-wrap items-center justify-between gap-2 ${
                      isNewspaper
                        ? 'bg-[#000000] border-[#000000]'
                        : isY2K
                          ? 'bg-[#FF99D6] border-[#5B21B6]'
                          : isLocked
                            ? 'bg-[#1E5641] border-[#181615]'
                            : 'bg-[#C85A32] border-[#181615]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                      <span
                        className={`px-2 py-0.5 font-mono font-extrabold text-[11px] uppercase tracking-wider shrink-0 ${
                          isNewspaper
                            ? 'bg-[#FFFFFF] text-[#000000] border border-[#FFFFFF]'
                            : isY2K
                              ? 'rounded-[6px] bg-[#5B21B6] text-white'
                              : 'rounded-[6px] bg-[#DFD4C2] text-[#181615]'
                        }`}
                      >
                        {test.kind === 'dpp' ? 'DPP' : 'TEST'}
                      </span>
                      {isNewspaper ? (
                        <span className="border border-[#FFFFFF] text-[#FFFFFF] px-2 py-0.5 font-mono font-extrabold text-[10px] tracking-[0.14em] uppercase shrink-0">
                          PRESS B&amp;W
                        </span>
                      ) : isY2K ? (
                        <span className="bg-[#6EF2DF] border-[2px] border-[#5B21B6] text-[#2E1065] px-2 py-0.5 rounded-[6px] font-mono font-extrabold text-[10px] tracking-wider shrink-0">
                          Y2K
                        </span>
                      ) : (
                        <span className="bg-[#E8A87C] border-[2px] border-[#181615] text-[#181615] px-2 py-0.5 rounded-[6px] font-mono font-extrabold text-[10px] tracking-wider shrink-0">
                          EDITION
                        </span>
                      )}
                      <h2
                        className={`m-0 break-words ${
                          isNewspaper
                            ? 'news-font-headline font-black text-[22px] sm:text-[26px] text-[#FFFFFF]'
                            : `font-display font-extrabold text-[21px] sm:text-[24px] ${
                                isY2K ? 'text-[#2E1065]' : 'text-[#FFFCF7]'
                              }`
                        }`}
                      >
                        {test.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      {isLocked && officialScore ? (
                        <span
                          className={`bg-[#FFFFFF] border-[2.5px] px-2.5 py-0.5 font-display font-extrabold text-[14px] flex items-center gap-1.5 tabular-nums ${
                            isNewspaper
                              ? 'border-[#FFFFFF] text-[#000000]'
                              : isY2K
                                ? 'rounded-[8px] border-[#5B21B6] text-[#2E1065]'
                                : 'rounded-[8px] border-[#181615] text-[#181615]'
                          }`}
                        >
                          <Lock className="w-3.5 h-3.5 stroke-[3]" />
                          <span>
                            {officialScore.score}/{officialScore.maxScore}
                          </span>
                        </span>
                      ) : (
                        <span
                          className={`bg-[#FFFFFF] border-[2.5px] px-2.5 py-0.5 font-display font-extrabold text-[14px] tabular-nums ${
                            isNewspaper
                              ? 'border-[#FFFFFF] text-[#000000] news-font-wire text-[12px]'
                              : isY2K
                                ? 'rounded-[8px] border-[#5B21B6] text-[#2E1065]'
                                : 'rounded-[8px] border-[#181615] text-[#181615]'
                          }`}
                        >
                          {formatMarksLabel(test.maxScore)}
                        </span>
                      )}
                    </div>
                  </div>

                  {isNewspaper ? (
                    <div className="news-hatch h-2.5 w-full border-b-[2px] border-[#000000]" aria-hidden="true" />
                  ) : !isY2K ? (
                    <div
                      className="h-2.5 w-full brutal-stripes-sky brutal-stripe-move border-b-[3px] border-[#181615]"
                      aria-hidden="true"
                    />
                  ) : null}

                  <div className="p-4 sm:p-5 flex flex-col gap-4 relative">
                    {!isY2K && !isNewspaper && (
                      <div className="hidden sm:block absolute top-4 right-4 opacity-90 pointer-events-none">
                        <BrutalStripedCircle size={48} stripeColor="#99C4D2" />
                      </div>
                    )}

                    <p
                      className={`m-0 ${
                        isNewspaper
                          ? 'news-font-body text-[14px] sm:text-[15px] leading-[1.5] text-[#000000]'
                          : 'font-sans font-bold text-[15px] leading-[1.45] text-[#4A443F] sm:pr-14'
                      }`}
                    >
                      {test.description}
                    </p>

                    <div
                      className={`flex flex-wrap items-center gap-2 text-[12px] font-mono font-extrabold ${
                        isNewspaper ? 'text-[#000000]' : 'text-[#181615]'
                      }`}
                    >
                      <span
                        className={`px-2 py-0.5 border-[2px] ${
                          isNewspaper
                            ? 'bg-[#FFFFFF] border-[#000000]'
                            : 'bg-[#DFD4C2] border-[#181615] rounded-[6px]'
                        }`}
                      >
                        {test.questions.length} Qs
                      </span>
                      <span
                        className={`px-2 py-0.5 border-[2px] ${
                          isNewspaper
                            ? 'bg-[#FFFFFF] border-[#000000]'
                            : 'bg-[#DFD4C2] border-[#181615] rounded-[6px]'
                        }`}
                      >
                        {formatMarksLabel(test.maxScore)}
                      </span>
                      {isLocked && officialScore && (
                        <span
                          className={`px-2 py-0.5 border-[2px] ${
                            isNewspaper
                              ? 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                              : 'bg-[#A8BC44] border-[#181615] rounded-[6px]'
                          }`}
                        >
                          Attempt #1: {officialScore.percentage.toFixed(1)}%
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {!isLocked ? (
                        <button
                          type="button"
                          onClick={() => onStartOfficial(test)}
                          className={
                            isNewspaper
                              ? 'news-btn-ink min-h-[54px] px-6 news-font-headline font-black text-[17px] uppercase tracking-wide flex items-center gap-2 cursor-pointer'
                              : 'brutal-btn brutal-focus min-h-[54px] px-6 bg-[#164452] font-display font-extrabold text-[18px] text-[#FFFCF7] flex items-center gap-2 cursor-pointer'
                          }
                        >
                          <Play className="w-5 h-5 stroke-[3]" />
                          <span>Start Official Test</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onViewReport(test)}
                            className={
                              isNewspaper
                                ? 'news-btn-ink min-h-[52px] px-5 news-font-headline font-black text-[15px] uppercase flex items-center gap-2 cursor-pointer'
                                : 'brutal-btn brutal-focus min-h-[52px] px-5 bg-[#4B6CB7] font-display font-extrabold text-[16px] text-[#FFFCF7] flex items-center gap-2 cursor-pointer'
                            }
                          >
                            <FileText className="w-4.5 h-4.5 stroke-[2.8]" />
                            <span>View Official Report</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onPracticeAgain(test)}
                            className={
                              isNewspaper
                                ? 'news-btn min-h-[52px] px-5 news-font-headline font-black text-[15px] uppercase flex items-center gap-2 cursor-pointer'
                                : 'brutal-btn brutal-focus min-h-[52px] px-5 bg-[#7A9A6B] font-display font-extrabold text-[16px] text-[#181615] flex items-center gap-2 cursor-pointer'
                            }
                          >
                            <RefreshCw className="w-4.5 h-4.5 stroke-[2.8]" />
                            <span>Practice Again</span>
                          </button>
                          {test.solutionVideoUrl && (
                            <a
                              href={test.solutionVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={
                                isNewspaper
                                  ? 'news-btn min-h-[52px] px-5 news-font-headline font-black text-[15px] uppercase flex items-center gap-2 no-underline'
                                  : 'brutal-btn brutal-focus min-h-[52px] px-5 bg-[#C85A32] font-display font-extrabold text-[16px] text-[#FFFCF7] flex items-center gap-2 no-underline'
                              }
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
                        className={
                          isNewspaper
                            ? 'news-btn min-h-[52px] px-4 news-font-headline font-black text-[14px] uppercase flex items-center gap-2 cursor-pointer'
                            : 'brutal-btn brutal-focus min-h-[52px] px-4 bg-[#E8A87C] font-display font-extrabold text-[15px] text-[#181615] flex items-center gap-2 cursor-pointer'
                        }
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
