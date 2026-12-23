import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  surface?: 'white' | 'subtle';
  priority?: boolean;
  paddingClass?: string;
  width?: number;
  height?: number;
  onClick?: () => void;
  actionLabel?: string;
}

function defaultDimensionsForAspect(aspectClass: string): { width: number; height: number } {
  if (aspectClass.includes('16/9')) return { width: 1600, height: 900 };
  if (aspectClass.includes('4/3')) return { width: 1200, height: 900 };
  return { width: 1600, height: 1000 };
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  fit = 'cover',
  surface = 'white',
  priority = false,
  paddingClass = '',
  width,
  height,
  onClick,
  actionLabel,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const folderPath = src.includes('/') ? `public${src.slice(0, src.lastIndexOf('/') + 1)}` : 'public/images/';
  const bgClass = surface === 'white' ? 'bg-[#FFFFFF]' : 'bg-[#F8FAFC]';
  const isDev = import.meta.env.DEV;
  const fallbackDims = defaultDimensionsForAspect(aspectClass);
  const imgWidth = width ?? fallbackDims.width;
  const imgHeight = height ?? fallbackDims.height;

  const content = (
    <div
      className={`relative w-full overflow-hidden border border-[#E2E8F0] ${bgClass} ${aspectClass} ${
        fit === 'contain' ? paddingClass || 'p-4 md:p-6' : ''
      }`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F8FAFC] p-6 text-center">
          <ImageIcon className="mb-3 h-5 w-5 text-[#64748B]" aria-hidden="true" />
          {isDev ? (
            <>
              <p className="max-w-[38ch] text-sm text-[#475569]">
                Image preview not found at <span className="font-mono text-xs text-[#0F172A]">{src}</span>.
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#64748B]">Add the asset to {folderPath}</p>
            </>
          ) : (
            <p className="text-sm text-[#475569]">Preview image updating</p>
          )}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={imgWidth}
          height={imgHeight}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } transition-transform duration-200 ease-out`}
        />
      )}
    </div>
  );

  if (onClick && !hasError) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={actionLabel || `Inspect ${alt}`}
        className="group block w-full text-left"
      >
        {content}
      </button>
    );
  }

  return content;
}
