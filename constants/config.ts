export const CONFIG = {
  WEBVIEW_URL: 'https://expo.dev',
  
  VIDEO_STREAMS: [
    {
      id: '1',
      title: 'Big Buck Bunny (HLS)',
      url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      description: 'Test HLS stream with adaptive bitrate',
      type: 'HLS',
    },
    {
      id: '2',
      title: 'Sintel Trailer (MP4)',
      url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
      description: 'MP4 video stream',
      type: 'MP4',
    },
    {
      id: '3',
      title: 'Elephant Dream (MP4)',
      url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      description: 'Classic open source video',
      type: 'MP4',
    },
    {
      id: '4',
      title: 'For Bigger Blazes (MP4)',
      url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      description: 'Short demo video',
      type: 'MP4',
    },
  ],
  
  NOTIFICATIONS: {
    WELCOME: {
      title: 'Welcome Notification',
      body: 'Thank you for using our app! Enjoy your experience.',
      delay: 3,
    },
    REMINDER: {
      title: 'Action Required',
      body: "Don't forget to check out our video player feature!",
      delay: 5,
      data: { route: 'video' },
    },
    WEBVIEW_LOADED: {
      title: 'WebView Loaded',
      body: 'The website has finished loading successfully!',
    },
  },
  
  COLORS: {
    primary: '#007AFF',
    secondary: '#34C759',
    background: '#F2F2F7',
    card: '#FFFFFF',
    text: '#000000',
    textSecondary: '#8E8E93',
    border: '#E5E5EA',
  },
};