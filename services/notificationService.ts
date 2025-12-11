import * as Notifications from 'expo-notifications';
import { Alert } from 'react-native';
import { router } from 'expo-router';

// Configure notification handler
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: false,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export class NotificationService {
    static notificationListener: Notifications.Subscription | null = null;
    static responseListener: Notifications.Subscription | null = null;

    static async requestPermissions(): Promise<boolean> {
        try {
            const { status: existingStatus } = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;

            if (existingStatus !== 'granted') {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }

            if (finalStatus !== 'granted') {
                Alert.alert(
                    'Permission Required',
                    'Please enable notifications in your device settings.'
                );
                return false;
            }

            return true;
        } catch (error) {
            console.error('Error requesting notification permissions:', error);
            return false;
        }
    }

    static async scheduleNotification(
        title: string,
        body: string,
        delaySeconds: number,
        data?: any
    ): Promise<boolean> {
        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title,
                    body,
                    sound: true,
                    priority: Notifications.AndroidNotificationPriority.HIGH,
                    data: data || {},
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                    seconds: 2,
                },
            });

            Alert.alert(
                'Notification Scheduled',
                `"${title}" will appear in ${delaySeconds} seconds!`,
                [{ text: 'OK' }]
            );

            return true;
        } catch (error) {
            console.error('Error scheduling notification:', error);
            Alert.alert('Error', 'Failed to schedule notification');
            return false;
        }
    }

    static async sendImmediateNotification(
        title: string,
        body: string,
        data?: any
    ): Promise<boolean> {
        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title,
                    body,
                    sound: true,
                    priority: Notifications.AndroidNotificationPriority.HIGH,
                    data: data || {},
                },
                trigger: null,
            });

            return true;
        } catch (error) {
            console.error('Error sending immediate notification:', error);
            return false;
        }
    }

    static setupNotificationHandlers() {
        this.removeNotificationHandlers();

        this.notificationListener = Notifications.addNotificationReceivedListener(
            (notification) => {
                console.log('Notification received:', notification);
            }
        );

        this.responseListener = Notifications.addNotificationResponseReceivedListener(
            (response) => {
                console.log('Notification tapped:', response);
                const data = response.notification.request.content.data;

                if (data?.route === 'video') {
                    router.push('/video');
                }
            }
        );
    }

    static removeNotificationHandlers() {
        if (this.notificationListener) {
            this.notificationListener.remove();
        }
        if (this.responseListener) {
            this.responseListener.remove();
        }
    }
}