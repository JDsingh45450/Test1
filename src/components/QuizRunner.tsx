import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowLeft, Lock, RefreshCw } from 'lucide-react';
import { TestDefinition } from '../data/tests/types';
import { TestAttempt } from '../types/platform';
import { GradingSummary, RawAnswerValue, RawAnswersMap } from '../types/quiz';
import { getSubpartCount, gradeQuiz } from '../utils/grading';
import { submitOfficialAttempt } from '../services/firestoreData';
import { QuestionScreen } from './QuestionScreen';
import { ReviewScreen } from './ReviewScreen';
import { ResultsScreen } from './ResultsScreen';
import { Y2KQuizScreen } from './y2k/Y2KQuizScreen';
import { Y2KReviewScreen } from './y2k/Y2KReviewScreen';
import { Y2KResultsScreen } from './y2k/Y2KResultsScreen';
import { NewspaperQuizScreen } from './newspaper/NewspaperQuizScreen';
import { NewspaperReviewScreen } from './newspaper/NewspaperReviewScreen';
import { NewspaperResultsScreen } from './newspaper/NewspaperResultsScreen';

export type QuizMode = 'official' | 'practice' | 'view_official';

interface QuizRunnerProps {
  uid: string;
  learnerName: string;
  test: TestDefinition;
  mode: QuizMode;
  existingAttempt?: TestAttempt | null;
  onExit: () => void;
  onOfficialSubmitted: (attempt: TestAttempt) => void;
  onStartPractice: () => void;
}

function draftKey(testId: string, uid: string, mode: QuizMode): string {
  return `gate2028-draft:${mode}:${testId}:${uid}`;
}

export function QuizRunner({
  uid,
  learnerName,
  test,
  mode,
  existingAttempt,
  onExit,
  onOfficialSubmitted,
  onStartPractice,
}: QuizRunnerProps) {
  const isY2K = test.theme === 'y2k';
  const isNewspaper = test.theme === 'newspaper';
  const [questionIndex, setQuestionIndex] = useState(0);
  const [subpartIndex, setSubpartIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const [view, setView] = useState<'quiz' | 'review' | 'results'>(
    mode === 'view_official' ? 'results' : 'quiz'
  );
  const [rawAnswers, setRawAnswers] = useState<RawAnswersMap>(() => {
    if (mode === 'view_official' && existingAttempt) return existingAttempt.rawAnswers;
    if (mode === 'official') {
      try {
        const stored = window.localStorage.getItem(draftKey(test.id, uid, mode));
        if (stored) return JSON.parse(stored) as RawAnswersMap;
      } catch {
        // Ignore storage read errors
      }
    }
    return {};
  });
  const [grading, setGrading] = useState<GradingSummary | null>(() => {
    if (mode === 'view_official' && existingAttempt) {
      return {
        totalScore: existingAttempt.score,
        maxScore: existingAttempt.maxScore,
        percentage: existingAttempt.percentage,
        results: existingAttempt.results,
      };
    }
    return null;
  });
  const [submittedAt, setSubmittedAt] = useState<string>(
    existingAttempt?.submittedAtIso ?? new Date().toISOString()
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (mode !== 'official' || view === 'results') return;
    try {
      window.localStorage.setItem(draftKey(test.id, uid, mode), JSON.stringify(rawAnswers));
    } catch {
      // Ignore quota errors
    }
  }, [mode, view, rawAnswers, test.id, uid]);

  // Keep full top view on Q1 / review / results / other tests.
  // On newspaper edition pages Q2+, jump directly to the PAGE section card
  // so learners can focus on the question (and scroll up anytime for the masthead).
  useLayoutEffect(() => {
    if (isNewspaper && view === 'quiz' && questionIndex > 0) {
      const target = document.getElementById('news-page-section');
      if (target) {
        const margin = window.innerWidth >= 640 ? 16 : 12;
        const targetY = Math.max(
          0,
          Math.round(target.getBoundingClientRect().top + window.scrollY - margin)
        );
        window.scrollTo({ top: targetY, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = targetY;
        document.body.scrollTop = targetY;
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [isNewspaper, questionIndex, subpartIndex, view]);

  const handleChangeAnswer = (questionId: string, value: RawAnswerValue) => {
    setRawAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleBack = () => {
    const currentQ = test.questions[questionIndex];
    if (currentQ && getSubpartCount(currentQ) > 1 && subpartIndex > 0) {
      setSubpartIndex((prev) => prev - 1);
      return;
    }
    if (questionIndex > 0) {
      const prevIdx = questionIndex - 1;
      const prevQ = test.questions[prevIdx];
      setSlideDirection('prev');
      setQuestionIndex(prevIdx);
      setSubpartIndex(Math.max(0, getSubpartCount(prevQ) - 1));
    }
  };

  const handleNext = () => {
    const currentQ = test.questions[questionIndex];
    if (currentQ && getSubpartCount(currentQ) > 1 && subpartIndex < getSubpartCount(currentQ) - 1) {
      setSubpartIndex((prev) => prev + 1);
      return;
    }
    if (questionIndex < test.questions.length - 1) {
      setSlideDirection('next');
      setQuestionIndex((prev) => prev + 1);
      setSubpartIndex(0);
    } else {
      setView('review');
    }
  };

  const handleConfirmSubmit = async () => {
    if (submitting) return;
    setSubmitError(undefined);
    const computed = gradeQuiz(rawAnswers, test.questions);

    if (mode === 'practice') {
      setGrading(computed);
      setSubmittedAt(new Date().toISOString());
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitOfficialAttempt({
        uid,
        testId: test.id,
        folderId: test.folderId,
        learnerName,
        rawAnswers,
        grading: computed,
      });
      try {
        window.localStorage.removeItem(draftKey(test.id, uid, 'official'));
      } catch {
        // Ignore
      }
      setGrading(computed);
      setSubmittedAt(saved.attempt.submittedAtIso);
      setView('results');
      onOfficialSubmitted(saved.attempt);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(
        'Could not lock your official attempt. Check your internet connection or refresh if you already submitted.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (view === 'results' && grading) {
    const displayName =
      mode === 'view_official' && existingAttempt ? existingAttempt.learnerName : learnerName;
    const modeLabel =
      mode === 'practice' ? 'Practice Run (Unranked)' : 'Official Attempt #1';

    if (isNewspaper) {
      return (
        <NewspaperResultsScreen
          name={displayName}
          submittedAt={submittedAt}
          grading={grading}
          testTitle={test.title}
          modeLabel={modeLabel}
          solutionVideoUrl={test.solutionVideoUrl}
          solutionVideoLabel={test.solutionVideoLabel}
          onBackToHub={onExit}
          onPracticeAgain={onStartPractice}
        />
      );
    }

    if (isY2K) {
      return (
        <Y2KResultsScreen
          name={displayName}
          submittedAt={submittedAt}
          grading={grading}
          testTitle={test.title}
          modeLabel={modeLabel}
          solutionVideoUrl={test.solutionVideoUrl}
          solutionVideoLabel={test.solutionVideoLabel}
          onBackToHub={onExit}
          onPracticeAgain={onStartPractice}
        />
      );
    }

    return (
      <ResultsScreen
        name={displayName}
        submittedAt={submittedAt}
        grading={grading}
        rawAnswers={rawAnswers}
        testTitle={test.title}
        modeLabel={modeLabel}
        questions={test.questions}
        onBackToHub={onExit}
        onPracticeAgain={onStartPractice}
      />
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Mode top bar themed to match the test */}
      <div
        className={
          isNewspaper
            ? 'w-full border-b-[3px] border-[#000000] bg-[#FFFFFF] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2'
            : isY2K
              ? `w-full border-b-[3px] border-[#5B21B6] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2 ${
                  mode === 'practice' ? 'bg-[#7CE8FF]' : 'bg-[#D9B8FF]'
                }`
              : `w-full border-b-[3.5px] border-[#181615] px-4 py-2 flex items-center justify-between gap-2 ${
                  mode === 'practice' ? 'bg-[#99C4D2]' : 'bg-[#E8A87C]'
                }`
        }
      >
        <button
          type="button"
          onClick={onExit}
          className={
            isNewspaper
              ? 'news-btn h-9 px-3 news-font-wire font-extrabold text-[12px] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shrink-0'
              : isY2K
                ? 'y2k-vec-btn h-9 px-3 bg-white font-display font-extrabold text-[13px] text-[#2E1065] flex items-center gap-1.5 cursor-pointer shrink-0'
                : 'h-9 px-3 rounded-[9px] border-[2.5px] border-[#161616] bg-white font-display font-extrabold text-[13px] text-[#161616] flex items-center gap-1.5 cursor-pointer shrink-0'
          }
        >
          <ArrowLeft className="w-4 h-4 stroke-[3]" />
          <span>Tests</span>
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`truncate ${
              isNewspaper
                ? 'news-font-headline font-black text-[14px] sm:text-[15px] text-[#000000]'
                : `font-display font-extrabold text-[13px] sm:text-[14px] ${
                    isY2K ? 'text-[#2E1065]' : 'text-[#161616]'
                  }`
            }`}
          >
            {test.title}
          </span>
          <span
            className={`px-2 py-0.5 flex items-center gap-1 shrink-0 ${
              isNewspaper
                ? 'bg-[#000000] text-[#FFFFFF] news-font-wire font-extrabold text-[10px] uppercase tracking-wider border border-[#000000]'
                : isY2K
                  ? 'y2k-sticker bg-[#FFEA75] text-[#2E1065] font-display font-extrabold text-[11px]'
                  : 'rounded-[6px] bg-[#161616] text-white font-display font-extrabold text-[11px]'
            }`}
          >
            {mode === 'practice' ? (
              <>
                <RefreshCw className="w-3 h-3 stroke-[3]" />
                <span>Practice</span>
              </>
            ) : (
              <>
                <Lock className="w-3 h-3 stroke-[3]" />
                <span>Official #1</span>
              </>
            )}
          </span>
        </div>
      </div>

      {isNewspaper ? (
        view === 'review' ? (
          <NewspaperReviewScreen
            name={learnerName}
            testTitle={test.title}
            questions={test.questions}
            rawAnswers={rawAnswers}
            storageError={submitError}
            onJumpToQuestion={(idx) => {
              setQuestionIndex(idx);
              setSubpartIndex(0);
              setView('quiz');
            }}
            onBackToLast={() => {
              setQuestionIndex(test.questions.length - 1);
              setSubpartIndex(0);
              setView('quiz');
            }}
            onConfirmSubmit={() => void handleConfirmSubmit()}
          />
        ) : (
          <NewspaperQuizScreen
            testTitle={test.title}
            question={test.questions[questionIndex]}
            questionIndex={questionIndex}
            totalQuestions={test.questions.length}
            slideDirection={slideDirection}
            rawAnswer={rawAnswers[test.questions[questionIndex].id]}
            storageError={submitError}
            onChangeAnswer={handleChangeAnswer}
            onBack={handleBack}
            onNext={handleNext}
          />
        )
      ) : isY2K ? (
        view === 'review' ? (
          <Y2KReviewScreen
            name={learnerName}
            testTitle={test.title}
            questions={test.questions}
            rawAnswers={rawAnswers}
            storageError={submitError}
            onJumpToQuestion={(idx) => {
              setQuestionIndex(idx);
              setSubpartIndex(0);
              setView('quiz');
            }}
            onBackToLast={() => {
              setQuestionIndex(test.questions.length - 1);
              setSubpartIndex(0);
              setView('quiz');
            }}
            onConfirmSubmit={() => void handleConfirmSubmit()}
          />
        ) : (
          <Y2KQuizScreen
            testTitle={test.title}
            question={test.questions[questionIndex]}
            questionIndex={questionIndex}
            totalQuestions={test.questions.length}
            slideDirection={slideDirection}
            rawAnswer={rawAnswers[test.questions[questionIndex].id]}
            storageError={submitError}
            onChangeAnswer={handleChangeAnswer}
            onBack={handleBack}
            onNext={handleNext}
          />
        )
      ) : view === 'review' ? (
        <ReviewScreen
          name={learnerName}
          questions={test.questions}
          rawAnswers={rawAnswers}
          storageError={submitError}
          onJumpToQuestion={(idx) => {
            setQuestionIndex(idx);
            setSubpartIndex(0);
            setView('quiz');
          }}
          onBackToLast={() => {
            setQuestionIndex(test.questions.length - 1);
            setSubpartIndex(0);
            setView('quiz');
          }}
          onConfirmSubmit={() => void handleConfirmSubmit()}
        />
      ) : (
        <QuestionScreen
          question={test.questions[questionIndex]}
          questionIndex={questionIndex}
          totalQuestions={test.questions.length}
          subpartIndex={subpartIndex}
          slideDirection={slideDirection}
          rawAnswer={rawAnswers[test.questions[questionIndex].id]}
          storageError={submitError}
          onChangeAnswer={handleChangeAnswer}
          onChangeSubpart={setSubpartIndex}
          onBack={handleBack}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
