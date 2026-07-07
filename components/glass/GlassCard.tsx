import { clsx } from 'clsx';
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

type GlassCardProps<T extends ElementType> = {
  as?: T;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

/** The droplet primitive — every floating panel goes through this. */
export function GlassCard<T extends ElementType = 'div'>({
  as,
  interactive = false,
  className,
  children,
  ...rest
}: GlassCardProps<T>) {
  const Tag = (as ?? 'div') as ElementType;
  return (
    <Tag
      className={clsx('glass', interactive && 'glass-interactive', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
