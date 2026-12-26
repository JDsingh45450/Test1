import { useState } from 'react';
import { ArrowLeft, FileText, FolderOpen, Lock, Play, PlayCircle, RefreshCw, Trophy } from 'lucide-react';
import { FolderAccent, TEST_FOLDERS, TestDefinition, getTestsByFolder } from '../data/tests';
import { TestScore } from '../types/platform';
import { formatMarksLabel } from '../utils/grading';
import { PandaMascot } from './mascots/PandaMascot';

interface HubScreenProps {
  uid: string;
  scores: TestScore[];
  onStartOfficial: (test: TestDefinition) => void;
  onViewReport: (test: TestDefinition) => void;
  onPracticeAgain: (test: TestDefinition) => void;
  onOpenLeaderboard: (testId?: string) => void;
}

function accentBg(accent: FolderAccent): string {
  switch (accent) {
    case 'yellow':
      return 'bg-[#FFDE38]';
    case 'lilac':
      return 'bg-[#C3ACFF]';
    case 'pink':
      return 'bg-[#FF85B5]';
    case 'mint':
      return 'bg-[#93E8BC]';
  }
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
  const folderTests = activeFolder ? getTestsByFolder(activeFolder.id) : [];

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      <PandaMascot
        size="sm"
        mood="happy"
        speech={
          activeFolder
            ? `Inside "${activeFolder.name}"! Your first attempt locks onto the leaderboard forever. After that, practice as many times as you like!`
            : 'Pick a subject folder to open your tests and DPPs. New packs drop right here!'
        }
      />

      {!activeFolder ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Test folders">
          {TEST_FOLDERS.map((folder) => {
            const tests = getTestsByFolder(folder.id);
            const completedCount = tests.filter((t) => myScoresByTest.has(t.id)).length;
            const totalMarks = tests.reduce((sum, t) => sum + t.maxScore, 0);
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => setSelectedFolderId(folder.id)}
                className="brutal-btn brutal-focus bg-white overflow-hidden p-0 text-left flex flex-col cursor-pointer"
              >
                <div
                  className={`${accentBg(folder.accent)} w-full px-5 py-4 border-b-[4px] border-[#161616] flex items-center justify-between gap-3`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FolderOpen className="w-7 h-7 stroke-[2.8] text-[#161616] shrink-0" />
                    <span className="font-display font-extrabold text-[23px] text-[#161616] truncate">
                      {folder.name}
                    </span>
                  </div>
                  <span className="bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[13px] text-[#161616] shrink-0 tabular-nums">
                    {tests.length} {tests.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-3">
                  <p className="font-sans font-bold text-[15px] text-[#161616]/85 m-0">
                    {folder.description}
                  </p>
                  <div className="flex items-center justify-between text-[13px] font-display font-extrabold text-[#161616]">
                    <span>
                      {completedCount}/{tests.length} locked
                    </span>
                    <span className="tabular-nums">{formatMarksLabel(totalMarks)}</span>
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
                  className="brutal-btn brutal-focus h-11 px-3.5 bg-white font-display font-extrabold text-[15px] text-[#161616] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[3]" />
                  <span>Folders</span>
                </button>
              )}
              <div className={`brutal-stamp ${accentBg(activeFolder.accent)} px-3.5 py-1.5 flex items-center gap-2 min-w-0`}>
                <FolderOpen className="w-5 h-5 stroke-[2.8] text-[#161616] shrink-0" />
                <h1 className="font-display font-extrabold text-[22px] text-[#161616] m-0 truncate">
                  {activeFolder.name}
                </h1>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {folderTests.map((test) => {
              const officialScore = myScoresByTest.get(test.id);
              const isLocked = Boolean(officialScore);
              const isY2K = test.theme === 'y2k';
              return (
                <article key={test.id} className="brutal-card bg-white overflow-hidden">
                  <div
                    className={`px-5 py-3.5 border-b-[4px] border-[#161616] flex flex-wrap items-center justify-between gap-2 ${
                      isLocked && !isY2K ? 'bg-[#93E8BC]' : !isY2K ? accentBg(test.accent) : ''
                    }`}
                    style={
                      isY2K
                        ? {
                            background:
                              'linear-gradient(90deg, #00E5FF 0%, #7B2FFF 38%, #FF2EA6 72%, #FFF000 100%)',
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
                      <span className="bg-[#161616] text-[#FFF8E8] px-2 py-0.5 rounded-[6px] font-display font-extrabold text-[11px] uppercase tracking-wider shrink-0">
                        {test.kind === 'dpp' ? 'DPP' : 'TEST'}
                      </span>
                      {isY2K && (
                        <span className="bg-white border-[2px] border-[#161616] text-[#140B33] px-2 py-0.5 rounded-full font-mono font-bold text-[10px] tracking-wider shrink-0">
                          Y2K ULTRA
                        </span>
                      )}
                      <h2
                        className={`font-display font-extrabold text-[21px] sm:text-[23px] m-0 break-words ${
                          isY2K ? 'text-white drop-shadow-[0_2px_0_rgba(20,11,51,0.65)]' : 'text-[#161616]'
                        }`}
                      >
                        {test.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2">
                      {isLocked && officialScore ? (
                        <span className="bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[14px] text-[#161616] flex items-center gap-1.5 tabular-nums">
                          <Lock className="w-3.5 h-3.5 stroke-[3]" />
                          <span>
                            {officialScore.score}/{officialScore.maxScore}
                          </span>
                        </span>
                      ) : (
                        <span className="bg-white border-[3px] border-[#161616] rounded-[8px] px-2.5 py-0.5 font-display font-extrabold text-[14px] text-[#161616] tabular-nums">
                          {formatMarksLabel(test.maxScore)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col gap-4">
                    <p className="font-sans font-bold text-[15px] leading-[1.45] text-[#161616]/85 m-0">
                      {test.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-display font-extrabold text-[#161616]/75">
                      <span>{test.questions.length} questions</span>
                      <span>&middot;</span>
                      <span>{formatMarksLabel(test.maxScore)}</span>
                      {isLocked && officialScore && (
                        <>
                          <span>&middot;</span>
                          <span className="text-[#161616]">
                            Official Attempt #1: {officialScore.percentage.toFixed(1)}%
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      {!isLocked ? (
                        <button
                          type="button"
                          onClick={() => onStartOfficial(test)}
                          className="brutal-btn brutal-focus min-h-[54px] px-6 bg-[#FFDE38] font-display font-extrabold text-[18px] text-[#161616] flex items-center gap-2 cursor-pointer"
                        >
                          <Play className="w-5 h-5 stroke-[3]" />
                          <span>Start Official Test</span>
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onViewReport(test)}
                            className="brutal-btn brutal-focus min-h-[52px] px-5 bg-[#C3ACFF] font-display font-extrabold text-[16px] text-[#161616] flex items-center gap-2 cursor-pointer"
                          >
                            <FileText className="w-4.5 h-4.5 stroke-[2.8]" />
                            <span>View Official Report</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onPracticeAgain(test)}
                            className="brutal-btn brutal-focus min-h-[52px] px-5 bg-[#FFDE38] font-display font-extrabold text-[16px] text-[#161616] flex items-center gap-2 cursor-pointer"
                          >
                            <RefreshCw className="w-4.5 h-4.5 stroke-[2.8]" />
                            <span>Practice Again</span>
                          </button>
                          {test.solutionVideoUrl && (
                            <a
                              href={test.solutionVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="brutal-btn brutal-focus min-h-[52px] px-5 bg-[#FF85B5] font-display font-extrabold text-[16px] text-[#161616] flex items-center gap-2 no-underline"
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
                        className="brutal-btn brutal-focus min-h-[52px] px-4 bg-white font-display font-extrabold text-[15px] text-[#161616] flex items-center gap-2 cursor-pointer"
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
