import { POI, CampusEvent } from './types';

export const MOCK_POIS: POI[] = [
  {
    id: '1',
    name: 'Science Center',
    description: 'Modern laboratories and research facility.',
    category: 'academic',
    distance: 45,
    heading: 15
  },
  {
    id: '2',
    name: 'University Library',
    description: 'Main library with 24/7 study areas.',
    category: 'academic',
    distance: 120,
    heading: 90
  },
  {
    id: '3',
    name: 'Student Union',
    description: 'Cafeteria, shops, and student services.',
    category: 'facility',
    distance: 85,
    heading: 270
  },
  {
    id: '4',
    name: 'Sports Complex',
    description: 'Gym, pool, and indoor courts.',
    category: 'recreation',
    distance: 300,
    heading: 180
  },
  {
    id: '5',
    name: 'Old Main',
    description: 'Historical administration building built in 1902.',
    category: 'landmark',
    distance: 150,
    heading: 320
  }
];

export const MOCK_EVENTS: CampusEvent[] = [
  {
    id: 'e1',
    title: 'Robotics Showcase',
    date: 'Today',
    time: '2:00 PM',
    locationName: 'Science Center',
    description: 'See the latest student projects in autonomous robotics.'
  },
  {
    id: 'e2',
    title: 'Freshman Mixer',
    date: 'Today',
    time: '5:00 PM',
    locationName: 'Student Union',
    description: 'Free pizza and music for all new students.'
  },
  {
    id: 'e3',
    title: 'History of Architecture Tour',
    date: 'Tomorrow',
    time: '10:00 AM',
    locationName: 'Old Main',
    description: 'Guided walking tour starting at the main entrance.'
  },
  {
    id: 'e4',
    title: 'Varsity Basketball Game',
    date: 'Friday',
    time: '7:00 PM',
    locationName: 'Sports Complex',
    description: 'Home game against State University.'
  }
];
