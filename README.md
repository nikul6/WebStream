# WebStream: WebView + Notifications + Video Player

A professional React Native mobile application built with Expo that demonstrates WebView integration, local notifications, and HLS video streaming with a modern UI design system.
---

## Project Overview

This application was built as a technical assignment to showcase:
- **WebView integration** for embedding web content
- **Local notifications** with scheduled delays
- **HLS video streaming** with custom controls
- **Modern UI/UX** using React Native Reusables design principles
- **Modular architecture** with clean code separation

---

## Features

### **WebView Page**
- Embedded website using React Native WebView
- Loading state indicator with smooth animations
- Two distinct notification buttons with gradient designs
- Permission handling for notifications

### **Notifications**
- **Welcome Notification**: Triggers after 3 seconds
- **Reminder Notification**: Triggers after 5 seconds
- Proper permission request flow
- User feedback with alerts
- iOS and Android support

### **Video Player Page**
- HLS video streaming support
- Custom playback controls (Play/Pause)
- Fullscreen toggle functionality
- Real-time playback status
- Time progress display (current/duration)
- Video information card

### **Navigation**
- Bottom tab navigation with icons
- Smooth page transitions
- Active state highlighting
- File-based routing with Expo Router

### **Added Bonus Challenges**
- Send a notification when the WebView finishes loading.
- Add custom controls for the video (seek, skip, mute).
- Allow switching between multiple video streams.

---

## Architecture

### **Project Structure**

```
WebViewNotificationApp/
├── app/
│   ├── _layout.tsx                 # Root layout configuration
│   └── (tabs)/                     # Tab navigation group
│       ├── _layout.tsx             # Tab bar configuration
│       ├── index.tsx               # WebView screen (Home)
│       └── video.tsx               # Video player screen
│
├── components/
│   ├── ui/                         # Reusable UI components
│   │   ├── button.tsx              # Custom button component
│   │   ├── card.tsx                # Card container component
│   │   ├── text.tsx                # Typography component
│   │   └── badge.tsx               # Status badge component
│   │
│   ├── WebViewContainer.tsx        # WebView wrapper component
│   ├── NotificationButtons.tsx     # Notification action buttons
│   └── VideoPlayer.tsx             # Video player with controls
│
├── services/
│   └── notificationService.ts      # Notification logic & API
│
├── utils/
│   └── videoUtils.ts               # Video helper functions
│
├── constants/
│   └── config.ts                   # App configuration & constants
│
├── lib/
│   └── utils.ts                    # Utility functions (cn helper)
│
├── tailwind.config.js              # Tailwind CSS configuration
├── babel.config.js                 # Babel configuration
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
└── global.css                      # Global styles
```

---

## Getting Started

### **Prerequisites**

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### **Install dependencies and Start the development server:**
   ```bash
   npm install or yarn install
   npx expo start
   ```

### **Run on your device:**
   - Scan the QR code with your camera (iOS) or Expo Go app (Android)
   - The app will load on your device

---

## Usage

### **WebView & Notifications**

1. Open the app - WebView page loads automatically
2. Website appears in the embedded browser
3. Scroll down to see notification buttons
4. Tap "Welcome Notification" - notification schedules for 3s
5. Tap "Reminder Notification" - notification schedules for 5s
6. Confirmation alerts appear
7. Notifications arrive after specified delays

### **Video Player**

1. Tap "Video" tab in the bottom navigation
2. HLS video loads automatically
3. Tap play button to start playback
4. Use pause button to pause
5. Tap fullscreen to expand video
6. View real-time status and time progress

---

### **Testing on Devices**

**iOS (iPhone/iPad):**
1. Install Expo Go from App Store
2. Scan QR code from terminal
3. Allow notifications when prompted
4. Test all features

**Android (Phone/Tablet):**
1. Install Expo Go from Play Store
2. Scan QR code with Expo Go app
3. Allow notifications when prompted
4. Test all features

---

## Implementation Highlights

### **1. WebView Integration**

```typescript
// components/WebViewContainer.tsx
<WebView
  source={{ uri: url }}
  onLoadStart={() => setIsLoading(true)}
  onLoadEnd={() => setIsLoading(false)}
  javaScriptEnabled={true}
  domStorageEnabled={true}
/>
```

**Features:**
- Loading state management
- JavaScript enabled for interactive websites
- DOM storage for web apps
- Error handling

### **2. Notification System**

```typescript
// services/notificationService.ts
static async scheduleNotification(title, body, delaySeconds) {
  await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: { seconds: delaySeconds },
  });
}
```

**Features:**
- Permission request flow
- Scheduled delivery (not immediate)
- Sound enabled
- High priority on Android
- User feedback with alerts

### **3. Video Player**

```typescript
// components/VideoPlayer.tsx
<Video
  ref={videoRef}
  source={{ uri: HLS_URL }}
  useNativeControls={false}
  resizeMode={ResizeMode.CONTAIN}
  onPlaybackStatusUpdate={(status) => setStatus(status)}
/>
```

**Features:**
- Custom controls (not native)
- HLS streaming support
- Playback status tracking
- Fullscreen capability
- Time formatting

### **4. Navigation**

```typescript
// app/(tabs)/_layout.tsx
<Tabs>
  <Tabs.Screen name="index" />
  <Tabs.Screen name="video" />
</Tabs>
```

**Features:**
- File-based routing
- Route groups with `(tabs)`
- Shared tab bar
- Active state styling
- Icon integration

## Troubleshooting

**Issue**: App crashes on launch

**Solutions**:
1. Clear cache: `npx expo start -c`
2. Reinstall dependencies: `rm -rf node_modules && npm install`
3. Check Node.js version (v16+)
4. Update Expo Go app
5. Check error logs in terminal

## Conclusion

This app demonstrates:
- **Professional code structure** with modular architecture
- **Modern UI/UX** using React Native Reusables principles
- **All requirements met** (WebView, Notifications, Video Player)
- **Clean, maintainable code** with TypeScript
- **Proper separation of concerns** (components, services, utils)
- **Responsive design** that works on all screen sizes
- **Production-ready** features with error handling

**Made with using React Native + Expo**