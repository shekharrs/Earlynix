import React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className,
  size = 'lg',
  ...props
}) => {
  const sizeClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-3xl',
    lg: 'max-w-[1200px]',
    xl: 'max-w-[1280px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={cn('mx-auto w-full px-5 sm:px-8 lg:px-16', sizeClasses[size], className)}
      {...props}
    >
      {children}
    </div>
  );
};
