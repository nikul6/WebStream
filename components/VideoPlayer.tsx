import React, { useRef, useState } from 'react';
import { View, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { Card } from './ui/card';
import { Text } from './ui/text';
import { Badge } from './ui/badge';
import { formatTime, getVideoStatus } from '../utils/videoUtils';
import { CONFIG } from '../constants/config';

export function VideoPlayer() {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<any>({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showStreamSelector, setShowStreamSelector] = useState(false);
  const [currentStream, setCurrentStream] = useState(CONFIG.VIDEO_STREAMS[0]);

  const togglePlayPause = async () => {
    if (videoRef.current) {
      if (status.isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
    }
  };

  const toggleMute = async () => {
    if (videoRef.current) {
      await videoRef.current.setIsMutedAsync(!isMuted);
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = async (value: number) => {
    if (videoRef.current && status.durationMillis) {
      await videoRef.current.setPositionAsync(value);
    }
  };

  const skipForward = async () => {
    if (videoRef.current && status.positionMillis && status.durationMillis) {
      const newPosition = Math.min(
        status.positionMillis + 10000,
        status.durationMillis
      );
      await videoRef.current.setPositionAsync(newPosition);
    }
  };

  const skipBackward = async () => {
    if (videoRef.current && status.positionMillis) {
      const newPosition = Math.max(status.positionMillis - 10000, 0);
      await videoRef.current.setPositionAsync(newPosition);
    }
  };

  const toggleFullscreen = async () => {
    if (videoRef.current) {
      if (isFullscreen) {
        await videoRef.current.dismissFullscreenPlayer();
        setIsFullscreen(false);
      } else {
        await videoRef.current.presentFullscreenPlayer();
        setIsFullscreen(true);
      }
    }
  };

  const switchStream = async (stream: typeof CONFIG.VIDEO_STREAMS[0]) => {
    if (videoRef.current) {
      setCurrentStream(stream);
      setShowStreamSelector(false);
      
      await videoRef.current.unloadAsync();
      await videoRef.current.loadAsync(
        { uri: stream.url },
        { positionMillis: 0, shouldPlay: true }
      );
    }
  };

  return (
    <Card className="m-2 bg-white">
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-1 mr-3">
          <Text variant="h2" className="mb-1">
            {currentStream.title}
          </Text>
          <Text variant="caption">
            {currentStream.description}
          </Text>
        </View>
        
        <TouchableOpacity
          onPress={() => setShowStreamSelector(true)}
          className="bg-blue-600 px-5 py-3 rounded-xl flex-row items-center gap-2 shadow-lg"
          style={{
            elevation: 5,
            shadowColor: '#007AFF',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
          }}
        >
          <Ionicons name="list" size={22} color="#fff" />
          <Text className="text-white font-bold text-base">Streams</Text>
        </TouchableOpacity>
      </View>

      <View className="rounded-xl overflow-hidden bg-black shadow-xl">
        <Video
          ref={videoRef}
          source={{ uri: currentStream.url }}
          style={{ width: '100%', height: 320 }}
          useNativeControls={false}
          resizeMode={ResizeMode.COVER}
          isLooping={false}
          onPlaybackStatusUpdate={(status) => setStatus(status)}
        />

        <View className="bg-black/90 py-3 px-4">
          <View className="mb-0">
            <Slider
              style={{ width: '100%', height: 40 }}
              minimumValue={0}
              maximumValue={status.durationMillis || 0}
              value={status.positionMillis || 0}
              onSlidingComplete={handleSeek}
              minimumTrackTintColor="#007AFF"
              maximumTrackTintColor="#8E8E93"
              thumbTintColor="#007AFF"
            />
            
            <View className="flex-row justify-between px-1">
              <Text className="text-white text-xs font-semibold">
                {formatTime(status.positionMillis)}
              </Text>
              <Text className="text-white text-xs font-semibold">
                {formatTime(status.durationMillis)}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between">
            <TouchableOpacity onPress={skipBackward} className="p-2">
              <Ionicons name="play-back" size={28} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={togglePlayPause} className="p-2">
              <Ionicons
                name={status.isPlaying ? 'pause' : 'play'}
                size={36}
                color="#fff"
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={skipForward} className="p-2">
              <Ionicons name="play-forward" size={28} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={toggleMute} className="p-2">
              <Ionicons
                name={isMuted ? 'volume-mute' : 'volume-high'}
                size={28}
                color="#fff"
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={toggleFullscreen} className="p-2">
              <Ionicons
                name={isFullscreen ? 'contract' : 'expand'}
                size={28}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View className="mt-5 gap-3">
        <View className="flex-row items-center gap-3">
          <Ionicons name="information-circle-outline" size={20} color="#007AFF" />
          <Text variant="body">
            Status: {getVideoStatus(status.isPlaying, status.isBuffering)}
          </Text>
          <Badge
            variant={status.isPlaying ? 'success' : 'default'}
            className="ml-auto"
          >
            {status.isPlaying ? 'Live' : 'Paused'}
          </Badge>
        </View>

        <View className="flex-row items-center gap-3">
          <Ionicons name="stats-chart-outline" size={20} color="#007AFF" />
          <Text variant="body">Format: {currentStream.type}</Text>
        </View>

        <View className="flex-row items-center gap-3">
          <Ionicons name="volume-high-outline" size={20} color="#007AFF" />
          <Text variant="body">Audio: {isMuted ? 'Muted' : 'On'}</Text>
        </View>
      </View>

      <Modal
        visible={showStreamSelector}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowStreamSelector(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setShowStreamSelector(false)}
          className="flex-1 justify-end bg-black/60"
        >
          <TouchableOpacity activeOpacity={1} onPress={(e) => e.stopPropagation()}>
            <View className="bg-white rounded-t-3xl p-6 pb-10">
              <View className="flex-row items-center justify-between mb-6">
                <View>
                  <Text variant="h2">Select Video Stream</Text>
                  <Text variant="caption" className="mt-1">
                    Choose a video to play from start
                  </Text>
                </View>
                <TouchableOpacity 
                  onPress={() => setShowStreamSelector(false)}
                  className="bg-gray-100 p-2 rounded-full"
                >
                  <Ionicons name="close" size={24} color="#000" />
                </TouchableOpacity>
              </View>

              <ScrollView className="max-h-96" showsVerticalScrollIndicator={false}>
                {CONFIG.VIDEO_STREAMS.map((stream) => (
                  <TouchableOpacity
                    key={stream.id}
                    onPress={() => switchStream(stream)}
                    className={`p-5 mb-3 rounded-2xl border-2 ${
                      currentStream.id === stream.id
                        ? 'bg-blue-50 border-blue-500'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                    style={{
                      elevation: currentStream.id === stream.id ? 3 : 0,
                      shadowColor: '#007AFF',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: currentStream.id === stream.id ? 0.2 : 0,
                      shadowRadius: 4,
                    }}
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-1 mr-3">
                        <Text variant="h3" className="mb-2">
                          {stream.title}
                        </Text>
                        <Text variant="caption" className="mb-2">
                          {stream.description}
                        </Text>
                        <Badge
                          variant={stream.type === 'HLS' ? 'success' : 'default'}
                        >
                          {stream.type}
                        </Badge>
                      </View>
                      
                      {currentStream.id === stream.id && (
                        <View className="bg-blue-500 p-2 rounded-full">
                          <Ionicons name="checkmark" size={24} color="#fff" />
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </Card>
  );
}