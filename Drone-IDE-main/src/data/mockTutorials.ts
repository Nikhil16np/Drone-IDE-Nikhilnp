export interface Tutorial {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const mockTutorials: Tutorial[] = [
  {
    id: '1',
    title: 'Take Off / Land Sequences',
    description: 'Learn the basic commands to safely take off and land your drone using simple block sequences.',
    image: '🚁',
  },
  {
    id: '2',
    title: 'Blink LED Patterns',
    description: 'Program the onboard LEDs to create various blinking patterns and signals for communication.',
    image: '💡',
  },
  {
    id: '3',
    title: 'Use Ultrasonic Sensor',
    description: 'Understand how to read data from the ultrasonic sensor for obstacle detection and avoidance.',
    image: '📡',
  },
  {
    id: '4',
    title: 'Advanced Maneuvers',
    description: 'Master complex flight paths, turns, and acrobatic movements for advanced drone control.',
    image: '✈️',
  },
  {
    id: '5',
    title: 'Object Avoidance Logic',
    description: 'Implement logical blocks to program your drone to autonomously detect and avoid objects.',
    image: '🛡️',
  },
  {
    id: '6',
    title: 'Line Following Algorithm',
    description: 'Develop algorithms that enable your drone to follow a designated line on the ground.',
    image: '📏',
  },
  {
    id: '7',
    title: 'Swarm Control Basics',
    description: 'An introduction to programming multiple drones to perform synchronized movements.',
    image: '🐝',
  },
  {
    id: '8',
    title: 'Gesture Recognition',
    description: 'Explore how to use sensors to recognize hand gestures and control your drone wirelessly.',
    image: '👋',
  },
];



