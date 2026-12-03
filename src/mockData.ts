import {
  ChatThread,
  HenchmanProfile,
  SocialPost,
  UserProfile,
  VillainJob,
} from './types';

const doomAvatar = require('../assets/figma/cefad.png');
const doomPostImg = require('../assets/figma/9e700.png');
const ockAvatar = require('../assets/figma/7b92f.png');
const garyAvatar = require('../assets/figma/6ccfb.png');
const garyPostImg = require('../assets/figma/4478b.png');

const jeffAvatar = require('../assets/swipe/jeff-avatar.png');
const jeffMain = require('../assets/swipe/jeff-main.png');
const garySwipeMain = require('../assets/swipe/gary-main.jpg');
const timAvatar = require('../assets/swipe/tim-avatar.jpg');
const timMain = require('../assets/swipe/tim-main.png');
const larryAvatar = require('../assets/swipe/larry-avatar.jpg');
const larryMain = require('../assets/swipe/larry-main.png');
const steveAvatar = require('../assets/swipe/steve-avatar.jpg');
const steveMain = require('../assets/swipe/steve-main.jpg');
const eddieAvatar = require('../assets/swipe/eddie-avatar.jpg');
const eddieMain = require('../assets/swipe/eddie-main.jpg');

export const PROFILE_AVATAR_OPTIONS = [
  {
    id: 'magneto',
    name: 'Magneto',
    image: require('../assets/avatars/magneto.jpg'),
  },
  {
    id: 'thanos',
    name: 'Thanos',
    image: require('../assets/avatars/thanos.jpg'),
  },
  {
    id: 'venom',
    name: 'Venom',
    image: require('../assets/avatars/venom.jpg'),
  },
  {
    id: 'green-goblin',
    name: 'Green Goblin',
    image: require('../assets/avatars/green-goblin.jpg'),
  },
  {
    id: 'ultron',
    name: 'Ultron',
    image: require('../assets/avatars/ultron.jpg'),
  },
  {
    id: 'magneto-action',
    name: 'Magneto Action',
    image: require('../assets/avatars/magneto-action.jpg'),
  },
  {
    id: 'thanos-action',
    name: 'Thanos Action',
    image: require('../assets/avatars/thanos-action.png'),
  },
  {
    id: 'venom-action',
    name: 'Venom Action',
    image: require('../assets/avatars/venom-action.png'),
  },
  {
    id: 'green-goblin-action',
    name: 'Green Goblin Action',
    image: require('../assets/avatars/green-goblin-action.png'),
  },
  {
    id: 'ultron-action',
    name: 'Ultron Action',
    image: require('../assets/avatars/ultron-action.png'),
  },
] as const;

export const DEFAULT_USER: UserProfile = {
  email: '',
  password: '',
  name: 'Vector Vance',
  catchphrase: 'Available for nefarious deeds',
  bio: '',
  avatarId: null,
  bioPictureId: null,
  role: 'employer',
  skills: [],
  preferences: [],
  darkMode: true,
  notifications: false,
};

export const INITIAL_POSTS: SocialPost[] = [
  {
    id: 'post-1',
    authorId: 'dr-doom',
    authorName: 'Dr. Doom',
    authorTagline: "Doom is no man's second choice",
    avatarEmoji: '🛡️',
    avatarImage: doomAvatar,
    postImage: doomPostImg,
    content: '#AuraFarmingFriday',
    timestamp: '12m ago',
  },
  {
    id: 'post-2',
    authorId: 'dr-octopus',
    authorName: 'Dr. Octopus',
    authorTagline: 'Nuclear Physicist and Inventor',
    avatarEmoji: '🐙',
    avatarImage: ockAvatar,
    content:
      'I am currently looking for a lab assistant, you need to have a full understanding of nuclear physics. 70 hour work weeks and it is an unpaid position. If you are interested DM me.',
    timestamp: '1h ago',
  },
  {
    id: 'post-3',
    authorId: 'getaway-gary',
    authorName: 'Getaway Gary',
    authorTagline: 'Best driver in Gotham',
    avatarEmoji: '🚗',
    avatarImage: garyAvatar,
    postImage: garyPostImg,
    content:
      'Check out my new ride for driving away from the cops, hit me up if you need a ride ($10,000 fee, before taxes).',
    timestamp: '3h ago',
  },
];

export const VILLAIN_JOBS: VillainJob[] = [
  {
    id: 'job-1',
    employerName: 'Kingpin Logistics',
    title: 'Getaway Driver',
    jobType: 'Full Time',
    description:
      'High-speed extraction from Hell’s Kitchen banks. Must know at least three bridges and ignore flashing red-and-blue lights.',
    requirements: 'Teleportation or clean driving record (optional)',
    pay: '$12,000 / heist',
    hazardLevel: 'High (Daredevil sightings)',
    skills: ['Teleportation'],
    avatarEmoji: '🚗',
    accentColor: '#E5E5E5',
  },
  {
    id: 'job-2',
    employerName: 'Dr. Octopus',
    title: 'Unpaid Lab Assistant',
    jobType: '70 hrs/wk',
    description:
      'Assist with fusion reactor calibration in an abandoned pier warehouse. Free stale coffee provided.',
    requirements: 'PhD in Nuclear Physics + fireproof apron',
    pay: 'Unpaid (Exposure)',
    hazardLevel: 'Extreme',
    skills: ['Physics', 'Lab Safety'],
    avatarEmoji: '🐙',
    accentColor: '#2B1B1B',
  },
  {
    id: 'job-3',
    employerName: 'Dr. Doom',
    title: 'Doombot Polish & Cape Ironer',
    jobType: 'Full Time',
    description:
      'Maintain mirror shine on 400 Doombots in Castle Doom. Do not refer to Doom as "Victor."',
    requirements: 'Attention to detail, reverence for Latveria',
    pay: '$85,000 / yr + castle Wi-Fi',
    hazardLevel: 'Moderate',
    skills: ['Maintenance', 'Stealth'],
    avatarEmoji: '🛡️',
    accentColor: '#162C22',
  },
  {
    id: 'job-4',
    employerName: 'Green Goblin',
    title: 'Glider Pit Crew Mechanic',
    jobType: 'Part Time',
    description:
      'Tune jet turbines and restock pumpkin bombs between Manhattan bridge appearances.',
    requirements: 'Comfortable with maniacal laughter',
    pay: '$45 / hr + hazard bonus',
    hazardLevel: 'High',
    skills: ['Mechanics', 'Explosives'],
    avatarEmoji: '🎃',
    accentColor: '#2E1A36',
  },
  {
    id: 'job-5',
    employerName: 'Mysterio Studios',
    title: 'Drone & Hologram Tech',
    jobType: 'Contract',
    description:
      'Operate 500 illusion drones for dramatic citywide entrances. Smoke machine experience preferred.',
    requirements: 'Unity / Blender / Evil Monologue Cueing',
    pay: '$9,500 / gig',
    hazardLevel: 'Low',
    skills: ['Illusions', 'Tech'],
    avatarEmoji: '🔮',
    accentColor: '#172E3B',
  },
  {
    id: 'job-6',
    employerName: 'Taskmaster Academy',
    title: 'Sparring Henchman #4',
    jobType: 'Part Time',
    description:
      'Stand in warehouse hallways and dramatically miss punches during training montages.',
    requirements: 'Good cardio, dramatic fall technique',
    pay: '$30 / hr (no dental)',
    hazardLevel: 'Medium',
    skills: ['Combat', 'Acting'],
    avatarEmoji: '💀',
    accentColor: '#2E2618',
  },
];

export const HENCHMAN_PROFILES: HenchmanProfile[] = [
  {
    id: 'hench-1',
    name: 'Jeff',
    tagline: 'Big Boy',
    bio: '6’8” unit who specializes in standing menacingly behind villain thrones and opening stuck vault doors.',
    skills: ['Heavy Lifting', 'Intimidation'],
    availability: 'Full Time',
    avatarEmoji: '🦍',
    avatarImage: jeffAvatar,
    mainImage: jeffMain,
    accentColor: '#121824',
  },
  {
    id: 'hench-2',
    name: 'Getaway Gary',
    tagline: 'Best driver in Gotham',
    bio: 'Can parallel park an armored van at 90mph. $10,000 fee before taxes. No questions asked.',
    skills: ['Getaway Driving', 'Navigation'],
    availability: 'Contract',
    avatarEmoji: '🏎️',
    avatarImage: garyAvatar,
    mainImage: garySwipeMain,
    accentColor: '#2B1919',
  },
  {
    id: 'hench-3',
    name: 'Telekinetic Tim',
    tagline: 'Hands-free heist specialist',
    bio: 'Moves safes, laser grids, and snacks with pure brainpower. Slight nosebleeds on Tuesdays.',
    skills: ['Telekinesis', 'Teleportation'],
    availability: 'Full Time',
    avatarEmoji: '🧠',
    avatarImage: timAvatar,
    mainImage: timMain,
    accentColor: '#201B38',
  },
  {
    id: 'hench-4',
    name: 'Laser-Eye Larry',
    tagline: 'Human plasma cutter',
    bio: 'Great at slicing titanium doors, terrible at normal eye contact during performance reviews.',
    skills: ['Demolition', 'Optic Blasts'],
    availability: 'Part Time',
    avatarEmoji: '😎',
    avatarImage: larryAvatar,
    mainImage: larryMain,
    accentColor: '#2E1E16',
  },
  {
    id: 'hench-5',
    name: 'Stealthy Steve',
    tagline: 'Zero Spider-Sense triggers',
    bio: 'Sneaks into Stark Tower vents without coughing. Brings his own black turtleneck.',
    skills: ['Stealth', 'Hacking'],
    availability: 'Full Time',
    avatarEmoji: '🥷',
    avatarImage: steveAvatar,
    mainImage: steveMain,
    accentColor: '#14292B',
  },
  {
    id: 'hench-6',
    name: 'Explosive Eddie',
    tagline: 'Boom goes the vault',
    bio: 'Certified in C4, EMP grenades, and dramatic distraction explosions.',
    skills: ['Explosives', 'Daddy Issues'],
    availability: 'Part Time',
    avatarEmoji: '💣',
    avatarImage: eddieAvatar,
    mainImage: eddieMain,
    accentColor: '#302215',
  },
];

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'thread-1',
    participantId: 'dr-doom',
    participantName: 'Dr. Doom',
    participantTagline: "Doom is no man's second choice",
    avatarEmoji: '🛡️',
    avatarImage: doomAvatar,
    lastMessage: 'Report to Castle Doom at dawn.',
    timeAgo: '5m ago',
    messages: [
      {
        id: 'm-1',
        sender: 'them',
        text: 'Doom has reviewed your henchman résumé.',
        time: '9:35 AM',
      },
      {
        id: 'm-2',
        sender: 'them',
        text: 'Report to Castle Doom at dawn.',
        time: '9:36 AM',
      },
    ],
  },
  {
    id: 'thread-2',
    participantId: 'jeff',
    participantName: 'Jeff',
    participantTagline: 'Big Boy',
    avatarEmoji: '🦍',
    avatarImage: jeffAvatar,
    lastMessage: 'Do you guys provide XXL ski masks?',
    timeAgo: '24m ago',
    messages: [
      {
        id: 'm-3',
        sender: 'them',
        text: 'Hey boss, saw the match!',
        time: '9:10 AM',
      },
      {
        id: 'm-4',
        sender: 'them',
        text: 'Do you guys provide XXL ski masks?',
        time: '9:12 AM',
      },
    ],
  },
  {
    id: 'thread-3',
    participantId: 'dr-octopus',
    participantName: 'Dr. Octopus',
    participantTagline: 'Nuclear Physicist and Inventor',
    avatarEmoji: '🐙',
    avatarImage: ockAvatar,
    lastMessage: 'Remember: it is an unpaid internship.',
    timeAgo: '2h ago',
    messages: [
      {
        id: 'm-5',
        sender: 'them',
        text: 'Remember: it is an unpaid internship.',
        time: '7:40 AM',
      },
    ],
  },
  {
    id: 'thread-4',
    participantId: 'getaway-gary',
    participantName: 'Getaway Gary',
    participantTagline: 'Best driver in Gotham',
    avatarEmoji: '🚗',
    avatarImage: garyAvatar,
    lastMessage: 'Cash or crypto only, no checks.',
    timeAgo: '1d ago',
    messages: [
      {
        id: 'm-6',
        sender: 'them',
        text: 'Cash or crypto only, no checks.',
        time: 'Yesterday',
      },
    ],
  },
];

export const ONBOARDING_SKILLS = [
  'Telekinesis',
  'Teleportation',
  'Full Time',
  'Part Time',
  'Daddy Issues',
  'Heavy Lifting',
  'Hacking',
  'Getaway Driving',
];
