import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  deleteField,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  ADMIN_EMAIL,
  AvatarPresetId,
  AvatarType,
  BLUEPRINT_LIMITS,
  UserProfile,
} from '../types/platform';
import { validateBlueprintDisplayName } from '../utils/leaderboards';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  authBusy: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  saveProfile: (input: {
    displayName: string;
    avatarType: AvatarType;
    presetId: AvatarPresetId;
    avatarData?: string;
  }) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function deriveInitialName(user: User): string {
  const raw = (user.displayName || user.email?.split('@')[0] || 'Student').trim();
  const safe = raw.slice(0, BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
  return safe.length >= 1 ? safe : 'Student';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setProfile(null);
        setAuthReady(true);
        return;
      }

      const path = `users/${nextUser.uid}`;
      try {
        const ref = doc(db, 'users', nextUser.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        } else {
          const initialName = deriveInitialName(nextUser);
          const photoUrl =
            nextUser.photoURL && nextUser.photoURL.length <= BLUEPRINT_LIMITS.PHOTO_URL_MAX
              ? nextUser.photoURL
              : undefined;
          const newProfileData: Record<string, unknown> = {
            uid: nextUser.uid,
            displayName: initialName,
            avatarType: 'preset',
            presetId: 'panda',
            visibility: 'cohort',
            updatedAt: serverTimestamp(),
          };
          if (photoUrl) newProfileData.photoUrl = photoUrl;
          await setDoc(ref, newProfileData);
          setProfile({
            uid: nextUser.uid,
            displayName: initialName,
            avatarType: 'preset',
            presetId: 'panda',
            photoUrl,
            visibility: 'cohort',
          });
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.GET, path);
        } catch (wrapped) {
          setAuthError(
            wrapped instanceof Error
              ? 'Could not load your profile from the database.'
              : 'Could not load your profile.'
          );
        }
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const isAdmin =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const signInWithGoogle = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError('This domain is not authorized yet in Firebase Authentication settings.');
      } else {
        setAuthError('Google sign-in failed. Please try again.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const signOut = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await firebaseSignOut(auth);
      setProfile(null);
    } catch {
      setAuthError('Could not sign out right now.');
    } finally {
      setAuthBusy(false);
    }
  };

  const saveProfile: AuthContextValue['saveProfile'] = async (input) => {
    if (!user) throw new Error('Not signed in');
    const nameCheck = validateBlueprintDisplayName(input.displayName);
    if (!nameCheck.valid) {
      throw new Error(nameCheck.error || 'Invalid display name.');
    }
    if (
      input.avatarType === 'custom' &&
      (!input.avatarData || input.avatarData.length > BLUEPRINT_LIMITS.AVATAR_DATA_MAX)
    ) {
      throw new Error('Custom picture is too large. Please pick a smaller image.');
    }

    const ref = doc(db, 'users', user.uid);
    const photoUrl =
      user.photoURL && user.photoURL.length <= BLUEPRINT_LIMITS.PHOTO_URL_MAX
        ? user.photoURL
        : undefined;

    const payload: Record<string, unknown> = {
      displayName: nameCheck.trimmed,
      avatarType: input.avatarType,
      presetId: input.presetId,
      updatedAt: serverTimestamp(),
    };

    if (input.avatarType === 'custom' && input.avatarData) {
      payload.avatarData = input.avatarData;
    } else if (profile?.avatarData) {
      payload.avatarData = deleteField();
    }

    if (photoUrl) {
      payload.photoUrl = photoUrl;
    }

    try {
      await updateDoc(ref, payload);
      setProfile({
        uid: user.uid,
        displayName: nameCheck.trimmed,
        avatarType: input.avatarType,
        presetId: input.presetId,
        avatarData: input.avatarType === 'custom' ? input.avatarData : undefined,
        photoUrl,
        visibility: 'cohort',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        authBusy,
        authError,
        signInWithGoogle,
        signOut,
        saveProfile,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
