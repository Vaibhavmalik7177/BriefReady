import { useMemo, useState } from 'react';
import {
  Check,
  CheckCheck,
  ClipboardCopy,
  ExternalLink,
  FileDown,
  FileText,
  Mail,
  MessageCircle,
  MessageSquareText,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnalysisResult } from '../types/brief';
import {
  copyToClipboard,
  formatClientQuestions,
  formatFullBrief,
} from '../utils/formatters';

interface ClientMessagePreviewProps {
  analysis: AnalysisResult;
  onCopyFullBrief: () => void;
  onCopyClientQuestions: () => void;
  onExportMarkdown: () => void;
  onExportPdf: () => void;
  onNotify?: (message: string) => void;
  recentCopy: 'brief' | 'questions' | 'md' | 'pdf' | null;
}

type PreviewChannel = 'whatsapp' | 'email';
type MessageScope = 'questions' | 'full';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ClientMessagePreview({
  analysis,
  onCopyFullBrief,
  onCopyClientQuestions,
  onExportMarkdown,
  onExportPdf,
  onNotify,
  recentCopy,
}: ClientMessagePreviewProps) {
  const [channel, setChannel] = useState<PreviewChannel>('whatsapp');
  const [messageScope, setMessageScope] = useState<MessageScope>('questions');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');

  const title = analysis.brief.title.trim() || analysis.projectTitle || 'Project Brief';
  const questionsText = formatClientQuestions(analysis.questions, title);
  const fullBriefText = formatFullBrief(analysis);

  const activeMessageText = messageScope === 'questions' ? questionsText : fullBriefText;
  const resolvedSubject =
    emailSubject.trim() ||
    (messageScope === 'questions'
      ? `Quick Questions — ${title}`
      : `Project Brief & Quick Questions — ${title}`);

  const trimmedEmail = recipientEmail.trim();
  const isEmailValid = EMAIL_REGEX.test(trimmedEmail);

  const mailtoDetails = useMemo(() => {
    const safeEmail = isEmailValid ? trimmedEmail : '';
    const encodedSubject = encodeURIComponent(resolvedSubject);
    let bodyToEncode = activeMessageText;
    let wasTruncated = false;

    // Keep mailto URI safely under common ~1900-char client limits
    if (encodeURIComponent(bodyToEncode).length > 1550) {
      wasTruncated = true;
      const note = '\n\n[Full brief copied to your clipboard — paste here if truncated.]';
      let cut = bodyToEncode.slice(0, 900);
      while (cut.length > 200 && encodeURIComponent(cut + note).length > 1550) {
        cut = cut.slice(0, cut.length - 80);
      }
      bodyToEncode = `${cut}...${note}`;
    }

    const href = `mailto:${safeEmail}?subject=${encodedSubject}&body=${encodeURIComponent(
      bodyToEncode
    )}`;
    return { href, wasTruncated };
  }, [activeMessageText, isEmailValid, resolvedSubject, trimmedEmail]);

  const phoneDigits = whatsappPhone.replace(/\D/g, '');
  const isPhoneEmpty = whatsappPhone.trim() === '';
  const isPhoneValid = isPhoneEmpty || phoneDigits.length >= 7;

  const whatsappHref = useMemo(() => {
    const encodedText = encodeURIComponent(activeMessageText);
    if (phoneDigits.length >= 7) {
      return `https://wa.me/${phoneDigits}?text=${encodedText}`;
    }
    return `https://api.whatsapp.com/send?text=${encodedText}`;
  }, [activeMessageText, phoneDigits]);

  const handleSendEmailClick = async () => {
    if (mailtoDetails.wasTruncated) {
      await copyToClipboard(activeMessageText);
      onNotify?.(`Opening mail app for ${trimmedEmail} (full text also copied)!`);
    } else {
      onNotify?.(`Opening mail app for ${trimmedEmail}...`);
    }
  };

  const handleSendWhatsAppClick = async () => {
    await copyToClipboard(activeMessageText);
    onNotify?.(
      phoneDigits.length >= 7
        ? `Opening WhatsApp chat for +${phoneDigits}...`
        : 'Opening WhatsApp — pick a contact to send!'
    );
  };

  return (
    <motion.div
      key="client-message-preview"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-4 min-w-0"
    >
      {/* Channel Switcher + Scope Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div
          role="group"
          aria-label="Choose preview channel"
          className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#09090B] border border-slate-200 dark:border-white/10"
        >
          <button
            type="button"
            aria-pressed={channel === 'whatsapp'}
            onClick={() => setChannel('whatsapp')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              channel === 'whatsapp'
                ? 'bg-white dark:bg-[#1B1B22] text-emerald-700 dark:text-emerald-300 shadow-2xs ring-1 ring-slate-200/80 dark:ring-white/12'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            aria-pressed={channel === 'email'}
            onClick={() => setChannel('email')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              channel === 'email'
                ? 'bg-white dark:bg-[#1B1B22] text-indigo-700 dark:text-indigo-300 shadow-2xs ring-1 ring-slate-200/80 dark:ring-white/12'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Email</span>
          </button>
        </div>

        {/* Message Payload Toggle (Questions Only vs Full Brief) */}
        <div
          role="group"
          aria-label="Choose message content"
          className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#09090B] border border-slate-200 dark:border-white/10"
        >
          <button
            type="button"
            aria-pressed={messageScope === 'questions'}
            onClick={() => setMessageScope('questions')}
            className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              messageScope === 'questions'
                ? 'bg-white dark:bg-[#1B1B22] text-slate-950 dark:text-white shadow-2xs ring-1 ring-slate-200/80 dark:ring-white/12'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            Questions Only
          </button>
          <button
            type="button"
            aria-pressed={messageScope === 'full'}
            onClick={() => setMessageScope('full')}
            className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              messageScope === 'full'
                ? 'bg-white dark:bg-[#1B1B22] text-slate-950 dark:text-white shadow-2xs ring-1 ring-slate-200/80 dark:ring-white/12'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            Full Brief
          </button>
        </div>
      </div>

      {/* Direct Send Controls (Free WhatsApp Link / Direct Mailto) */}
      {channel === 'whatsapp' ? (
        <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-500/25 bg-emerald-50/60 dark:bg-emerald-500/[0.06] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <label
              htmlFor="whatsapp-phone-input"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-950 dark:text-emerald-200"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Send Free Direct WhatsApp Message</span>
            </label>
            <span className="text-[10.5px] font-mono text-emerald-700 dark:text-emerald-300">
              Free · wa.me
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="whatsapp-phone-input"
              type="tel"
              inputMode="tel"
              value={whatsappPhone}
              onChange={(e) => setWhatsappPhone(e.target.value)}
              placeholder="Client phone with country code (e.g. +91 98765 43210) or leave blank"
              className="flex-1 min-w-0 min-h-[40px] rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#09090B] px-3 py-1.5 text-xs text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
            />

            {isPhoneValid ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendWhatsAppClick}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{phoneDigits.length >= 7 ? 'Send on WhatsApp' : 'Open WhatsApp'}</span>
                <ExternalLink className="w-3 h-3 opacity-80 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-xl bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-zinc-400 text-xs font-semibold whitespace-nowrap shrink-0 cursor-not-allowed">
                Enter valid number
              </span>
            )}
          </div>

          <p className="text-[11px] text-emerald-900/80 dark:text-emerald-200/80 leading-relaxed">
            {!isPhoneValid
              ? 'Include country code (at least 7 digits, e.g. +14155550199) or clear the box to choose a contact inside WhatsApp.'
              : 'Opens WhatsApp directly with your message pre-filled — zero API fees.'}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-500/[0.06] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <label
              htmlFor="recipient-email-input"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-950 dark:text-indigo-200"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Send Direct Email</span>
            </label>
            <span className="text-[10.5px] font-mono text-indigo-700 dark:text-indigo-300">
              Free · mailto
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="recipient-email-input"
                type="email"
                inputMode="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="Enter recipient email ID (e.g. client@clinic.com)"
                className="flex-1 min-w-0 min-h-[40px] rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-[#09090B] px-3 py-1.5 text-xs text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
              />

              {isEmailValid ? (
                <a
                  href={mailtoDetails.href}
                  onClick={handleSendEmailClick}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              ) : (
                <span className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-zinc-400 text-xs font-semibold whitespace-nowrap shrink-0 cursor-not-allowed">
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Enter Email ID</span>
                </span>
              )}
            </div>

            <input
              type="text"
              aria-label="Email subject line"
              value={emailSubject}
              onChange={(e) => setEmailSubject(e.target.value)}
              placeholder={`Subject: ${
                messageScope === 'questions'
                  ? `Quick Questions — ${title}`
                  : `Project Brief & Quick Questions — ${title}`
              }`}
              className="w-full min-h-[36px] rounded-xl border border-indigo-200/80 dark:border-indigo-500/20 bg-white/80 dark:bg-[#09090B]/80 px-3 py-1.5 text-xs text-slate-800 dark:text-zinc-200 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <p className="text-[11px] text-indigo-900/80 dark:text-indigo-200/80 leading-relaxed">
            {trimmedEmail && !isEmailValid
              ? 'Please enter a valid email address (e.g. client@company.com).'
              : 'Opens your default email app pre-addressed to this email ID with subject & body ready.'}
          </p>
        </div>
      )}

      {/* Channel Live Preview */}
      {channel === 'whatsapp' ? (
        <div className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden bg-[#ECE5DD] dark:bg-[#0B141A]">
          <div className="px-4 py-2.5 bg-emerald-700 dark:bg-[#202C33] text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-white/20 dark:bg-emerald-500/20 text-white dark:text-emerald-300 flex items-center justify-center text-xs font-semibold shrink-0"
              >
                {title.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate">
                  {phoneDigits.length >= 7 ? `+${phoneDigits}` : `${title} — Client`}
                </p>
                <p className="text-[11px] text-emerald-100/90 dark:text-zinc-400 truncate">
                  {messageScope === 'questions' ? 'Client questions draft' : 'Full brief draft'}
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-100/80 dark:text-zinc-400 shrink-0">
              {analysis.questions.length}Q
            </span>
          </div>

          <div className="p-3.5 sm:p-4 space-y-3 max-h-[340px] overflow-y-auto panel-scroll">
            <div className="ml-auto max-w-[95%] rounded-xl rounded-tr-xs bg-[#DCF8C6] dark:bg-[#005C4B] text-slate-900 dark:text-zinc-50 px-3.5 py-3 shadow-xs border border-emerald-600/15 dark:border-white/5">
              <p className="text-[13px] leading-relaxed whitespace-pre-wrap break-words">
                {activeMessageText}
              </p>
              <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-slate-600 dark:text-emerald-200/80 font-mono">
                <span>Now</span>
                <CheckCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-[#0B0B0E]">
          <div className="px-3.5 sm:px-4 py-3 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] space-y-1.5 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-slate-500 dark:text-zinc-500 w-14 shrink-0">To:</span>
              <span className="font-mono text-[11px] text-slate-800 dark:text-zinc-200 truncate">
                {trimmedEmail || 'Enter email above'}
              </span>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-slate-500 dark:text-zinc-500 w-14 shrink-0">Subject:</span>
              <span className="font-semibold text-slate-900 dark:text-zinc-100 truncate">
                {resolvedSubject}
              </span>
            </div>
          </div>

          <div className="p-3.5 sm:p-4 max-h-[340px] overflow-y-auto panel-scroll">
            <pre className="font-sans text-[13px] leading-relaxed text-slate-800 dark:text-zinc-200 whitespace-pre-wrap break-words">
              {activeMessageText}
            </pre>
          </div>
        </div>
      )}

      {/* One-Click Copy Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          onClick={onCopyClientQuestions}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-white/12 bg-white dark:bg-white/[0.04] text-slate-800 dark:text-zinc-100 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/[0.08] transition-colors whitespace-nowrap cursor-pointer"
        >
          {recentCopy === 'questions' ? (
            <>
              <Check className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
              <span>Copied Questions</span>
            </>
          ) : (
            <>
              <MessageSquareText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
              <span>Copy Questions</span>
            </>
          )}
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          onClick={onCopyFullBrief}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_-4px_rgba(99,102,241,0.65)] transition-colors whitespace-nowrap cursor-pointer"
        >
          {recentCopy === 'brief' ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copied Full Brief!</span>
            </>
          ) : (
            <>
              <ClipboardCopy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy Full Brief</span>
            </>
          )}
        </motion.button>
      </div>

      {/* One-Click Export Pack (PDF & Markdown) */}
      <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 space-y-2">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
          One-Click Export Pack
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.07] text-xs font-semibold text-slate-800 dark:text-zinc-200 transition-colors cursor-pointer"
          >
            {recentCopy === 'md' ? (
              <Check className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
            ) : (
              <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
            )}
            <span>{recentCopy === 'md' ? 'Exported .MD' : 'Download Markdown (.md)'}</span>
          </button>

          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-500/12 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 text-xs font-semibold text-indigo-700 dark:text-indigo-300 transition-colors cursor-pointer"
          >
            {recentCopy === 'pdf' ? (
              <Check className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
            ) : (
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{recentCopy === 'pdf' ? 'Exported PDF!' : 'Download PDF (.pdf)'}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
