import {useState} from 'react';

interface BrandMarkProps {
  variant?: 'color' | 'light';
  className?: string;
}

export function BrandMark({variant = 'color', className = 'h-9 w-9'}: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 100 108"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M50 4C46 11 46 18 50 22C54 18 54 11 50 4Z"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
        <path
          d="M42 15C38 22 40 28 45 30C47 25 46 19 42 15ZM58 15C54 19 53 25 55 30C60 28 62 22 58 15Z"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
        <path
          d="M40 27C36 33 38 39 43 41C45 36 44 30 40 27ZM60 27C56 30 55 36 57 41C62 39 64 33 60 27Z"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
        <path
          d="M21 31C33 34 42 46 43 58C35 53 28 41 21 31ZM79 31C72 41 65 53 57 58C58 46 67 34 79 31Z"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
        <rect
          x="48.5"
          y="23"
          width="3"
          height="36"
          rx="1.5"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
        <path
          d="M40 62H60L54 69L61 76L50 82L39 76L46 69L40 62Z"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
        <path
          d="M10 61C12 61 15 65 18 71C23 79 34 83 45 87C48 89 49 95 47 101H32C28 92 14 87 10 73C8 67 8 61 10 61ZM90 61C92 61 92 67 90 73C86 87 72 92 68 101H53C51 95 52 89 55 87C66 83 77 79 82 71C85 65 88 61 90 61Z"
          fill={variant === 'light' ? '#FFFFFF' : '#1368A4'}
        />
      </svg>
    );
  }

  return (
    <img
      src="/images/logo-paratani.png"
      alt="PT Paratani Muda Indonesia Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`object-contain select-none ${
        variant === 'light' ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  );
}
