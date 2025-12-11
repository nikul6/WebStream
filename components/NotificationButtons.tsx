import React from 'react';
import { View, Alert, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NotificationService } from 'services/notificationService';
import { CONFIG } from 'constants/config';
import { Text } from './ui/text';

interface NotificationButtonsProps {
  hasPermission: boolean;
}

export function NotificationButtons({ hasPermission }: NotificationButtonsProps) {
  const handleNotification = async (type: 'welcome' | 'reminder') => {
    if (!hasPermission) {
      Alert.alert(
        'Notification Permission',
        'Please enable notifications to use this feature.'
      );
      return;
    }

    const config =
      type === 'welcome'
        ? CONFIG.NOTIFICATIONS.WELCOME
        : CONFIG.NOTIFICATIONS.REMINDER;

    await NotificationService.scheduleNotification(
      config.title,
      config.body,
      config.delay
    );
  };

  const Button = ({ onPress, icon, title, subtitle, bgClass, iconBgClass, textClass }: any) => (
    <Pressable
      onPress={onPress}
      className={`rounded-3xl p-5 shadow-md ${bgClass}`}
    >
      <View className="flex-row items-center gap-4">
        <View className={`p-3 rounded-2xl ${iconBgClass}`}>
          {icon}
        </View>

        <View>
          <Text className={`text-lg font-semibold ${textClass}`}>{title}</Text>
          <Text className={`text-sm opacity-60 ${textClass}`}>{subtitle}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View className="px-4 pb-4 mt-4 gap-4">

      <Button
        onPress={() => handleNotification('welcome')}
        icon={<Ionicons name="notifications-outline" size={26} color="#000" />}
        title="Send Welcome Notification"
        subtitle="Delivers in 3 seconds"
        bgClass="bg-white"
        iconBgClass="bg-black/10"
        textClass="text-black"
      />

      <Button
        onPress={() => handleNotification('reminder')}
        icon={<Ionicons name="alert-circle-outline" size={26} color="#000" />}
        title="Send Reminder Notification"
        subtitle="Delivers in 5 seconds"
        bgClass="bg-white"
        iconBgClass="bg-black/10"
        textClass="text-black"
      />

    </View>
  );
}
