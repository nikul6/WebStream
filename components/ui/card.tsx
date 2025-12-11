import { cn } from 'lib/utils';
import * as React from 'react';
import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <View
      className={cn(
        'bg-card rounded-xl p-5 shadow-md',
        className
      )}
    >
      {children}
    </View>
  );
}