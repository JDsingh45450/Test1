import { FormEvent, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  BLUEPRINT_LIMITS,
  RoadmapChapter,
  RoadmapLecture,
  RoadmapSubject,
} from '../types/platform';
import {
  createRoadmapChapter,
  createRoadmapLecture,
  createRoadmapSubject,
  deleteRoadmapChapterCascade,
  deleteRoadmapLecture,
  deleteRoadmapSubjectCascade,
  updateRoadmapChapter,
  updateRoadmapLecture,
  updateRoadmapSubject,
} from '../services/firestoreData';
import { roundPercentage } from '../utils/grading';
import {
  BrutalAsterisk,
  BrutalMugBuddy,
  BrutalSunBadge,
  CHAPTER_PALETTE,
  SUBJECT_PALETTE,
} from './brutal/BrutalDecor';

interface RoadmapScreenProps {
  uid: string;
  isAdmin: boolean;
  subjects: RoadmapSubject[];
  chapters: RoadmapChapter[];
  lectures: RoadmapLecture[];
  completedLectureIds: string[];
  onToggleLecture: (lectureId: string) => Promise<void>;
  onRefresh: () => Promise<void>;
}

export function RoadmapScreen({
  uid,
  isAdmin,
  subjects,
  chapters,
  lectures,
  completedLectureIds,
  onToggleLecture,
  onRefresh,
}: RoadmapScreenProps) {
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Admin add forms
  const [newSubTitle, setNewSubTitle] = useState('');
  const [newSubDesc, setNewSubDesc] = useState('');
  const [chapterDrafts, setChapterDrafts] = useState<Record<string, string>>({});
  const [lectureDrafts, setLectureDrafts] = useState<Record<string, string>>({});

  // Admin inline editing
  const [editTarget, setEditTarget] = useState<{
    kind: 'subject' | 'chapter' | 'lecture';
    id: string;
    title: string;
    description?: string;
    order: number;
  } | null>(null);

  const completedSet = new Set(completedLectureIds);
  const totalLectures = lectures.length;
  const totalDone = lectures.filter((l) => completedSet.has(l.id)).length;
  const totalPct = roundPercentage(totalDone, totalLectures);

  const runAction = async (key: string, fn: () => Promise<void>) => {
    setBusyId(key);
    setError(null);
    try {
      await fn();
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed. Please try again.');
    } finally {
      setBusyId(null);
    }
  };

  const handleAddSubject = (e: FormEvent) => {
    e.preventDefault();
    if (!newSubTitle.trim()) return;
    void runAction('add-subject', async () => {
      await createRoadmapSubject(uid, newSubTitle, newSubDesc, subjects.length);
      setNewSubTitle('');
      setNewSubDesc('');
    });
  };

  const handleAddChapter = (subjectId: string, e: FormEvent) => {
    e.preventDefault();
    const title = (chapterDrafts[subjectId] ?? '').trim();
    if (!title) return;
    const count = chapters.filter((c) => c.subjectId === subjectId).length;
    void runAction(`add-ch-${subjectId}`, async () => {
      await createRoadmapChapter(uid, subjectId, title, count);
      setChapterDrafts((prev) => ({ ...prev, [subjectId]: '' }));
      setExpandedSubjectId(subjectId);
      setExpandedChapterId(null);
    });
  };

  const handleAddLecture = (subjectId: string, chapterId: string, e: FormEvent) => {
    e.preventDefault();
    const title = (lectureDrafts[chapterId] ?? '').trim();
    if (!title) return;
    const count = lectures.filter((l) => l.chapterId === chapterId).length;
    void runAction(`add-lec-${chapterId}`, async () => {
      await createRoadmapLecture(uid, subjectId, chapterId, title, count);
      setLectureDrafts((prev) => ({ ...prev, [chapterId]: '' }));
      setExpandedSubjectId(subjectId);
      setExpandedChapterId(chapterId);
    });
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    void runAction(`edit-${editTarget.id}`, async () => {
      if (editTarget.kind === 'subject') {
        await updateRoadmapSubject(
          editTarget.id,
          editTarget.title,
          editTarget.description ?? '',
          editTarget.order
        );
      } else if (editTarget.kind === 'chapter') {
        await updateRoadmapChapter(editTarget.id, editTarget.title, editTarget.order);
      } else {
        await updateRoadmapLecture(editTarget.id, editTarget.title, editTarget.order);
      }
      setEditTarget(null);
    });
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Mascot Study Fuel Banner — Fresh Eucalyptus Mint */}
      <section className="brutal-pop-in brutal-card bg-[#62B89A] p-4 flex items-center gap-3.5">
        <BrutalMugBuddy size={62} className="brutal-float-a" />
        <div className="bg-[#FFFCF7] border-[3px] border-[#181615] rounded-[12px] shadow-[4px_4px_0_0_#181615] px-3.5 py-2.5 flex-1 min-w-0">
          <span className="font-mono font-extrabold text-[10px] tracking-[0.12em] text-[#8F4A2B] uppercase block mb-0.5">
            SYLLABUS QUEST
          </span>
          <p className="font-sans font-bold text-[13px] sm:text-[14px] leading-[1.4] text-[#181615] m-0">
            {totalLectures === 0
              ? isAdmin
                ? 'Your roadmap is empty! Add your first Subject → Chapter → Lecture below.'
                : 'No lectures added yet. Check back soon!'
              : `You finished ${totalDone} of ${totalLectures} lectures (${totalPct.toFixed(1)}%). Tick them off to climb the Syllabus Ranks!`}
          </p>
        </div>
        <div className="hidden sm:block shrink-0">
          <BrutalSunBadge size={54} petalColor="#E8A87C" faceColor="#DFA026" />
        </div>
      </section>

      {/* Overall Syllabus Progress Poster — Midnight Petrol Teal */}
      <section className="brutal-pop-in brutal-card-orange bg-[#164452] overflow-hidden" style={{ animationDelay: '70ms' }}>
        <div
          className="h-3 w-full brutal-stripes-apricot brutal-stripe-move border-b-[3.5px] border-[#181615]"
          aria-hidden="true"
        />
        <div className="p-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="font-display font-extrabold text-[26px] text-[#FFFCF7] m-0 flex items-center gap-2">
                <span>Course Roadmap</span>
                <BrutalAsterisk size={22} color="#A8BC44" />
              </h1>
              <p className="font-sans font-bold text-[14px] text-[#F5EFE4]/85 m-0">
                {totalDone} / {totalLectures} lectures completed
              </p>
            </div>
            <span className="bg-[#DFA026] border-[3px] border-[#181615] rounded-[10px] shadow-[3px_3px_0_0_#181615] px-3 py-1 font-display font-extrabold text-[22px] text-[#181615] tabular-nums">
              {totalPct.toFixed(1)}%
            </span>
          </div>
          <div className="w-full h-[16px] bg-[#F5EFE4] border-[3px] border-[#181615] rounded-full overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full brutal-stripes-lime brutal-stripe-move border-r-[3px] border-[#181615] transition-[width] duration-300"
              style={{ width: `${totalPct}%` }}
            />
          </div>
        </div>
      </section>

      {error && (
        <p
          role="alert"
          className="brutal-card-sm bg-[#B83227] text-[#FFFCF7] px-4 py-3 text-[14px] font-extrabold m-0"
        >
          {error}
        </p>
      )}

      {/* Admin Add Subject Builder */}
      {isAdmin && (
        <section className="brutal-card bg-[#DFD4C2] p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="bg-[#8F4A2B] text-[#FFFCF7] px-2 py-0.5 rounded-[6px] font-display font-extrabold text-[11px]">
              ADMIN
            </span>
            <h2 className="font-display font-extrabold text-[18px] text-[#181615] m-0">
              Add Subject
            </h2>
          </div>
          <form onSubmit={handleAddSubject} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={newSubTitle}
              maxLength={BLUEPRINT_LIMITS.SUBJECT_TITLE_MAX}
              onChange={(e) => setNewSubTitle(e.target.value)}
              placeholder="Subject name (e.g. C Programming)"
              className="brutal-input flex-1 h-[48px] px-3.5 font-display font-bold text-[15px]"
            />
            <input
              type="text"
              value={newSubDesc}
              maxLength={BLUEPRINT_LIMITS.SUBJECT_DESC_MAX}
              onChange={(e) => setNewSubDesc(e.target.value)}
              placeholder="Short note (optional)"
              className="brutal-input flex-1 h-[48px] px-3.5 font-sans font-bold text-[14px]"
            />
            <button
              type="submit"
              disabled={busyId === 'add-subject'}
              className="brutal-btn brutal-focus h-[48px] px-5 bg-white font-display font-extrabold text-[15px] text-[#161616] flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add</span>
            </button>
          </form>
        </section>
      )}

      {/* Inline edit bar */}
      {editTarget && (
        <form
          onSubmit={handleSaveEdit}
          className="brutal-card bg-[#99C4D2] p-4 flex flex-col gap-2.5"
        >
          <span className="font-display font-extrabold text-[15px] text-[#181615]">
            Editing {editTarget.kind}
          </span>
          <input
            type="text"
            value={editTarget.title}
            onChange={(e) => setEditTarget({ ...editTarget, title: e.target.value })}
            className="brutal-input w-full h-[46px] px-3.5 font-display font-bold text-[15px]"
          />
          {editTarget.kind === 'subject' && (
            <input
              type="text"
              value={editTarget.description ?? ''}
              onChange={(e) => setEditTarget({ ...editTarget, description: e.target.value })}
              placeholder="Short description"
              className="brutal-input w-full h-[44px] px-3.5 font-sans font-bold text-[14px]"
            />
          )}
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setEditTarget(null)}
              className="brutal-btn brutal-focus h-[42px] px-4 bg-[#FFFCF7] font-display font-extrabold text-[14px] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busyId === `edit-${editTarget.id}`}
              className="brutal-btn brutal-focus h-[42px] px-5 bg-[#164452] text-[#FFFCF7] font-display font-extrabold text-[14px] cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Subject → Chapter → Lecture Accordions — Unique rich color per subject! */}
      <div className="flex flex-col gap-4">
        {subjects.map((subject, sIdx) => {
          const isSubOpen = expandedSubjectId === subject.id;
          const subChapters = chapters.filter((c) => c.subjectId === subject.id);
          const subLectures = lectures.filter((l) => l.subjectId === subject.id);
          const subDone = subLectures.filter((l) => completedSet.has(l.id)).length;
          const subPct = roundPercentage(subDone, subLectures.length);
          const sTheme = SUBJECT_PALETTE[sIdx % SUBJECT_PALETTE.length];

          return (
            <article key={subject.id} className="brutal-card bg-[#FFFCF7] overflow-hidden">
              <div
                className={`px-4 py-3.5 flex items-center justify-between gap-2 ${
                  isSubOpen ? 'border-b-[3.5px] border-[#181615]' : ''
                }`}
                style={{ backgroundColor: sTheme.bg, color: sTheme.text }}
              >
                <button
                  type="button"
                  aria-expanded={isSubOpen}
                  onClick={() => {
                    setExpandedSubjectId(isSubOpen ? null : subject.id);
                    setExpandedChapterId(null);
                  }}
                  className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer bg-transparent border-0 p-0"
                  style={{ color: sTheme.text }}
                >
                  {isSubOpen ? (
                    <ChevronDown className="w-5 h-5 stroke-[3] shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 stroke-[3] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <h2 className="font-display font-extrabold text-[19px] sm:text-[20px] m-0 truncate">
                      {subject.title}
                    </h2>
                    {subject.description && (
                      <p className="font-sans font-bold text-[12px] opacity-85 m-0 truncate">
                        {subject.description}
                      </p>
                    )}
                  </div>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className="border-[2.5px] border-[#181615] rounded-[8px] px-2 py-0.5 font-display font-extrabold text-[12px] tabular-nums"
                    style={{ backgroundColor: sTheme.chipBg, color: sTheme.chipText }}
                  >
                    {subDone}/{subLectures.length} · {subPct.toFixed(0)}%
                  </span>
                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        aria-label={`Edit ${subject.title}`}
                        onClick={() =>
                          setEditTarget({
                            kind: 'subject',
                            id: subject.id,
                            title: subject.title,
                            description: subject.description,
                            order: subject.order,
                          })
                        }
                        className="w-8 h-8 rounded-[8px] bg-[#FFFCF7] text-[#181615] border-[2.5px] border-[#181615] flex items-center justify-center cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5 stroke-[2.8]" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${subject.title}`}
                        onClick={() =>
                          void runAction(`del-sub-${subject.id}`, () =>
                            deleteRoadmapSubjectCascade(
                              subject.id,
                              subChapters.map((c) => c.id),
                              subLectures.map((l) => l.id)
                            )
                          )
                        }
                        className="w-8 h-8 rounded-[8px] bg-[#B83227] text-[#FFFCF7] border-[2.5px] border-[#181615] flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[2.8]" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {isSubOpen && (
                <div className="brutal-expand p-4 flex flex-col gap-3.5 bg-[#F5EFE4]">
                  {subChapters.length === 0 && (
                    <p className="font-sans font-bold text-[14px] text-[#4A443F] m-0">
                      No chapters yet.
                    </p>
                  )}

                  {subChapters.map((chapter, cIdx) => {
                    const isChOpen = expandedChapterId === chapter.id;
                    const chLectures = lectures.filter((l) => l.chapterId === chapter.id);
                    const chDone = chLectures.filter((l) => completedSet.has(l.id)).length;
                    const chBg = CHAPTER_PALETTE[cIdx % CHAPTER_PALETTE.length];

                    return (
                      <div
                        key={chapter.id}
                        className="bg-[#FFFCF7] border-[3px] border-[#181615] rounded-[12px] overflow-hidden shadow-[3px_3px_0_0_#181615]"
                      >
                        <div
                          className={`px-3.5 py-2.5 flex items-center justify-between gap-2 ${
                            isChOpen ? 'border-b-[3px] border-[#181615]' : ''
                          }`}
                          style={{ backgroundColor: chBg }}
                        >
                          <button
                            type="button"
                            aria-expanded={isChOpen}
                            onClick={() => setExpandedChapterId(isChOpen ? null : chapter.id)}
                            className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer bg-transparent border-0 p-0"
                          >
                            {isChOpen ? (
                              <ChevronDown className="w-4 h-4 stroke-[3] text-[#181615] shrink-0" />
                            ) : (
                              <ChevronRight className="w-4 h-4 stroke-[3] text-[#181615] shrink-0" />
                            )}
                            <span className="font-display font-extrabold text-[16px] text-[#181615] truncate">
                              {chapter.title}
                            </span>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="bg-[#FFFCF7] border-[2px] border-[#181615] rounded-[6px] px-2 py-0.5 font-display font-extrabold text-[11px] tabular-nums text-[#181615]">
                              {chDone}/{chLectures.length}
                            </span>
                            {isAdmin && (
                              <>
                                <button
                                  type="button"
                                  aria-label={`Edit ${chapter.title}`}
                                  onClick={() =>
                                    setEditTarget({
                                      kind: 'chapter',
                                      id: chapter.id,
                                      title: chapter.title,
                                      order: chapter.order,
                                    })
                                  }
                                  className="w-7 h-7 rounded-[6px] bg-[#FFFCF7] border-[2px] border-[#181615] flex items-center justify-center cursor-pointer"
                                >
                                  <Pencil className="w-3 h-3 stroke-[2.8]" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete ${chapter.title}`}
                                  onClick={() =>
                                    void runAction(`del-ch-${chapter.id}`, () =>
                                      deleteRoadmapChapterCascade(
                                        chapter.id,
                                        chLectures.map((l) => l.id)
                                      )
                                    )
                                  }
                                  className="w-7 h-7 rounded-[6px] bg-[#B83227] text-[#FFFCF7] border-[2px] border-[#181615] flex items-center justify-center cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3 stroke-[2.8]" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        {isChOpen && (
                          <div className="brutal-expand p-3 flex flex-col gap-2">
                            {chLectures.map((lecture) => {
                              const checked = completedSet.has(lecture.id);
                              return (
                                <div
                                  key={lecture.id}
                                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] border-[2.5px] border-[#181615] transition-colors ${
                                    checked ? 'bg-[#7A9A6B]' : 'bg-[#F5EFE4]'
                                  }`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => void onToggleLecture(lecture.id)}
                                    className="flex items-center gap-3 flex-1 min-w-0 text-left bg-transparent border-0 p-0 cursor-pointer"
                                  >
                                    <span
                                      className={`w-6 h-6 rounded-[6px] border-[2.5px] border-[#181615] flex items-center justify-center shrink-0 transition-transform ${
                                        checked ? 'bg-[#181615] text-[#A8BC44] scale-105' : 'bg-[#FFFCF7]'
                                      }`}
                                    >
                                      {checked && <Check className="w-4 h-4 stroke-[3.5]" />}
                                    </span>
                                    <span
                                      className={`font-sans font-bold text-[14px] sm:text-[15px] text-[#161616] truncate ${
                                        checked ? 'line-through opacity-80' : ''
                                      }`}
                                    >
                                      {lecture.title}
                                    </span>
                                  </button>

                                  {isAdmin && (
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        type="button"
                                        aria-label={`Edit ${lecture.title}`}
                                        onClick={() =>
                                          setEditTarget({
                                            kind: 'lecture',
                                            id: lecture.id,
                                            title: lecture.title,
                                            order: lecture.order,
                                          })
                                        }
                                        className="w-7 h-7 rounded-[6px] bg-white border-[2px] border-[#161616] flex items-center justify-center cursor-pointer"
                                      >
                                        <Pencil className="w-3 h-3 stroke-[2.8]" />
                                      </button>
                                      <button
                                        type="button"
                                        aria-label={`Delete ${lecture.title}`}
                                        onClick={() =>
                                          void runAction(`del-lec-${lecture.id}`, () =>
                                            deleteRoadmapLecture(lecture.id)
                                          )
                                        }
                                        className="w-7 h-7 rounded-[6px] bg-[#B83227] text-[#FFFCF7] border-[2px] border-[#181615] flex items-center justify-center cursor-pointer"
                                      >
                                        <Trash2 className="w-3 h-3 stroke-[2.8]" />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              );
                            })}

                            {isAdmin && (
                              <form
                                onSubmit={(e) => handleAddLecture(subject.id, chapter.id, e)}
                                className="flex gap-2 pt-1"
                              >
                                <input
                                  type="text"
                                  value={lectureDrafts[chapter.id] ?? ''}
                                  maxLength={BLUEPRINT_LIMITS.LECTURE_TITLE_MAX}
                                  onChange={(e) =>
                                    setLectureDrafts((prev) => ({
                                      ...prev,
                                      [chapter.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Add lecture title..."
                                  className="flex-1 h-10 px-3 rounded-[9px] border-[2.5px] border-[#161616] bg-white font-sans font-bold text-[13px]"
                                />
                                <button
                                  type="submit"
                                  disabled={busyId === `add-lec-${chapter.id}`}
                                  className="h-10 px-3.5 rounded-[9px] border-[2.5px] border-[#181615] bg-[#DFA026] text-[#181615] font-display font-extrabold text-[13px] cursor-pointer"
                                >
                                  + Lec
                                </button>
                              </form>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {isAdmin && (
                    <form
                      onSubmit={(e) => handleAddChapter(subject.id, e)}
                      className="flex gap-2 pt-1"
                    >
                      <input
                        type="text"
                        value={chapterDrafts[subject.id] ?? ''}
                        maxLength={BLUEPRINT_LIMITS.CHAPTER_TITLE_MAX}
                        onChange={(e) =>
                          setChapterDrafts((prev) => ({
                            ...prev,
                            [subject.id]: e.target.value,
                          }))
                        }
                        placeholder="Add chapter title..."
                        className="flex-1 h-10 px-3 rounded-[9px] border-[2.5px] border-[#161616] bg-white font-sans font-bold text-[13px]"
                      />
                      <button
                        type="submit"
                        disabled={busyId === `add-ch-${subject.id}`}
                        className="h-10 px-3.5 rounded-[9px] border-[2.5px] border-[#181615] bg-[#99C4D2] text-[#181615] font-display font-extrabold text-[13px] cursor-pointer"
                      >
                        + Chapter
                      </button>
                    </form>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
