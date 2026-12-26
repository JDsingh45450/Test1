# Security Specification — GATE 2028 Study Platform

## 1. Data Invariants
1. **Admin Authority**: Only `jd63850gjk@gmail.com` with `email_verified == true` can create, update, or delete roadmap subjects, chapters, and lectures.
2. **PII Isolation**: No email, phone number, or address is stored in `/users/{uid}`. Profiles contain only display name, avatar choice, and compressed square avatar data.
3. **Immutable First Attempt**: Both `/scores/{testId}_{uid}` and `/attempts/{testId}_{uid}` are strictly **create-only** for verified students. Students cannot update or delete them.
4. **Atomic Score + Attempt Creation**: Creating a `/scores/{id}` doc requires `existsAfter(/attempts/{id})` in the same batch, and creating `/attempts/{id}` requires `existsAfter(/scores/{id})`.
5. **Private Attempt Reports**: `/attempts/{id}` can only be read by its owner (`resource.data.uid == request.auth.uid`) or Admin. Cohort peers can only read marks-only `/scores/{id}`.
6. **Student Progress Isolation**: `/progress/{uid}` is writable only by owner `uid` with a bounded array (`<= 500` items) and server timestamp `request.time`.
7. **Referential Integrity**: Creating a `RoadmapChapter` requires an existing `roadmapSubjects/{subjectId}`; creating a `RoadmapLecture` requires both existing subject and chapter.

## 2. Dirty Dozen Attack Payloads (must return PERMISSION_DENIED)
1. Unauthenticated write to `/users/u1`
2. Profile create with shadow field `{ ..., role: "admin" }` or `{ ..., email: "fake@gmail.com" }`
3. Profile update changing `uid` to another user's ID
4. Profile create with oversized `avatarData` (> 32,000 chars) or `displayName` > 40 chars
5. Non-owner reading `/attempts/basic-c-test_otherUser`
6. Student attempting to overwrite `/scores/basic-c-test_u1` on second attempt (`update`)
7. Student creating `/scores/basic-c-test_u1` with `score: 999` > `maxScore: 33`
8. Student creating `/scores/basic-c-test_u1` without atomic matching `/attempts/basic-c-test_u1`
9. Student creating `/scores/basic-c-test_victim` with mismatched `uid`
10. Unverified admin email (`email_verified: false`) writing to `/roadmapSubjects/s1`
11. Regular student creating/updating/deleting `/roadmapLectures/l1`
12. Student updating `/progress/otherUser` or pushing > 500 entries into `completedLectureIds`
