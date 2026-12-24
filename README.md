# Paradise Nursery - Plant Shopping App

A modern e-commerce application for plant shopping with integrated GeoAI capabilities for intelligent plant recommendations.

🌐 [Live Repository](https://github.com/Daniyal-arch/E-Plant_Shopping)

Architecture (state, recommendation flow, trade-offs, next steps): [ARCHITECTURE.md](ARCHITECTURE.md)

## Key Features

- 🌿 Browse and purchase plants
- 🤖 AI-powered plant recommendations
- 📍 GIS Integration Features:
  - Automatic location detection
  - Climate-based plant suggestions
  - Local weather data integration
  - Geographic context awareness
- 🛒 Shopping cart functionality
- 📱 Responsive design
- 📚 Plant care blog

## GeoAI Integration

The app leverages advanced GeoAI capabilities by combining:

1. **Geolocation Services**
   - Precise user location detection
   - Reverse geocoding for location context
   - Integration with OpenWeather API

2. **AI Recommendations**
   - Climate-aware plant suggestions
   - Location-specific care tips
   - OpenAI API integration for intelligent recommendations

3. **Environmental Analysis**
   - Local weather patterns
   - Temperature and humidity tracking
   - Seasonal plant recommendations

## Tech Stack

- ⚛️ React + Vite
- 🎨 Chakra UI
- 🗃️ Redux Toolkit
- 🤖 OpenAI API
- 🌤️ OpenWeather API
- 📍 Geolocation APIs

## Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/Daniyal-arch/E-Plant_Shopping.git
cd E-Plant_Shopping
```

2. Install dependencies:
```bash
npm install
```

3. Environment Setup:
- Copy `.env.example` to `.env`
- Add required API keys:
  ```
  VITE_OPENAI_API_KEY=your_openai_api_key
  VITE_OPENWEATHER_API_KEY=your_openweather_api_key
  ```

4. Start development server:
```bash
npm run dev
```

## API Integration

### OpenWeather API
- Used for fetching local climate data
- Provides temperature, humidity, and weather conditions
- Enables climate-based plant recommendations

### OpenAI API
- Powers intelligent plant recommendations
- Processes geographic and climate data
- Generates location-specific plant care advice

## Git Setup and Troubleshooting

### First Time Repository Setup
```bash
# Navigate to repository
cd d:\Nursery_app\e-plantShopping

# Configure Git for this repository only
git config user.name "Your GitHub Username"
git config user.email "your.github@email.com"

# Verify configuration
git config --list

# Initialize repository with main branch
git init
git branch -M main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/Daniyal-arch/E-Plant_Shopping.git
git push -u origin main
```

### Common Configuration Issues

#### Email Not Configured
If you see "unable to auto-detect email address" error:
```bash
# Set your email to match GitHub account
git config user.email "your.github@email.com"
git config user.name "Your GitHub Username"

# Then try committing again
git add .
git commit -m "Initial commit"
```

### If "main" branch error occurs:
```bash
# Check current branch name
git branch

# If you're not on main, rename current branch to main
git branch -M main

# Then push
git push -u origin main
```

#### Failed to Push
If you get "failed to push some refs" error:
```bash
# First, fetch and merge remote changes
git fetch origin
git merge origin/main

# Or use pull (fetch + merge combined)
git pull origin main

# Then push your changes
git push -u origin main
```

If you're sure you want to overwrite remote changes:
```bash
git push -f origin main  # Use with caution!
```

### Understanding Git Status Messages

```bash
# Clean working tree - everything is committed
On branch main
nothing to commit, working tree clean

# Changes not staged
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)

# Untracked files
Untracked files:
  (use "git add <file>..." to include in what will be committed)

# After adding files
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
```

These messages help you understand your repository's current state:
- "nothing to commit" means all changes are saved
- "Changes not staged" means files are modified but not added
- "Untracked files" means new files haven't been added to Git
- "Changes to be committed" means files are staged and ready to commit

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT

## Acknowledgments

- OpenWeather API for climate data
- OpenAI for intelligent recommendations
- Chakra UI for component library
