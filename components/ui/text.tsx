import { cn } from 'lib/utils';
import * as React from 'react';
import { Text as RNText, TextProps } from 'react-native';

interface CustomTextProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption';
  className?: string;
}

export function Text({
  variant = 'body',
  className,
  ...props
}: CustomTextProps) {
  return (
    <RNText
      className={cn(
        'text-text',
        {
          'text-3xl font-bold': variant === 'h1',
          'text-2xl font-bold': variant === 'h2',
          'text-xl font-semibold': variant === 'h3',
          'text-base': variant === 'body',
          'text-sm text-textSecondary': variant === 'caption',
        },
        className
      )}
      {...props}
    />
  );
}