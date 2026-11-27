
import React from 'react';

interface CurlyArrowProps {
  className?: string;
  width?: number;
  height?: number;
}

export const CurlyArrow: React.FC<CurlyArrowProps> = ({
  className = '',
  width = 110,
  height = 140,
}) => {
  return (
    <div
      className={className}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        WebkitMaskImage: 'url(/curly-arrow.png)',
        maskImage: 'url(/curly-arrow.png)',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        background: 'linear-gradient(135deg, #EA5A18 0%, #F47A38 50%, #FF8E43 100%)',
        filter: 'drop-shadow(0 4px 8px rgba(244, 122, 56, 0.35))',
      }}
    />
  );
};
