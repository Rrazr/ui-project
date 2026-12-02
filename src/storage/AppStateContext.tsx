import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULT_USER,
  HENCHMAN_PROFILES,
  INITIAL_POSTS,
  INITIAL_THREADS,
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
  updateUser: (patch: Partial<UserProfile>) => void;
  setRole: (role: UserRole) => void;
  toggleSkill: (skill: string) => void;
  togglePreference: (pref: string) => void;
  addPost: (content: string) => void;
  addJobListing: (job: Omit<VillainJob, 'id' | 'employerName' | 'avatarEmoji' | 'accentColor'>) => void;
  recordSwipe: (targetId: string, direction: 'left' | 'right', targetName?: string, targetTagline?: string, avatarEmoji?: string) => void;
  resetDeck: () => void;
  sendMessage: (threadId: string, text: string) => void;
  signOut: () => void;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!mounted) return;
        if (raw) {
          try {
            const parsed = JSON.parse(raw) as Partial<PersistedState>;
            const hydratedPosts = (parsed.posts || INITIAL_POSTS).map((p) => {
              const seed = INITIAL_POSTS.find((ip) => ip.id === p.id);
              return seed
                ? {
                    ...p,
                    avatarImage: seed.avatarImage,
                    postImage: seed.postImage,
                  }
                : p;
            });
            setState({
              ...DEFAULT_STATE,
              ...parsed,
              posts: hydratedPosts,
              user: { ...DEFAULT_USER, ...(parsed.user || {}) },
            });
          } catch {
            // Ignore corrupted JSON and fall back to defaults
          }
        }
      })
      .finally(() => {
        if (mounted) setIsHydrated(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const persist = (updater: (prev: PersistedState) => PersistedState) => {
    setState((prev) => {
      const next = updater(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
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

  const addPost = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    persist((prev) => ({
      ...prev,
      posts: [
        {
          id: `post-${Date.now()}`,
          authorId: 'me',
          authorName: prev.user.name || 'You',
          authorTagline: prev.user.catchphrase || 'Aspiring Menace',
          avatarEmoji: prev.user.role === 'employer' ? '🦹' : '🥷',
          content: trimmed,
          timestamp: 'Just now',
        },
        ...prev.posts,
      ],
    }));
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
    avatarEmoji?: string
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
        const already = prev.threads.some((t) => t.participantId === targetId);
        if (!already) {
          threads = [
            {
              id: `thread-${Date.now()}`,
              participantId: targetId,
              participantName: targetName,
              participantTagline: targetTagline || 'Matched via Job Match',
              avatarEmoji: avatarEmoji || '⚡',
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
    persist((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: trimmed,
              timeAgo: 'Just now',
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text: trimmed,
                  time: 'Now',
                },
              ],
            }
          : t
      ),
    }));
  };

  const signOut = () => {
    // Keep persisted posts/jobs, just a clean hook if needed later
  };

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        isHydrated,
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
