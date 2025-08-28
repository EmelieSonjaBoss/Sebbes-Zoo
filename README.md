#  Sebbes Zoo

Welcome to Sebbes Zoo - an engaging zoo management app! 
Get ready for a playful, interactive experience where you get to be a caretaker for some cute (and occasionally mischievous) animals. Built with React, TypeScript, and Tailwind CSS, this app turns zoo keeping into a playful game: feed your animals, clean their enclosures, give medicine and pets... just watch out for those sharp teeth!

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
- Visual pill badges for animals needing medicine (easy to identify who needs medicine)..

###  Love System
- 4-step love meter (0-4) - from low to high affection.
- 10% chance of being bitten when giving love (animals can be unpredictable!).
- 5% chance of serious bite with special alert.
- Love decays automatically every 10 minutes (needs regular attention)

## Project Structure

```
src/
├── components/         # Reusable UI components
├── contexts/           # Global state management
├── pages/              # Main application pages
├── services/           # API integration and utilities
├── layouts/            # Page layout components
├── routes/             # Routing configuration
└── utils/              # Helper functions
```

##  Start Your Zoo adventure

###  What You'll Need
- Node.js 18+ (runs the application)
- npm or yarn (manages dependencies)

###  Let's Get This Zoo Running!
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

- **Web App Manifest**: App metadata and icons.
- **Service Worker**: Offline caching and background sync.
- **Install Prompt**: Native app installation.
- **Offline Support**: Core functionality works without internet.

## Deployment

### GitHub Pages

This application is configured for deployment on GitHub Pages. The deployment is automated using GitHub Actions.

#### Automatic Deployment
- Every push to the `main` branch automatically triggers a deployment
- The app is built and deployed to GitHub Pages
- Your app will be available at: `https://[your-username].github.io/fed24d-the-zoo-EmelieSonjaBoss/`

#### Manual Deployment
If you prefer to deploy manually:

```bash
# Build the project
npm run build

# Deploy to GitHub Pages
npm run deploy
```

#### Setup Requirements
1. **Repository Settings**: Enable GitHub Pages in your repository settings
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` (created automatically)
   - Folder: `/ (root)`

2. **GitHub Actions**: The workflow file (`.github/workflows/deploy.yml`) handles the build and deployment process

3. **Base URL**: The app is configured with the correct base path for your repository name

## License

This project is created as a school assignment as part of a React framework course.

