import React, { useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { Text } from './ui/text';
import { Card } from './ui/card';
import { NotificationService } from 'services/notificationService';
import { CONFIG } from 'constants/config';

interface WebViewContainerProps {
  url: string;
}

export function WebViewContainer({ url }: WebViewContainerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasNotified, setHasNotified] = useState(false);

  const handleLoadEnd = async () => {
    setIsLoading(false);

    if (!hasNotified) {
      await NotificationService.sendImmediateNotification(
        CONFIG.NOTIFICATIONS.WEBVIEW_LOADED.title,
        CONFIG.NOTIFICATIONS.WEBVIEW_LOADED.body
      );
      setHasNotified(true);
    }
  };

  return (
    <Card className="flex-1 overflow-hidden mx-4 mt-4 rounded-3xl bg-white">
      {isLoading && (
        <View className="absolute inset-0 items-center justify-center bg-white z-10">
          <ActivityIndicator size="large" color="#007AFF" />
          <Text variant="caption" className="mt-4">
            Loading website...
          </Text>
        </View>
      )}
      <WebView
        source={{ uri: url }}
        style={{ flex: 1 }}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={handleLoadEnd}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </Card>
  );
}