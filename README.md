# PeepalAI - React Native Expo App

A modern React Native mobile application built with Expo, featuring a beautiful UI and comprehensive navigation structure.

## 🚀 Features

- **Modern UI Design**: Clean, intuitive interface with iOS-style design
- **Navigation**: Bottom tab navigation with stack navigation support
- **Screens**: Home, Profile, and Settings screens with interactive elements
- **Icons**: Beautiful icons using Expo Vector Icons
- **Responsive**: Works on both iOS and Android platforms

## 📱 Screens

### Home Screen
- Welcome header with app branding
- Quick action buttons (Chat, Camera, Voice, Documents)
- Recent activity feed
- User statistics dashboard

### Profile Screen
- User profile information with avatar
- Profile statistics
- Settings options with navigation
- Logout functionality

### Settings Screen
- App settings with toggles
- AI model configuration
- Privacy and security settings
- Storage and data management
- About section

## 🛠️ Tech Stack

- **React Native**: 0.79.6
- **Expo**: ~53.0.22
- **React Navigation**: 6.x
- **Expo Vector Icons**: For beautiful icons
- **React**: 19.0.0

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd peepalAI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

## 🚀 Running the App

### Development Commands

- **Start Expo development server**:
  ```bash
  npm start
  ```

- **Run on Android**:
  ```bash
  npm run android
  ```

- **Run on iOS** (requires macOS):
  ```bash
  npm run ios
  ```

- **Run on Web**:
  ```bash
  npm run web
  ```

### Using Expo Go App

1. Install the Expo Go app on your mobile device
2. Scan the QR code displayed in the terminal or browser
3. The app will load on your device

## 📁 Project Structure

```
peepalAI/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   │   ├── HomeScreen.js
│   │   ├── ProfileScreen.js
│   │   └── SettingsScreen.js
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.js
│   ├── utils/             # Utility functions
│   └── assets/            # Images, fonts, etc.
├── assets/                # Expo assets
├── App.js                 # Main app component
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## 🎨 UI Components

The app uses a consistent design system with:

- **Colors**: iOS-style color palette with blue (#007AFF) as primary
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins
- **Icons**: Expo Vector Icons (Ionicons)
- **Layout**: Card-based design with proper shadows and borders

## 🔧 Development

### Adding New Screens

1. Create a new screen component in `src/screens/`
2. Add the screen to the navigation in `src/navigation/AppNavigator.js`
3. Import and use the screen in your navigation structure

### Adding New Components

1. Create reusable components in `src/components/`
2. Export them for use in screens
3. Follow the existing styling patterns

### Styling Guidelines

- Use StyleSheet.create() for all styles
- Follow the existing color scheme
- Use consistent spacing (8px, 16px, 20px, etc.)
- Implement proper touch feedback for interactive elements

## 📱 Platform Support

- ✅ iOS (requires macOS for development)
- ✅ Android
- ✅ Web (with limitations)

## 🔍 Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **Navigation issues**: Ensure all navigation dependencies are installed
3. **Icon issues**: Verify Expo Vector Icons are properly imported

### Development Tips

- Use the Expo DevTools for debugging
- Enable hot reloading for faster development
- Test on both iOS and Android regularly
- Use the Expo CLI for additional commands

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Happy Coding! 🎉** 