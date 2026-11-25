import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  isLink?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', isLink = true }) => {
  const content = (
    <span className={`font-sans font-semibold text-2xl tracking-tight text-mist select-none ${className}`}>
      earlynix<span className="text-tangerine">.</span>
    </span>
  );

  if (isLink) {
    return (
      <Link
        to="/"
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mist focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded px-1 py-0.5"
        aria-label="Earlynix Home"
      >
        {content}
      </Link>
    );
  }

  return content;
};
