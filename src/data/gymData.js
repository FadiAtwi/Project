export const SPACES = [
  {
    id: 'strength-floor', name: 'Strength Floor', image: 'floor',
    summary: 'Full racks, lifting platforms and a complete dumbbell run for working through your own program.',
    details: [
      'Six power racks with platforms, spotter arms, and 15 kg and 20 kg barbells.',
      'Fractional plates from 0.5 kg and bumper plates up to 25 kg.',
      'Dumbbells from 2 to 40 kg, adjustable benches, a cable stack, leg press and hamstring equipment.',
    ],
  },
  {
    id: 'group-studio', name: 'Group Studio', image: 'studio',
    summary: 'A dedicated room for conditioning and mobility, with up to 12 people per session.',
    details: [
      'Individual stations with space to work through each movement.',
      'Kettlebells, dumbbells, soft plyo boxes, a sled lane and mobility equipment.',
      'Acoustic wall treatment keeps coaching cues clear during class.',
    ],
  },
  {
    id: 'cardio-zone', name: 'Cardio Zone', image: 'cardio',
    summary: 'A daylit space for an easy warm-up, a steady session or harder intervals.',
    details: [
      'Concept2 RowErgs and SkiErgs, Rogue Echo Bikes and upright bikes.',
      'Low-impact slatted treadmills.',
      'An open mat area for stretching and foam rolling.',
    ],
  },
];

export const CLASSES = [
  {
    id: 'strength-foundations', name: 'Strength Foundations', image: 'coach',
    level: 'Beginner', duration: '50 min', zone: 'Strength Floor',
    shortDescription: 'Learn the squat, hinge, push and pull in a group of up to eight.',
    practicalNote: 'Your coach will walk you through rack setup, breathing and choosing a starting weight. There’s time to rest and ask questions between sets.',
  },
  {
    id: 'barbell-club', name: 'Barbell Club', image: 'floor',
    level: 'Intermediate', duration: '60 min', zone: 'Strength Floor',
    shortDescription: 'Practice the squat, deadlift, bench and overhead press with a coach on the floor.',
    practicalNote: 'Come with some experience using a barbell. You’ll work through compound lifts with time between sets to review bar path, setup and pacing.',
  },
  {
    id: 'hiit-circuit', name: 'HIIT Circuit', image: 'studio',
    level: 'All Levels', duration: '45 min', zone: 'Group Studio',
    shortDescription: 'Move through timed intervals on ergs, kettlebells and bodyweight stations.',
    practicalNote: 'Each block alternates work and recovery. Your coach can scale movements and effort so you can keep a pace that works for you.',
  },
  {
    id: 'mobility-flow', name: 'Mobility Flow', image: 'mobility',
    level: 'All Levels', duration: '45 min', zone: 'Group Studio',
    shortDescription: 'Guided hip, shoulder and spine mobility with a breathing cooldown.',
    practicalNote: 'Expect low-load movement and time to work through a comfortable range of motion. This session fits well between harder training days.',
  },
];

export const COACHES = [
  {
    id: 'rami-haddad', name: 'Rami Haddad', role: 'Head Strength Coach',
    specialties: 'Strength Foundations · Barbell Club',
    bio: 'Rami spent eight years coaching university beginners and everyday lifters in Beirut. He breaks barbell technique into steps you can practice and repeat on your own.',
  },
  {
    id: 'nour-khoury', name: 'Nour Khoury', role: 'Conditioning & Mobility Coach',
    specialties: 'HIIT Circuit · Mobility Flow',
    bio: 'Nour pairs endurance coaching with a background in physiotherapy support. Her sessions focus on pacing, practical mobility work and clear recovery intervals.',
  },
  {
    id: 'karim-mansour', name: 'Karim Mansour', role: 'Foundations Coach',
    specialties: 'Intro Visit · Strength Foundations',
    bio: 'Karim hosts most first visits. He helps new lifters get set up, pick a starting weight and feel comfortable taking their first class.',
  },
];

export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const CLASS_FILTER_OPTIONS = ['Intro Visit', ...CLASSES.map(({ name }) => name)];
export const LEVEL_FILTER_OPTIONS = ['Beginner', 'Intermediate', 'All Levels'];

// The sample timetable uses stable IDs for bookings saved in this browser.

export const SAMPLE_WEEK_SESSIONS = [
  // MONDAY
  {
    id: 'mon-0730-foundations',
    day: 'Monday',
    time: '07:30 – 08:20',
    className: 'Strength Foundations',
    coach: 'Rami Haddad',
    level: 'Beginner',
    spotsLeft: 4,
    isFreeIntro: false,
  },
  {
    id: 'mon-1230-intro',
    day: 'Monday',
    time: '12:30 – 13:00',
    className: 'Intro Visit',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 3,
    isFreeIntro: true,
  },
  {
    id: 'mon-1800-hiit',
    day: 'Monday',
    time: '18:00 – 18:45',
    className: 'HIIT Circuit',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 1,
    isFreeIntro: false,
  },
  {
    id: 'mon-1915-mobility',
    day: 'Monday',
    time: '19:15 – 20:00',
    className: 'Mobility Flow',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 5,
    isFreeIntro: false,
  },

  // TUESDAY
  {
    id: 'tue-0800-mobility',
    day: 'Tuesday',
    time: '08:00 – 08:45',
    className: 'Mobility Flow',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 6,
    isFreeIntro: false,
  },
  {
    id: 'tue-1730-barbell',
    day: 'Tuesday',
    time: '17:30 – 18:30',
    className: 'Barbell Club',
    coach: 'Rami Haddad',
    level: 'Intermediate',
    spotsLeft: 3,
    isFreeIntro: false,
  },
  {
    id: 'tue-1845-hiit-full',
    day: 'Tuesday',
    time: '18:45 – 19:30',
    className: 'HIIT Circuit',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 0, // Full session for verification
    isFreeIntro: false,
  },

  // WEDNESDAY
  {
    id: 'wed-0730-foundations',
    day: 'Wednesday',
    time: '07:30 – 08:20',
    className: 'Strength Foundations',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 5,
    isFreeIntro: false,
  },
  {
    id: 'wed-1730-intro',
    day: 'Wednesday',
    time: '17:30 – 18:00',
    className: 'Intro Visit',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 2,
    isFreeIntro: true,
  },
  {
    id: 'wed-1830-foundations',
    day: 'Wednesday',
    time: '18:30 – 19:20',
    className: 'Strength Foundations',
    coach: 'Rami Haddad',
    level: 'Beginner',
    spotsLeft: 2,
    isFreeIntro: false,
  },

  // THURSDAY
  {
    id: 'thu-1230-mobility',
    day: 'Thursday',
    time: '12:30 – 13:15',
    className: 'Mobility Flow',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 7,
    isFreeIntro: false,
  },
  {
    id: 'thu-1800-barbell',
    day: 'Thursday',
    time: '18:00 – 19:00',
    className: 'Barbell Club',
    coach: 'Rami Haddad',
    level: 'Intermediate',
    spotsLeft: 2,
    isFreeIntro: false,
  },
  {
    id: 'thu-1915-foundations-full',
    day: 'Thursday',
    time: '19:15 – 20:05',
    className: 'Strength Foundations',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 0, // Full beginner session for verification
    isFreeIntro: false,
  },

  // FRIDAY
  {
    id: 'fri-0730-hiit',
    day: 'Friday',
    time: '07:30 – 08:15',
    className: 'HIIT Circuit',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 4,
    isFreeIntro: false,
  },
  {
    id: 'fri-1630-intro',
    day: 'Friday',
    time: '16:30 – 17:00',
    className: 'Intro Visit',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 3,
    isFreeIntro: true,
  },
  {
    id: 'fri-1730-barbell',
    day: 'Friday',
    time: '17:30 – 18:30',
    className: 'Barbell Club',
    coach: 'Rami Haddad',
    level: 'Intermediate',
    spotsLeft: 4,
    isFreeIntro: false,
  },

  // SATURDAY
  {
    id: 'sat-0930-foundations',
    day: 'Saturday',
    time: '09:30 – 10:20',
    className: 'Strength Foundations',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 3,
    isFreeIntro: false,
  },
  {
    id: 'sat-1045-intro',
    day: 'Saturday',
    time: '10:45 – 11:15',
    className: 'Intro Visit',
    coach: 'Karim Mansour',
    level: 'Beginner',
    spotsLeft: 4,
    isFreeIntro: true,
  },
  {
    id: 'sat-1130-mobility',
    day: 'Saturday',
    time: '11:30 – 12:15',
    className: 'Mobility Flow',
    coach: 'Nour Khoury',
    level: 'All Levels',
    spotsLeft: 6,
    isFreeIntro: false,
  },
];

export const MEMBERSHIPS = [
  {
    id: 'open-gym', name: 'Open Gym', tag: 'Independent training', monthlyPrice: 29,
    bestFor: 'For members who bring their own strength or conditioning program.',
    includes: ['Strength Floor and Cardio Zone access', 'Train during all club hours', 'Complimentary Intro Visit available'],
  },
  {
    id: 'class-pass', name: 'Class Pass', tag: 'Open gym + classes', monthlyPrice: 49,
    bestFor: 'For members who want a couple of coached sessions each week.',
    includes: ['Everything in Open Gym', 'Eight group classes per month', 'Book across all four class formats'],
  },
  {
    id: 'all-access', name: 'All Access', tag: 'Classes + coaching', monthlyPrice: 69,
    bestFor: 'For regular group training with time set aside to review your progress.',
    includes: ['Everything in Open Gym', 'Unlimited group classes', 'One 25-minute coaching check-in per month'],
  },
];

export const OPENING_HOURS = [
  { days: 'Monday–Friday', hours: '06:30–21:30' },
  { days: 'Saturday', hours: '08:00–18:00' },
  { days: 'Sunday', hours: 'Closed' },
];

