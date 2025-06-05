import React from 'react';

import {
  cn,
} from '@/lib/utils'; // Giả sử cn được định nghĩa trong file utils hoặc cùng file với DailyButton

export interface DailyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'floating';
  size?: 'sm' | 'md' | 'lg';
}

const DailyInput = React.forwardRef<HTMLInputElement, DailyInputProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    // Base styles common to all inputs
    const baseStyles =
      'w-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 placeholder:text-muted-foreground';

    // Variant styles based on Daily.dev design
    const variantStyles = {
      primary: 'bg-background text-foreground border border-primary hover:border-primary/90 rounded-lg',
      secondary: 'bg-secondary text-secondary-foreground border border-border hover:border-secondary/80 rounded-lg',
      tertiary: 'bg-background text-foreground border border-border hover:bg-muted rounded-lg',
      ghost: 'bg-transparent text-foreground border-none hover:bg-muted/50 rounded-lg',
      floating:
        'bg-card text-card-foreground shadow-lg border border-border hover:shadow-xl rounded-xl backdrop-blur-sm',
    };

    // Size styles
    const sizeStyles = {
      sm: 'h-8 px-3 text-xs',
      md: 'h-9 px-4 text-sm',
      lg: 'h-10 px-6 text-base',
    };

    return (
      <input
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

DailyInput.displayName = 'DailyInput';

export { DailyInput };