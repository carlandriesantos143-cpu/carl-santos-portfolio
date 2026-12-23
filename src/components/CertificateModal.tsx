import { useEffect, useState } from 'react';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';

export interface CertificatePreviewData {
  title: string;
  subtitle: string;
  date: string;
  imagePath: string;
  imageAlt?: string;
  credentialId?: string;
  verifyUrl?: string;
}

interface CertificateModalProps {
  item: CertificatePreviewData | null;
  onClose: () => void;
}

export function CertificateModal({ item, onClose }: CertificateModalProps) {
  const [hasError, setHasError] = useState(false);
  const isDev = import.meta.env.DEV;

  useEffect(() => {
    setHasError(false);
  }, [item?.imagePath]);

  if (!item) return null;

  const folderPath = item.imagePath.includes('/')
    ? `public${item.imagePath.slice(0, item.imagePath.lastIndexOf('/') + 1)}`
    : 'public/images/';

  const headerActions = item.verifyUrl ? (
    <a
      href={item.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#64748B] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:border-[#2563EB]"
    >
      <span>Verify credential</span>
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  ) : null;

  return (
    <AccessibleModal
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item.title}
      titleId="certificate-modal-title"
      headerActions={headerActions}
      maxWidthClass="max-w-[920px]"
    >
      <div className="space-y-4 p-5 md:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-[#475569]">
          <p>{item.subtitle}</p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#64748B]">
            <span>{item.date}</span>
            {item.credentialId && <span className="text-[#0F172A]">ID: {item.credentialId}</span>}
          </div>
        </div>

        <div className="flex max-h-[68vh] min-h-[260px] w-full items-center justify-center overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] p-3 md:p-5">
          {hasError ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <ImageIcon className="mb-3 h-5 w-5 text-[#64748B]" aria-hidden="true" />
              {isDev ? (
                <>
                  <p className="text-sm text-[#475569]">
                    Image preview not found at <span className="font-mono text-xs text-[#0F172A]">{item.imagePath}</span>.
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[#64748B]">Add the asset to {folderPath}</p>
                </>
              ) : (
                <p className="text-sm text-[#475569]">Preview image updating</p>
              )}
            </div>
          ) : (
            <img
              src={item.imagePath}
              alt={item.imageAlt || `${item.title} preview`}
              onError={() => setHasError(true)}
              className="max-h-[62vh] w-auto max-w-full object-contain"
            />
          )}
        </div>
      </div>
    </AccessibleModal>
  );
}
