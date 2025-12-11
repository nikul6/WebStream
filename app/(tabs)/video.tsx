import { VideoPlayer } from 'components/VideoPlayer';
import React from 'react';
import { ScrollView } from 'react-native';

export default function VideoScreen() {
  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <VideoPlayer />
    </ScrollView>
  );
}