import React from 'react';
import { useReveal } from '../hooks/useReveal';

export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  variant = 'up',
  threshold = 0.12,
  style = {},
  ...rest
}) {
  const [ref, visible] = useReveal({ threshold });
  const baseClass = variant === 'scale' ? 'reveal-scale' : 'reveal';

  return (
    <Tag
      ref={ref}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
