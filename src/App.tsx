import { useCallback, useEffect, useState } from 'react';
import { QUESTIONS, QUIZ_REVISION, QUIZ_STORAGE_KEY } from './data/questions';
import { RawAnswerValue, SavedAttempt } from './types/quiz';
import { getSubpartCount, gradeQuiz } from './utils/grading';
import { parseSavedAttempt, readAttempt, writeAttempt } from './utils/storage';
import { StartScreen } from './components/StartScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { ResultsScreen } from './components/ResultsScreen';

export default function App() {
  const [attempt, setAttempt] = useState<SavedAttempt | null>(() => {
    const initial = readAttempt();
    return initial.attempt;
  });
  const [storageError, setStorageError] = useState<string | undefined>(() => {
    const initial = readAttempt();
    return initial.error;
  });
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');

  // Listen for cross-tab storage changes so a second tab respects a completed attempt.
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== QUIZ_STORAGE_KEY) return;
      const incoming = parseSavedAttempt(event.newValue);
      if (incoming && incoming.status === 'submitted') {
        setAttempt(incoming);
        setStorageError(undefined);
      } else if (!incoming && event.newValue === null) {
        // Ignore if this tab already holds a submitted record in memory.
        setAttempt((current) => (current?.status === 'submitted' ? current : null));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persistAttempt = useCallback((next: SavedAttempt) => {
    const write = writeAttempt(next);
    if (write.blockedBySubmitted && write.existingSubmitted) {
      setAttempt(write.existingSubmitted);
      setStorageError(undefined);
      return false;
    }
    if (!write.ok) {
      setAttempt(next);
      setStorageError(write.error);
      return false;
    }
    setAttempt(next);
    setStorageError(undefined);
    return true;
  }, []);

  const handleStart = useCallback(
    (trimmedName: string) => {
      const fresh: SavedAttempt = {
        version: 1,
        quizRevision: QUIZ_REVISION,
        name: trimmedName,
        startTime: new Date().toISOString(),
        currentQuestionIndex: 0,
        currentSubpartIndex: 0,
        view: 'quiz',
        rawAnswers: {},
        status: 'in_progress',
      };
      persistAttempt(fresh);
    },
    [persistAttempt]
  );

  const handleChangeAnswer = useCallback(
    (questionId: string, value: RawAnswerValue) => {
      if (!attempt || attempt.status === 'submitted') return;
      const next: SavedAttempt = {
        ...attempt,
        rawAnswers: {
          ...attempt.rawAnswers,
          [questionId]: value,
        },
      };
      persistAttempt(next);
    },
    [attempt, persistAttempt]
  );

  const handleChangeSubpart = useCallback(
    (subpartIdx: number) => {
      if (!attempt || attempt.status === 'submitted') return;
      setSlideDirection(subpartIdx >= attempt.currentSubpartIndex ? 'next' : 'prev');
      persistAttempt({
        ...attempt,
        currentSubpartIndex: subpartIdx,
      });
    },
    [attempt, persistAttempt]
  );

  const handleBack = useCallback(() => {
    if (!attempt || attempt.status === 'submitted') return;
    setSlideDirection('prev');
    if (attempt.currentSubpartIndex > 0) {
      persistAttempt({
        ...attempt,
        currentSubpartIndex: attempt.currentSubpartIndex - 1,
      });
      return;
    }
    if (attempt.currentQuestionIndex > 0) {
      const prevIdx = attempt.currentQuestionIndex - 1;
      const prevSubparts = getSubpartCount(QUESTIONS[prevIdx]);
      persistAttempt({
        ...attempt,
        currentQuestionIndex: prevIdx,
        currentSubpartIndex: prevSubparts - 1,
      });
    }
  }, [attempt, persistAttempt]);

  const handleNext = useCallback(() => {
    if (!attempt || attempt.status === 'submitted') return;
    setSlideDirection('next');
    const currentQ = QUESTIONS[attempt.currentQuestionIndex];
    const subpartCount = getSubpartCount(currentQ);
    if (attempt.currentSubpartIndex < subpartCount - 1) {
      persistAttempt({
        ...attempt,
        currentSubpartIndex: attempt.currentSubpartIndex + 1,
      });
      return;
    }
    if (attempt.currentQuestionIndex < QUESTIONS.length - 1) {
      persistAttempt({
        ...attempt,
        currentQuestionIndex: attempt.currentQuestionIndex + 1,
        currentSubpartIndex: 0,
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    persistAttempt({
      ...attempt,
      view: 'review',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [attempt, persistAttempt]);

  const handleJumpToQuestion = useCallback(
    (index: number) => {
      if (!attempt || attempt.status === 'submitted') return;
      const clamped = Math.max(0, Math.min(QUESTIONS.length - 1, index));
      setSlideDirection(clamped >= attempt.currentQuestionIndex ? 'next' : 'prev');
      persistAttempt({
        ...attempt,
        view: 'quiz',
        currentQuestionIndex: clamped,
        currentSubpartIndex: 0,
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [attempt, persistAttempt]
  );

  const handleBackFromReview = useCallback(() => {
    if (!attempt || attempt.status === 'submitted') return;
    setSlideDirection('prev');
    const lastIdx = QUESTIONS.length - 1;
    persistAttempt({
      ...attempt,
      view: 'quiz',
      currentQuestionIndex: lastIdx,
      currentSubpartIndex: 0,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [attempt, persistAttempt]);

  const handleConfirmSubmit = useCallback(() => {
    if (!attempt || attempt.status === 'submitted') return;
    const grading = gradeQuiz(attempt.rawAnswers, QUESTIONS);
    const submittedAt = new Date().toISOString();
    const finalAttempt: SavedAttempt = {
      ...attempt,
      view: 'results',
      status: 'submitted',
      submittedAt,
      grading,
    };
    const write = writeAttempt(finalAttempt);
    if (write.blockedBySubmitted && write.existingSubmitted) {
      setAttempt(write.existingSubmitted);
      setStorageError(undefined);
      return;
    }
    if (!write.ok) {
      // Never claim the result was saved if the write failed! Keep answers in memory for recovery.
      setStorageError(
        write.error ??
          'Submission could not be saved to browser storage. Your answers are preserved in memory—please free storage space and try submitting again.'
      );
      return;
    }
    setAttempt(finalAttempt);
    setStorageError(undefined);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [attempt]);

  if (!attempt) {
    return <StartScreen onStart={handleStart} storageError={storageError} />;
  }

  if (attempt.status === 'submitted' || attempt.view === 'results') {
    const grading = attempt.grading ?? gradeQuiz(attempt.rawAnswers, QUESTIONS);
    return (
      <ResultsScreen
        name={attempt.name}
        submittedAt={attempt.submittedAt ?? attempt.startTime}
        grading={grading}
        rawAnswers={attempt.rawAnswers}
        storageWarning={storageError}
      />
    );
  }

  if (attempt.view === 'review') {
    return (
      <ReviewScreen
        name={attempt.name}
        questions={QUESTIONS}
        rawAnswers={attempt.rawAnswers}
        storageError={storageError}
        onJumpToQuestion={handleJumpToQuestion}
        onBackToLast={handleBackFromReview}
        onConfirmSubmit={handleConfirmSubmit}
      />
    );
  }

  const safeQIdx = Math.max(0, Math.min(QUESTIONS.length - 1, attempt.currentQuestionIndex));
  const currentQuestion = QUESTIONS[safeQIdx];
  const safeSubIdx = Math.max(
    0,
    Math.min(getSubpartCount(currentQuestion) - 1, attempt.currentSubpartIndex)
  );

  return (
    <QuestionScreen
      question={currentQuestion}
      questionIndex={safeQIdx}
      totalQuestions={QUESTIONS.length}
      subpartIndex={safeSubIdx}
      slideDirection={slideDirection}
      rawAnswer={attempt.rawAnswers[currentQuestion.id]}
      storageError={storageError}
      onChangeAnswer={handleChangeAnswer}
      onChangeSubpart={handleChangeSubpart}
      onBack={handleBack}
      onNext={handleNext}
    />
  );
}
