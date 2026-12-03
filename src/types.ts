import { ImageSourcePropType } from 'react-native';

export type UserRole = 'employer' | 'employee';

export interface UserProfile {
  email: string;
  password: string;
  name: string;
  catchphrase: string;
  bio: string;
  avatarId: string | null;
  bioPictureId: string | null;
  role: UserRole;
  skills: string[];
  preferences: string[];
  darkMode: boolean;
  notifications: boolean;
}

export interface SocialPost {
  id: string;
  authorId: string;
  authorName: string;
  authorTagline: string;
  avatarEmoji: string;
  avatarImage?: ImageSourcePropType;
  postImage?: ImageSourcePropType;
  content: string;
  timestamp: string;
}

export interface VillainJob {
  id: string;
  employerName: string;
  title: string;
  jobType: string;
  description: string;
  requirements: string;
  pay: string;
  hazardLevel: string;
  skills: string[];
  avatarEmoji: string;
  accentColor: string;
}

export interface HenchmanProfile {
  id: string;
  name: string;
  tagline: string;
  bio: string;
  skills: string[];
  availability: string;
  avatarEmoji: string;
  avatarImage?: ImageSourcePropType;
  mainImage?: ImageSourcePropType;
  accentColor: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

export interface ChatThread {
  id: string;
  participantId: string;
  participantName: string;
  participantTagline: string;
  avatarEmoji: string;
  avatarImage?: ImageSourcePropType;
  lastMessage: string;
  timeAgo: string;
  messages: ChatMessage[];
}

export interface ViewableProfile {
  id: string;
  name: string;
  catchphrase: string;
  bio: string;
  avatarEmoji: string;
  avatarImage?: ImageSourcePropType;
  skills?: string[];
  roleLabel?: string;
}

export type MainTabParamList = {
  HomePage: undefined;
  JobMatch: undefined;
  Messages: undefined;
  PersonalProfile: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Onboarding4: undefined;
  MainTabs: { screen?: keyof MainTabParamList } | undefined;
  CreateChoice: undefined;
  CreatePost: undefined;
  CreateJobListing: undefined;
  MessageChat: { threadId: string };
  Settings: undefined;
  ProfileView: { profile: ViewableProfile };
};
