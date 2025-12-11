import { NotificationButtons } from 'components/NotificationButtons';
import { WebViewContainer } from 'components/WebViewContainer';
import { CONFIG } from 'constants/config';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NotificationService } from 'services/notificationService';

export default function WebViewScreen() {
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    requestPermissions();
    NotificationService.setupNotificationHandlers();

    return () => {
      NotificationService.removeNotificationHandlers();
    };
  }, []);

  const requestPermissions = async () => {
    const granted = await NotificationService.requestPermissions();
    setHasPermission(granted);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['bottom']}>
      <View className="flex-1">
        <WebViewContainer url={CONFIG.WEBVIEW_URL} />
        <NotificationButtons hasPermission={hasPermission} />
      </View>
    </SafeAreaView>
  );
}