import { useId, useRef, useState, type FormEvent } from 'react'
import { send } from '@emailjs/browser'
import { contact, person } from '../../content/site'

type Field = 'from_name' | 'from_email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'error'

const empty = { from_name: '', from_email: '', message: '', service_type: '' }

/** The glass "draft message" card is the real form. Sends through EmailJS. */
function DraftForm() {
  const id = useId()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    // A new edit clears the last result, so "Sent" doesn't linger over a fresh draft.
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const next: Partial<Record<Field, string>> = {}
    if (!form.message.trim()) next.message = 'Write a few words about what you need.'
    if (!form.from_name.trim()) next.from_name = 'Add your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.from_email.trim())) next.from_email = 'Add a valid email.'
    setErrors(next)
    const first = (['message', 'from_name', 'from_email'] as Field[]).find((f) => next[f])
    if (first) return { message: messageRef, from_name: nameRef, from_email: emailRef }[first].current?.focus()

    setStatus('sending')
    try {
      await send(
        contact.emailjs.serviceId,
        contact.emailjs.templateId,
        { ...form, service_type: form.service_type || 'Not specified' },
        { publicKey: contact.emailjs.publicKey },
      )
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  const err = (f: Field) =>
    errors[f] ? (
      <span id={`${id}-${f}-err`} className="mt-1 block font-mono text-[11px] text-[#ffb4a8]">
        {errors[f]}
      </span>
    ) : null
  const describedBy = (f: Field) => (errors[f] ? `${id}-${f}-err` : undefined)

  const input =
    'w-full rounded-xl bg-white/7 px-3.5 py-3 text-[16px] text-ink placeholder:text-white/50 outline-none ring-1 ring-white/10 focus:ring-white/50'

  return (
    <form noValidate onSubmit={submit} aria-label="Message to ciano.webs" className="glass w-full max-w-[640px] rounded-[22px] p-3 text-left">
      <div className="flex gap-4 p-1">
        <div aria-hidden="true" className="logo flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-cobalt text-[20px]">
          c.
        </div>
        <div className="min-w-0 flex-1">
          <label htmlFor={`${id}-message`} className="font-mono text-[10px] tracking-[.08em] text-white/66">
            {contact.draftLabel}
          </label>
          <textarea
            ref={messageRef}
            id={`${id}-message`}
            name="message"
            rows={2}
            value={form.message}
            onChange={set('message')}
            placeholder={contact.placeholder}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy('message')}
            className="mt-1 block w-full resize-none bg-transparent text-[18px] leading-snug font-medium text-ink outline-none placeholder:text-ink/85 focus:placeholder:text-white/45"
          />
          {err('message')}
        </div>
      </div>

      <fieldset className="m-0 mt-2 flex flex-wrap gap-1.5 border-0 p-1">
        <legend className="sr-only">What is it about? (optional)</legend>
        {contact.topics.map((t) => (
          <label
            key={t}
            className="cursor-pointer rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[.04em] text-white/78 ring-1 ring-white/18 transition-colors has-checked:bg-ink has-checked:text-surface has-checked:ring-ink has-focus-visible:outline-2 has-focus-visible:outline-ink"
          >
            <input type="radio" name="service_type" value={t} checked={form.service_type === t} onChange={set('service_type')} className="sr-only" />
            {t}
          </label>
        ))}
      </fieldset>

      <div className="mt-2 grid grid-cols-1 gap-2 p-1 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <label htmlFor={`${id}-name`} className="sr-only">
            Your name
          </label>
          <input
            ref={nameRef}
            id={`${id}-name`}
            name="from_name"
            autoComplete="name"
            placeholder="Your name"
            value={form.from_name}
            onChange={set('from_name')}
            aria-invalid={!!errors.from_name}
            aria-describedby={describedBy('from_name')}
            className={input}
          />
          {err('from_name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="sr-only">
            Your email
          </label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="from_email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="you@email.com"
            value={form.from_email}
            onChange={set('from_email')}
            aria-invalid={!!errors.from_email}
            aria-describedby={describedBy('from_email')}
            className={input}
          />
          {err('from_email')}
        </div>
        <button type="submit" disabled={status === 'sending'} className="light-pill h-[46px] justify-center self-start disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send →'}
        </button>
      </div>

      <p aria-live="polite" className="m-0 px-1.5 font-mono text-[11px] tracking-[.04em]">
        {status === 'sent' && <span className="mt-1 block text-live">✓ Sent. I'll get back to you within a day.</span>}
        {status === 'error' && <span className="mt-1 block text-[#ffb4a8]">✗ That didn't send. Try again, or message me on WhatsApp.</span>}
      </p>
    </form>
  )
}

/** Scene 5: the call to action and the form. */
export function Contact() {
  return (
    <div className="flex flex-col items-center gap-[clamp(20px,3.2vh,34px)] px-5 text-center desk:px-[6vw]">
      <h2 className="m-0 text-[clamp(48px,6.2vw,108px)] leading-[.92] font-semibold tracking-[-0.05em]">
        Got a project?
        <br />
        <span className="accent">Say hi.</span>
      </h2>
      <DraftForm />
      <div className="flex flex-wrap justify-center gap-2.5">
        <a href={person.whatsapp} target="_blank" rel="noopener noreferrer" className="glass-pill text-[15px]!">
          Chat on WhatsApp →
        </a>
        <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="glass-pill text-[15px]!">
          LinkedIn ↗
        </a>
      </div>
    </div>
  )
}

export function ContactFooter({ className = '' }: { className?: string }) {
  return (
    <p className={`m-0 font-mono text-[10px] tracking-[.1em] text-white/62 ${className}`}>
      © {new Date().getFullYear()} CIANO.WEBS ·{' '}
      <a href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
        PRIVACY POLICY
      </a>
    </p>
  )
}
