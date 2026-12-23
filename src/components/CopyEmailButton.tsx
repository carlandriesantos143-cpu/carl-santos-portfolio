import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface CopyEmailButtonProps {
  variant?: 'inline' | 'button';
  label?: string;
  className?: string;
}

export function CopyEmailButton({ variant = 'inline', label = 'Copy email', className = '' }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(siteConfig.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = siteConfig.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        const succeeded = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!succeeded) {
          throw new Error('Clipboard fallback returned false');
        }
      }
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2400);
    } catch {
      setStatus('failed');
      window.setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const baseClass =
    variant === 'button'
      ? 'inline-flex min-h-[44px] items-center gap-2 border border-[#64748B] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]'
      : 'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]';

  return (
    <span className="inline-flex items-center">
      <button type="button" onClick={handleCopy} className={`${baseClass} ${className}`.trim()}>
        {status === 'copied' ? (
          <>
            <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
            <span className="text-[#0F172A]">Email copied</span>
          </>
        ) : status === 'failed' ? (
          <>
            <Copy className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <span>Select email manually</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === 'copied'
          ? 'Email address copied to clipboard.'
          : status === 'failed'
            ? 'Could not copy email automatically. Select email manually.'
            : ''}
      </span>
    </span>
  );
}
