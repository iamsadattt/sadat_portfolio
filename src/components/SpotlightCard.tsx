import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '', onMouseMove, ...props }: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
    onMouseMove?.(event);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`spotlight-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
