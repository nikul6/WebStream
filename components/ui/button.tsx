import { cn } from 'lib/utils';
import * as React from 'react';
import { Pressable, Text, View } from 'react-native';

interface ButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function Button({
  onPress,
  children,
  variant = 'default',
  size = 'default',
  className,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={cn(
        'flex-row items-center justify-center rounded-xl',
        {
          'bg-primary': variant === 'default',
          'bg-secondary': variant === 'secondary',
          'bg-transparent border-2 border-primary': variant === 'outline',
          'py-3 px-6': size === 'default',
          'py-2 px-4': size === 'sm',
          'py-4 px-8': size === 'lg',
          'opacity-50': disabled,
        },
        className
      )}
      style={({ pressed }) => [
        {
          opacity: pressed && !disabled ? 0.8 : 1,
        },
      ]}
    >
      {typeof children === 'string' ? (
        <Text
          className={cn('font-semibold text-base', {
            'text-white': variant === 'default' || variant === 'secondary',
            'text-primary': variant === 'outline',
            'text-sm': size === 'sm',
            'text-lg': size === 'lg',
          })}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}