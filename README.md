#  Sebbes Zoo

Welcome to Sebbes Zoo - an engaging zoo management app! 
Get ready for a playful, interactive experience where you get to be a caretaker for some cute animals. Built with React, TypeScript, and Tailwind CSS, this app turns zoo keeping into a playful game: feed your animals, clean their enclosures, give medicine and pets... just watch out for those sharp teeth!

##  Key features

###  Core Animal Management
- **Feeding System**: Feed animals on a 4-hour schedule.
- **Cleaning System**: Keep enclosures clean with randomized challenges.
- **Medication System**: Administer medicine with a 6-hour cooldown.
- **Love System**: Build relationships through a love meter... but watch out, not all animals like human affection!

###  Smart Status Tracking
- **Hunger Status**: Real-time tracking with visual indicators (fed, soon hungry, hungry) - hungry animals need attention!
- **Cleaning Status**: Monitor enclosure cleanliness.
- **Medication Needs**: Track which animals require medicine (pill badges make it easy to spot).
- **Love Levels**: 4-step love meter with automatic decay.

###  User Experience
- **Welcome System**: A friendly welcome for first-time visitors.
- **Global Completion Alerts**: Celebrate when all tasks are done!
- **Responsive Design**: Works well on desktop, tablet, and mobile.
- **PWA Support**: Installable app that works offline.
- **Sound Effects**: Immersive audio feedback for all interactions!
- **Accessibility**: ARIA labels and screen reader support.


## Technical Implementation

### Architecture
- **React 18** with TypeScript for type safety
- **Context API** for global state management
- **React Router** with layouts and child routes
- **Tailwind CSS** for responsive styling

### State Management
- **FeedingContext**: Manages feeding timestamps and hunger calculations
- **CleaningContext**: Handles enclosure cleaning states and randomization
- **MedicationContext**: Tracks medication cooldowns and needs
- **LoveContext**: Manages love levels and bite mechanics
- **TaskCompletionContext**: Monitors overall task completion
- **WelcomeContext**: Handles first-time user experience

### Performance & Code Quality
- **Custom Hooks**: `useAnimalStats` for optimized animal statistics
- **Memoization**: Expensive calculations cached with `useMemo`
- **Component Composition**: Reusable components with proper separation of concerns
- **Error Handling**: Graceful fallbacks for failed API calls and broken images

### Data Persistence
- **localStorage** for all game state persistence
- **API Integration** for initial animal data fetching
- **Offline Support** through service worker caching

##  How to Play (The Fun Way)

###  Feeding Rules
- Animals can be fed every 4 hours (they have regular eating schedules!).
- Status changes: fed → soon hungry (3h) → hungry (5h) - keep an eye on their hunger levels
- Visual indicators through color-coded borders and badges.

###  Cleaning System
- Enclosures become dirty over time (it's just how things work!).
- Randomized initial states for varied gameplay.
- Persistent cleaning timestamps.

###  Medication System
- Animals with medical needs require regular medication.
- 6-hour cooldown between doses.
- Visual pill badges for animals needing medicine (easy to identify who needs medicine).

###  Love System
- 4-step love meter (0-4) - from low to high affection.
- 15% chance of being bitten when giving love (animals can be unpredictable!).
- 30% chance of serious bite with special alert and ambulance.
- Love decays automatically every 10 minutes (needs regular attention)

###  Sound & Feedback
- **Immersive Audio**: Every action has satisfying sound feedback
- **Visual Alerts**: Bite alerts with red flash effects and ambulance graphics
- **Progress Indicators**: Love meters, hunger badges, and status updates

## Project Structure

```
src/
├── components/         # Reusable UI components
├── contexts/           # Global state management
├── hooks/              # Custom hooks (useAnimalStats)
├── pages/              # Main application pages
├── services/           # API integration and utilities
├── layouts/            # Page layout components
├── routes/             # Routing configuration
└── utils/              # Helper functions (playSound, imagePositioning)
```

##  Start Your Zoo adventure

###  What You'll Need
- Node.js 18+ (runs the application)
- npm or yarn (manages dependencies)


```bash
# Clone the repository
git clone [repository-url]

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE=https://animals.azurewebsites.net/api
```

## API Integration

The application integrates with the zoo animals API:
- **Base URL**: `https://animals.azurewebsites.net/api`
- **Endpoints**: `/animals` (list), `/animals/:id` (details)
- **Data Fields**: Complete animal information including medical needs

##  PWA Features

- **Web App Manifest**: App metadata and icons (bucket.png for mobile, caretaker.png for desktop).
- **Service Worker**: Offline caching and background sync.
- **Install Prompt**: Native app installation.
- **Offline Support**: Core functionality works without internet.

## Live Demo

The project is live on [Vercel](https://sebbes-zoo.vercel.app/)

## License

This project is created as a school assignment as part of a React framework course by Emelie Boss.

