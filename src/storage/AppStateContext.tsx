import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ImageSourcePropType } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULT_USER,
  HENCHMAN_PROFILES,
  INITIAL_POSTS,
  INITIAL_THREADS,
  PROFILE_AVATAR_OPTIONS,
  VILLAIN_JOBS,
} from '../mockData';
import {
  ChatThread,
  HenchmanProfile,
  SocialPost,
  UserProfile,
  UserRole,
  VillainJob,
} from '../types';

const STORAGE_KEY = '@ui_project_hifi_state_v3';

interface PersistedState {
  user: UserProfile;
  posts: SocialPost[];
  jobs: VillainJob[];
  henchmen: HenchmanProfile[];
  threads: ChatThread[];
  likedIds: string[];
  passedIds: string[];
}

const DEFAULT_STATE: PersistedState = {
  user: DEFAULT_USER,
  posts: INITIAL_POSTS,
  jobs: VILLAIN_JOBS,
  henchmen: HENCHMAN_PROFILES,
  threads: INITIAL_THREADS,
  likedIds: [],
  passedIds: [],
};

interface AppStateContextValue extends PersistedState {
  isHydrated: boolean;
  userAvatarImage: ImageSourcePropType | undefined;
  tutorialEnabled: boolean;
  tutorialStep: number;
  startTutorial: () => void;
  setTutorialStep: (step: number) => void;
  disableTutorial: () => void;
  markTutorialScreenSeen: (screen: string) => boolean;
  updateUser: (patch: Partial<UserProfile>) => void;
  setRole: (role: UserRole) => void;
  toggleSkill: (skill: string) => void;
  togglePreference: (pref: string) => void;
  addPost: (content: string, postImage?: ImageSourcePropType) => void;
  addJobListing: (job: Omit<VillainJob, 'id' | 'employerName' | 'avatarEmoji' | 'accentColor'>) => void;
  recordSwipe: (
    targetId: string,
    direction: 'left' | 'right',
    targetName?: string,
    targetTagline?: string,
    avatarEmoji?: string,
    avatarImage?: ImageSourcePropType
  ) => void;
  resetDeck: () => void;
  sendMessage: (threadId: string, text: string) => void;
  signOut: () => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [tutorialEnabled, setTutorialEnabled] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const seenTutorialScreens = useRef<Set<string>>(new Set());

  const startTutorial = () => {
    seenTutorialScreens.current = new Set(['HomePage']);
    setTutorialEnabled(true);
    setTutorialStep(1);
  };

  const disableTutorial = () => {
    setTutorialEnabled(false);
    setTutorialStep(0);
  };

  const markTutorialScreenSeen = (screen: string) => {
    if (seenTutorialScreens.current.has(screen)) {
      return false;
    }
    seenTutorialScreens.current.add(screen);
    return true;
  };

  useEffect(() => {
    let mounted = true;
    AsyncStorage.clear()
      .catch(() => {})
      .finally(() => {
        if (mounted) {
          setState(DEFAULT_STATE);
          setIsHydrated(true);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (updater: (prev: PersistedState) => PersistedState) => {
    setState((prev) => {
      const next = updater(prev);
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ username: next.user.name })
      ).catch(() => {});
      return next;
    });
  };

  const updateUser = (patch: Partial<UserProfile>) => {
    persist((prev) => ({
      ...prev,
      user: { ...prev.user, ...patch },
    }));
  };

  const setRole = (role: UserRole) => {
    updateUser({ role });
  };

  const toggleSkill = (skill: string) => {
    persist((prev) => {
      const exists = prev.user.skills.includes(skill);
      const skills = exists
        ? prev.user.skills.filter((s) => s !== skill)
        : [...prev.user.skills, skill];
      return { ...prev, user: { ...prev.user, skills } };
    });
  };

  const togglePreference = (pref: string) => {
    persist((prev) => {
      const exists = prev.user.preferences.includes(pref);
      const preferences = exists
        ? prev.user.preferences.filter((p) => p !== pref)
        : [...prev.user.preferences, pref];
      return { ...prev, user: { ...prev.user, preferences } };
    });
  };

  const addPost = (content: string, postImage?: ImageSourcePropType) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    persist((prev) => {
      const userAvatar = PROFILE_AVATAR_OPTIONS.find(
        (a) => a.id === prev.user.avatarId
      )?.image;
      return {
        ...prev,
        posts: [
          {
            id: `post-${Date.now()}`,
            authorId: 'me',
            authorName: prev.user.name || 'You',
            authorTagline: prev.user.catchphrase || 'Aspiring Menace',
            avatarEmoji: prev.user.role === 'employer' ? '🦹' : '🥷',
            avatarImage: userAvatar,
            postImage,
            content: trimmed,
            timestamp: 'Just now',
          },
          ...prev.posts,
        ],
      };
    });
  };

  const addJobListing = (
    job: Omit<VillainJob, 'id' | 'employerName' | 'avatarEmoji' | 'accentColor'>
  ) => {
    persist((prev) => {
      const newJob: VillainJob = {
        ...job,
        id: `job-${Date.now()}`,
        employerName: prev.user.name || 'Mystery Villain',
        avatarEmoji: '🦹',
        accentColor: '#2B1626',
      };
      return {
        ...prev,
        jobs: [newJob, ...prev.jobs],
      };
    });
  };

  const recordSwipe = (
    targetId: string,
    direction: 'left' | 'right',
    targetName?: string,
    targetTagline?: string,
    avatarEmoji?: string,
    avatarImage?: ImageSourcePropType
  ) => {
    persist((prev) => {
      const likedIds =
        direction === 'right' && !prev.likedIds.includes(targetId)
          ? [...prev.likedIds, targetId]
          : prev.likedIds;
      const passedIds =
        direction === 'left' && !prev.passedIds.includes(targetId)
          ? [...prev.passedIds, targetId]
          : prev.passedIds;

      let threads = prev.threads;
      if (direction === 'right' && targetName) {
        const existingIndex = prev.threads.findIndex(
          (t) => t.participantId === targetId || t.participantName === targetName
        );
        if (existingIndex !== -1) {
          const existing = prev.threads[existingIndex];
          const updatedThread: ChatThread = {
            ...existing,
            avatarImage: existing.avatarImage || avatarImage,
          };
          threads = [
            updatedThread,
            ...prev.threads.filter((_, idx) => idx !== existingIndex),
          ];
        } else {
          threads = [
            {
              id: `thread-${Date.now()}`,
              participantId: targetId,
              participantName: targetName,
              participantTagline: targetTagline || 'Matched via Job Match',
              avatarEmoji: avatarEmoji || '⚡',
              avatarImage,
              lastMessage: 'New match! Say hello.',
              timeAgo: 'Just now',
              messages: [
                {
                  id: `msg-${Date.now()}`,
                  sender: 'them',
                  text: `You matched with ${targetName}! Ready to talk business?`,
                  time: 'Now',
                },
              ],
            },
            ...prev.threads,
          ];
        }
      }

      return { ...prev, likedIds, passedIds, threads };
    });
  };

  const resetDeck = () => {
    persist((prev) => ({
      ...prev,
      likedIds: [],
      passedIds: [],
    }));
  };

  const sendMessage = (threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    persist((prev) => {
      const target = prev.threads.find((t) => t.id === threadId);
      if (!target) return prev;
      const updated: ChatThread = {
        ...target,
        lastMessage: trimmed,
        timeAgo: 'Just now',
        messages: [
          ...target.messages,
          {
            id: `msg-${Date.now()}`,
            sender: 'me',
            text: trimmed,
            time: 'Now',
          },
        ],
      };
      return {
        ...prev,
        threads: [updated, ...prev.threads.filter((t) => t.id !== threadId)],
      };
    });
  };

  const signOut = () => {
    // Keep persisted posts/jobs, just a clean hook if needed later
  };

  const userAvatarImage = PROFILE_AVATAR_OPTIONS.find(
    (a) => a.id === state.user.avatarId
  )?.image;

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        isHydrated,
        userAvatarImage,
        tutorialEnabled,
        tutorialStep,
        startTutorial,
        setTutorialStep,
        disableTutorial,
        markTutorialScreenSeen,
        updateUser,
        setRole,
        toggleSkill,
        togglePreference,
        addPost,
        addJobListing,
        recordSwipe,
        resetDeck,
        sendMessage,
        signOut,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
