import { cn } from 'lib/utils';
import * as React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <View
      className={cn(
        'px-3 py-1 rounded-full self-start',
        {
          'bg-primary': variant === 'default',
          'bg-secondary': variant === 'success',
          'bg-orange-500': variant === 'warning',
        },
        className
      )}
    >
      <Text className="text-white text-xs font-semibold">{children}</Text>
    </View>
  );
}