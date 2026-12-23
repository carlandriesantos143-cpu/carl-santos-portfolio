import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { X } from 'lucide-react';

interface AccessibleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  titleId: string;
  headerActions?: ReactNode;
  maxWidthClass?: string;
  fallbackFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function AccessibleModal({
  isOpen,
  onClose,
  title,
  titleId,
  headerActions,
  maxWidthClass = 'max-w-[960px]',
  fallbackFocusRef,
  children,
}: AccessibleModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const activeElement = document.activeElement;
    previousFocusRef.current =
      activeElement instanceof HTMLElement &&
      activeElement !== document.body &&
      activeElement !== document.documentElement
        ? activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      const returnTarget =
        previousFocusRef.current && previousFocusRef.current.isConnected
          ? previousFocusRef.current
          : fallbackFocusRef?.current && fallbackFocusRef.current.isConnected
            ? fallbackFocusRef.current
            : null;
      returnTarget?.focus();
    };
  }, [isOpen, onClose, fallbackFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 md:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`flex max-h-[90vh] w-full ${maxWidthClass} flex-col border border-[#E2E8F0] bg-[#FFFFFF]`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-b border-[#E2E8F0] px-5 py-4 sm:flex-nowrap sm:gap-4 md:px-6">
          <h2
            id={titleId}
            className="order-1 min-w-0 flex-1 text-base font-semibold leading-snug text-[#0F172A] sm:truncate"
          >
            {title}
          </h2>
          {headerActions && (
            <div className="order-3 flex w-full flex-wrap items-center gap-2 sm:order-2 sm:w-auto sm:shrink-0 sm:flex-nowrap">
              {headerActions}
            </div>
          )}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="order-2 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#64748B] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A] sm:order-3"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
