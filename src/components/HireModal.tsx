import { FormEvent, useEffect, useState } from 'react';
import { Check, Mail, X } from 'lucide-react';

interface HireModalProps {
  recipientEmail: string;
  artistName: string;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Single Thumbnail',
  'A/B Test Pack (3 Concepts)',
  'Monthly Channel Retainer',
];

export function HireModal({ recipientEmail, artistName, onClose }: HireModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] = useState('');
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Thumbnail Inquiry — ${scope} (${name || 'New Client'})`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        channel ? `Channel / Link: ${channel}` : '',
        `Scope: ${scope}`,
        '',
        message,
      ]
        .filter((line) => line !== undefined)
        .join('\n')
    );
    return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email, and a short project brief.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Hire ${artistName}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto bg-white p-6 text-neutral-950 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-950">Hire Me</h2>
            <p className="mt-1 text-sm text-neutral-600">
              Share your video idea, timeline, and channel link.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm text-neutral-950 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-neutral-950">
              Inquiry drafted for {artistName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Your brief is ready. Click below to open it in your email app and send it directly
              to <span className="font-medium text-neutral-950">{recipientEmail}</span>.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={buildMailtoHref()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer px-2 text-sm font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="hire-name"
                  className="block text-xs font-semibold text-neutral-950"
                >
                  Name
                </label>
                <input
                  id="hire-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="hire-email"
                  className="block text-xs font-semibold text-neutral-950"
                >
                  Email
                </label>
                <input
                  id="hire-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@channel.com"
                  className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="hire-channel"
                className="block text-xs font-semibold text-neutral-950"
              >
                Channel URL (optional)
              </label>
              <input
                id="hire-channel"
                type="url"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                placeholder="https://youtube.com/@yourchannel"
                className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="hire-scope"
                className="block text-xs font-semibold text-neutral-950"
              >
                Project Scope
              </label>
              <select
                id="hire-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
              >
                {SCOPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hire-message"
                className="block text-xs font-semibold text-neutral-950"
              >
                Video Title &amp; Brief
              </label>
              <textarea
                id="hire-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me the working title, target publish date, and any visual references."
                className="mt-1.5 w-full resize-y rounded-sm border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-neutral-950">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-4 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer px-4 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] cursor-pointer rounded-sm bg-neutral-950 px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
