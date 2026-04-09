'use client';

import * as React from 'react';

type DivProps = React.HTMLAttributes<HTMLDivElement>;

type CardItemProps = DivProps & {
  /** Optional depth hint for 3D effects; kept for API compatibility */
  translateZ?: number | string;
  as?: React.ElementType;
};

export function CardContainer({ className, ...props }: DivProps) {
  return (
    <div
      className={className}
      style={{ perspective: '1000px' }}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: DivProps) {
  return (
    <div
      className={className}
      style={{ transformStyle: 'preserve-3d' }}
      {...props}
    />
  );
}

export function CardItem({ as, className, translateZ, style, ...props }: CardItemProps) {
  const Comp: React.ElementType = as ?? 'div';

  const z =
    typeof translateZ === 'number'
      ? `${translateZ}px`
      : typeof translateZ === 'string'
        ? translateZ
        : undefined;

  return (
    <Comp
      className={className}
      style={{
        ...(style ?? {}),
        transform: z ? `translateZ(${z})` : style?.transform,
      }}
      {...props}
    />
  );
}
