import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { CopyEmailButton } from '../components/CopyEmailButton';

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;
const MESSAGE_MIN_LENGTH = 10;
const MESSAGE_MAX_LENGTH = 1500;

const initialValues: FormValues = {
  name: '',
  email: '',
  topic: 'OJT / Internship inquiry',
  message: '',
};

const topicOptions = [
  'OJT / Internship inquiry',
  'Frontend or UI/UX role',
  'Project collaboration',
  'General message',
];

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<{ mailtoHref: string; plainText: string } | null>(null);
  const [draftCopyState, setDraftCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'topic' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedDraft) {
      setPreparedDraft(null);
      setDraftCopyState('idle');
    }
  };

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = current.name.trim();
    const trimmedEmail = current.email.trim();
    const trimmedMessage = current.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Enter your name.';
    } else if (trimmedName.length < NAME_MIN_LENGTH) {
      nextErrors.name = `Enter at least ${NAME_MIN_LENGTH} characters for your name.`;
    } else if (trimmedName.length > NAME_MAX_LENGTH) {
      nextErrors.name = `Keep your name within ${NAME_MAX_LENGTH} characters.`;
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your email address.';
    } else if (trimmedEmail.length > EMAIL_MAX_LENGTH) {
      nextErrors.email = `Keep your email within ${EMAIL_MAX_LENGTH} characters.`;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address (for example, name@company.com).';
    }

    if (!trimmedMessage || trimmedMessage.length < MESSAGE_MIN_LENGTH) {
      nextErrors.message = `Write at least ${MESSAGE_MIN_LENGTH} characters describing your inquiry.`;
    } else if (trimmedMessage.length > MESSAGE_MAX_LENGTH) {
      nextErrors.message = `Keep your message within ${MESSAGE_MAX_LENGTH.toLocaleString()} characters so your email app can open the draft cleanly.`;
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedDraft(null);
      setDraftCopyState('idle');
      if (validationErrors.name) {
        nameRef.current?.focus();
      } else if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();
    const subject = `${values.topic}: ${trimmedName}`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Topic: ${values.topic}`,
      '',
      trimmedMessage,
    ].join('\n');

    const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPreparedDraft({ mailtoHref, plainText: `To: ${siteConfig.email}\nSubject: ${subject}\n\n${body}` });
    setDraftCopyState('idle');
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(preparedDraft.plainText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = preparedDraft.plainText;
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
      setDraftCopyState('copied');
      window.setTimeout(() => setDraftCopyState('idle'), 2400);
    } catch {
      setDraftCopyState('failed');
    }
  };

  const messageLength = values.message.trim().length;
  const messageDescribedBy = errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint';

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12 md:py-16">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h1 className="font-display text-[#0F172A]">Contact</h1>
          <p className="mt-4 max-w-[58ch] text-base leading-[1.65] text-[#475569]">
            Direct contact details for OJT, internship, frontend, UI/UX, or IT and cloud opportunities.
          </p>
        </div>
      </section>

      {/* Direct Details + Accessible Inquiry Form (Operate mode) */}
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            {/* Direct Details */}
            <div>
              <h2 className="font-subhead mb-6 text-[#0F172A]">Direct details</h2>

              <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                <div className="space-y-2 py-5">
                  <dt className="text-xs font-medium text-[#64748B]">Email</dt>
                  <dd className="space-y-2">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex min-h-[44px] items-center font-mono text-sm text-[#0F172A] underline decoration-[#E2E8F0] underline-offset-4 transition-colors duration-150 hover:text-[#2563EB] hover:decoration-[#2563EB] md:min-h-[36px]"
                    >
                      {siteConfig.email}
                    </a>
                    <div>
                      <CopyEmailButton variant="button" label="Copy email" />
                    </div>
                  </dd>
                </div>

                <div className="space-y-1 py-5">
                  <dt className="text-xs font-medium text-[#64748B]">Phone</dt>
                  <dd>
                    <a
                      href={siteConfig.phoneHref}
                      className="inline-flex min-h-[44px] items-center font-mono text-sm text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
                    >
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>

                <div className="space-y-1.5 py-5">
                  <dt className="text-xs font-medium text-[#64748B]">Location</dt>
                  <dd className="text-sm text-[#0F172A]">{siteConfig.location}</dd>
                </div>

                <div className="space-y-2 py-5">
                  <dt className="text-xs font-medium text-[#64748B]">Profiles</dt>
                  <dd className="flex flex-col gap-1">
                    <a
                      href={siteConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
                    >
                      <span>GitHub</span>
                      <span className="font-mono text-xs font-normal text-[#64748B]">
                        ({siteConfig.githubHandle})
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
                    >
                      <span>LinkedIn</span>
                      <span className="font-mono text-xs font-normal text-[#64748B]">
                        (carl-andrie-santos)
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Client-Validated Inquiry Composer */}
            <div>
              <h2 className="font-subhead text-[#0F172A]">Compose an inquiry</h2>
              <p className="mt-2 text-sm text-[#475569]">
                This static portfolio validates your message locally and opens your email client or copies the draft
                with no external form tracker.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A]">
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={NAME_MIN_LENGTH}
                    maxLength={NAME_MAX_LENGTH}
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`mt-1.5 min-h-[44px] w-full border bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] transition-colors duration-150 ${
                      errors.name
                        ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                        : 'border-[#64748B] hover:border-[#0F172A] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A]">
                    Email
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    maxLength={EMAIL_MAX_LENGTH}
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`mt-1.5 min-h-[44px] w-full border bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] transition-colors duration-150 ${
                      errors.email
                        ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                        : 'border-[#64748B] hover:border-[#0F172A] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-[#0F172A]">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={values.topic}
                    onChange={(event) => updateField('topic', event.target.value)}
                    className="mt-1.5 min-h-[44px] w-full border border-[#64748B] bg-[#FFFFFF] px-3.5 text-sm text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A] focus:border-[#2563EB]"
                  >
                    {topicOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F172A]">
                      Message
                    </label>
                    <span
                      id="contact-message-hint"
                      className={`font-mono text-xs ${
                        messageLength > MESSAGE_MAX_LENGTH ? 'text-[#B91C1C]' : 'text-[#64748B]'
                      }`}
                    >
                      {messageLength.toLocaleString()} / {MESSAGE_MAX_LENGTH.toLocaleString()}
                    </span>
                  </div>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={MESSAGE_MIN_LENGTH}
                    maxLength={MESSAGE_MAX_LENGTH}
                    value={values.message}
                    onChange={(event) => updateField('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={messageDescribedBy}
                    className={`mt-1.5 w-full border bg-[#FFFFFF] px-3.5 py-3 text-sm text-[#0F172A] transition-colors duration-150 ${
                      errors.message
                        ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                        : 'border-[#64748B] hover:border-[#0F172A] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className={`inline-flex min-h-[44px] items-center gap-2 px-5 text-sm font-medium transition-colors duration-150 ${
                      preparedDraft
                        ? 'border border-[#64748B] bg-[#FFFFFF] text-[#0F172A] hover:border-[#0F172A]'
                        : 'bg-[#0F172A] text-[#FFFFFF] hover:bg-[#2563EB]'
                    }`}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{preparedDraft ? 'Update email draft' : 'Prepare email draft'}</span>
                  </button>

                  {preparedDraft && (
                    <button
                      type="button"
                      onClick={() => {
                        setValues(initialValues);
                        setErrors({});
                        setPreparedDraft(null);
                        setDraftCopyState('idle');
                      }}
                      className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
                    >
                      Clear form
                    </button>
                  )}
                </div>
              </form>

              {preparedDraft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 space-y-4 border-t border-b border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0F172A]">Email draft ready</p>
                    <p className="text-sm text-[#475569]">
                      Nothing was sent automatically because this site runs without a backend mail server. Open your
                      default mail app or copy the formatted message below.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedDraft.mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#2563EB] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#0F172A]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in email app</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#64748B] bg-[#FFFFFF] px-4 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
                    >
                      {draftCopyState === 'copied' ? (
                        <>
                          <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                          <span>Draft copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>

                  {draftCopyState === 'failed' && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Could not copy automatically. Use Open in email app or copy your message directly.</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
