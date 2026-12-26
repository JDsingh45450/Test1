import { useCallback, useEffect, useState } from 'react';
import { BookOpen, FolderOpen, RefreshCw, Trophy } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoginScreen } from './components/LoginScreen';
import { HubScreen } from './components/HubScreen';
import { RoadmapScreen } from './components/RoadmapScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { ProfileModal } from './components/ProfileModal';
import { QuizMode, QuizRunner } from './components/QuizRunner';
import { AnimalAvatar } from './components/mascots/AnimalAvatar';
import { PandaMascot } from './components/mascots/PandaMascot';
import { TestDefinition } from './data/tests';
import {
  CohortSnapshot,
  fetchCohortSnapshot,
  fetchMyAttempt,
  saveUserProgress,
} from './services/firestoreData';
import { TestAttempt } from './types/platform';
import {
  BrutalAsterisk,
  BrutalBackdropShapes,
} from './components/brutal/BrutalDecor';

type Tab = 'tests' | 'roadmap' | 'leaderboard';

interface ActiveQuiz {
  test: TestDefinition;
  mode: QuizMode;
  attempt?: TestAttempt | null;
}

const EMPTY_COHORT: CohortSnapshot = {
  profiles: [],
  scores: [],
  progressList: [],
  subjects: [],
  chapters: [],
  lectures: [],
};

function PlatformShell() {
  const { user, profile, authReady, isAdmin } = useAuth();
  const [tab, setTab] = useState<Tab>('tests');
  const [leaderboardTestFilter, setLeaderboardTestFilter] = useState<string | undefined>(undefined);
  const [cohort, setCohort] = useState<CohortSnapshot>(EMPTY_COHORT);
  const [loadingCohort, setLoadingCohort] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuiz | null>(null);
  const [loadingReport, setLoadingReport] = useState(false);

  const loadCohort = useCallback(async () => {
    if (!user) return;
    setLoadingCohort(true);
    setDataError(null);
    try {
      const snap = await fetchCohortSnapshot();
      setCohort(snap);
    } catch {
      setDataError('Could not load latest cohort data. Please tap refresh.');
    } finally {
      setLoadingCohort(false);
    }
  }, [user]);

  useEffect(() => {
    if (authReady && user) {
      void loadCohort();
    }
  }, [authReady, user, loadCohort]);

  // Keep current profile synced inside cohort snapshot for immediate leaderboard updates
  useEffect(() => {
    if (!profile) return;
    setCohort((prev) => {
      const exists = prev.profiles.some((p) => p.uid === profile.uid);
      if (!exists) return { ...prev, profiles: [...prev.profiles, profile] };
      return {
        ...prev,
        profiles: prev.profiles.map((p) => (p.uid === profile.uid ? profile : p)),
      };
    });
  }, [profile]);

  if (!authReady) {
    return (
      <main className="brutal-canvas min-h-screen w-full flex items-center justify-center p-6">
        <div className="brutal-card bg-white p-6 flex flex-col items-center gap-3 brutal-pop-in">
          <PandaMascot size="sm" mood="happy" />
          <p className="font-display font-extrabold text-[18px] text-[#111111] m-0">
            Loading Study Hub...
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  const myProgress = cohort.progressList.find((p) => p.uid === user.uid);
  const myCompletedIds = myProgress?.completedLectureIds ?? [];

  const handleToggleLecture = async (lectureId: string) => {
    const prevSet = new Set(myCompletedIds);
    if (prevSet.has(lectureId)) prevSet.delete(lectureId);
    else prevSet.add(lectureId);
    const nextIds = Array.from(prevSet);

    // Optimistic local state update for snappy checklists
    setCohort((prev) => {
      const hasRow = prev.progressList.some((p) => p.uid === user.uid);
      const nextRow = { uid: user.uid, completedLectureIds: nextIds, visibility: 'cohort' as const };
      return {
        ...prev,
        progressList: hasRow
          ? prev.progressList.map((p) => (p.uid === user.uid ? nextRow : p))
          : [...prev.progressList, nextRow],
      };
    });

    try {
      await saveUserProgress(user.uid, nextIds);
    } catch {
      // Revert on failure
      setDataError('Could not save your lecture progress. Please retry.');
      void loadCohort();
    }
  };

  const handleViewOfficialReport = async (test: TestDefinition) => {
    setLoadingReport(true);
    setDataError(null);
    try {
      const attempt = await fetchMyAttempt(test.id, user.uid);
      if (!attempt) {
        setDataError('Could not find your locked official attempt report.');
        return;
      }
      setActiveQuiz({ test, mode: 'view_official', attempt });
    } catch {
      setDataError('Failed to load your official report. Please try again.');
    } finally {
      setLoadingReport(false);
    }
  };

  const handleOfficialSubmitted = (attempt: TestAttempt) => {
    setCohort((prev) => {
      const scoreEntry = {
        id: attempt.id,
        uid: attempt.uid,
        testId: attempt.testId,
        folderId: attempt.folderId,
        score: attempt.score,
        maxScore: attempt.maxScore,
        percentage: attempt.percentage,
        visibility: 'cohort' as const,
        submittedAtIso: attempt.submittedAtIso,
      };
      const nextScores = prev.scores.filter((s) => s.id !== scoreEntry.id).concat(scoreEntry);
      return { ...prev, scores: nextScores };
    });
  };

  // Fullscreen Quiz Runner mode
  if (activeQuiz) {
    return (
      <QuizRunner
        uid={user.uid}
        learnerName={profile?.displayName ?? user.displayName ?? 'Student'}
        test={activeQuiz.test}
        mode={activeQuiz.mode}
        existingAttempt={activeQuiz.attempt}
        onExit={() => setActiveQuiz(null)}
        onOfficialSubmitted={handleOfficialSubmitted}
        onStartPractice={() => setActiveQuiz({ test: activeQuiz.test, mode: 'practice' })}
      />
    );
  }

  return (
    <div className="brutal-canvas min-h-screen w-full overflow-x-hidden flex flex-col relative">
      <BrutalBackdropShapes />

      {/* Clean Single-Line Top Bar — Petrol Teal / Glacier / Warm Sand (no ticker!) */}
      <header className="sticky top-0 z-30 bg-[#FFFCF7]/95 border-b-[3.5px] border-[#181615] px-3 sm:px-6 py-2.5">
        <div className="mx-auto w-full max-w-[820px] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="brutal-stamp bg-[#164452] px-2.5 py-1 font-display font-extrabold text-[15px] sm:text-[17px] text-[#F5EFE4] whitespace-nowrap flex items-center gap-1.5">
              <BrutalAsterisk size={16} color="#A8BC44" />
              <span>GATE 2028</span>
            </span>
            {isAdmin && (
              <span className="hidden sm:inline-block bg-[#8F4A2B] text-[#FFFCF7] px-2 py-0.5 rounded-[6px] font-mono font-extrabold text-[11px] shrink-0 border-[2px] border-[#181615]">
                ADMIN
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadCohort()}
              disabled={loadingCohort}
              aria-label="Refresh cohort data"
              className="w-10 h-10 rounded-[10px] border-[3px] border-[#181615] bg-[#99C4D2] shadow-[3px_3px_0_0_#181615] flex items-center justify-center cursor-pointer active:translate-x-[1px] active:translate-y-[1px] transition-transform hover:-translate-y-0.5"
            >
              <RefreshCw
                className={`w-4 h-4 stroke-[3] text-[#181615] ${loadingCohort ? 'animate-spin' : ''}`}
              />
            </button>

            <button
              type="button"
              onClick={() => setShowProfileModal(true)}
              aria-label="Open profile settings"
              className="flex items-center gap-2 px-1 sm:pr-2.5 sm:pl-1 py-1 rounded-[12px] border-[3px] border-[#181615] bg-[#DFD4C2] shadow-[3px_3px_0_0_#181615] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] transition-transform hover:-translate-y-0.5 max-w-[165px]"
            >
              <AnimalAvatar
                presetId={profile?.presetId ?? 'panda'}
                avatarType={profile?.avatarType ?? 'preset'}
                avatarData={profile?.avatarData}
                photoUrl={user.photoURL ?? profile?.photoUrl}
                displayName={profile?.displayName ?? 'Student'}
                size="xs"
              />
              <span className="font-display font-extrabold text-[13px] text-[#181615] truncate hidden sm:inline">
                {profile?.displayName ?? 'Profile'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto w-full max-w-[820px] px-4 sm:px-6 pt-5 pb-24 flex-1 flex flex-col gap-5">
        {/* Clean 3-tab primary navigation — Terracotta / Pine Emerald / Slate Cornflower */}
        <nav aria-label="Primary sections" className="grid grid-cols-3 gap-2.5">
          {([
            ['tests', 'Tests', FolderOpen, 'bg-[#C85A32] text-[#FFFCF7]'],
            ['roadmap', 'Roadmap', BookOpen, 'bg-[#1E5641] text-[#FFFCF7]'],
            ['leaderboard', 'Ranks', Trophy, 'bg-[#4B6CB7] text-[#FFFCF7]'],
          ] as Array<[Tab, string, typeof FolderOpen, string]>).map(([key, label, Icon, activeCls]) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTab(key);
                  if (key !== 'leaderboard') setLeaderboardTestFilter(undefined);
                }}
                className={`brutal-btn brutal-focus min-h-[52px] px-2 sm:px-4 font-display font-extrabold text-[14px] sm:text-[16px] flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap ${
                  active ? `${activeCls} -translate-y-[1px]` : 'bg-[#FFFCF7] text-[#181615]'
                }`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.8] shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {(dataError || loadingReport) && (
          <div
            role={dataError ? 'alert' : 'status'}
            className="brutal-card-sm bg-[#B83227] px-4 py-3 text-[14px] font-extrabold text-[#FFFCF7]"
          >
            {loadingReport ? 'Loading your locked official report...' : dataError}
          </div>
        )}

        {tab === 'tests' && (
          <HubScreen
            uid={user.uid}
            scores={cohort.scores}
            onStartOfficial={(test) => setActiveQuiz({ test, mode: 'official' })}
            onViewReport={(test) => void handleViewOfficialReport(test)}
            onPracticeAgain={(test) => setActiveQuiz({ test, mode: 'practice' })}
            onOpenLeaderboard={(testId) => {
              setLeaderboardTestFilter(testId);
              setTab('leaderboard');
            }}
          />
        )}

        {tab === 'roadmap' && (
          <RoadmapScreen
            uid={user.uid}
            isAdmin={isAdmin}
            subjects={cohort.subjects}
            chapters={cohort.chapters}
            lectures={cohort.lectures}
            completedLectureIds={myCompletedIds}
            onToggleLecture={handleToggleLecture}
            onRefresh={loadCohort}
          />
        )}

        {tab === 'leaderboard' && (
          <LeaderboardScreen
            currentUid={user.uid}
            profiles={cohort.profiles}
            scores={cohort.scores}
            progressList={cohort.progressList}
            subjects={cohort.subjects}
            lectures={cohort.lectures}
            initialTestFilter={leaderboardTestFilter}
          />
        )}
      </main>

      {showProfileModal && <ProfileModal onClose={() => setShowProfileModal(false)} />}
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PlatformShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
