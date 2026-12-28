"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Send } from "lucide-react";

const EMPTY = { name: "", email: "", message: "" };
type Field = keyof typeof EMPTY;

const FIELDS: Field[] = ["name", "email", "message"];
const LAST = FIELDS.length - 1;

const QUESTIONS: Record<
    Field,
    { ask: (firstName: string) => string; hint: string; error: string }
> = {
    name: {
        ask: () => "What’s your name?",
        hint: "Your name",
        error: "Please enter your name.",
    },
    email: {
        ask: (n) => `Nice to meet you, ${n}. What’s your email?`,
        hint: "you@example.com",
        error: "That email doesn’t look right. Please check it.",
    },
    message: {
        ask: () => "How can I help?",
        hint: "Tell me what you need",
        error: "Please write a short message.",
    },
};

const isValid = (field: Field, value: string) =>
    field === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) : value.trim() !== "";

const fieldClass =
    "w-full rounded-xl border border-input bg-transparent px-4 py-3.5 text-lg outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 aria-invalid:border-destructive";
const primaryClass =
    "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-125 disabled:opacity-70";
const quietClass =
    "inline-flex items-center gap-2 rounded-full px-3 py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50";

/** One question at a time. Answers are kept when going back or when sending fails. */
export function ContactForm() {
    const [step, setStep] = useState(0);
    const [values, setValues] = useState(EMPTY);
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [error, setError] = useState("");

    const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
    const sentRef = useRef<HTMLHeadingElement>(null);
    // Focus follows the visitor through the steps, but never on page load, which
    // would pull the page down to this section.
    const started = useRef(false);

    const sent = status === "sent";
    const sending = status === "sending";
    const field = FIELDS[step];
    const { ask, hint, error: fieldError } = QUESTIONS[field];

    useEffect(() => {
        if (started.current) (sent ? sentRef : inputRef).current?.focus();
    }, [step, sent]);

    const goTo = (next: number) => {
        started.current = true;
        setError("");
        setStep(next);
    };

    const send = async () => {
        setStatus("sending");
        const ok = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: values.name.trim(),
                email: values.email.trim(),
                message: values.message.trim(),
            }),
            signal: AbortSignal.timeout(20000),
        }).then(
            (r) => r.ok,
            () => false
        );
        started.current = true;
        setStatus(ok ? "sent" : "idle");
        if (!ok) setError("Your message wasn’t sent. Please try again.");
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (sending) return;
        if (!isValid(field, values[field])) {
            setError(fieldError);
            inputRef.current?.focus();
            return;
        }
        setError("");
        if (step < LAST) goTo(step + 1);
        else void send();
    };

    const reset = () => {
        setValues(EMPTY);
        setStatus("idle");
        goTo(0);
    };

    const inputProps = {
        ref: inputRef,
        id: "contact-answer",
        name: field,
        value: values[field],
        placeholder: hint,
        readOnly: sending,
        "aria-invalid": Boolean(error) && !isValid(field, values[field]),
        "aria-describedby": error ? "contact-error" : undefined,
        onChange: (e: { target: { value: string } }) => {
            setValues((v) => ({ ...v, [field]: e.target.value }));
            setError("");
        },
    };

    // The last quarter fills only once the message has really been sent.
    const progress = ((sent ? FIELDS.length : step) + 1) * (100 / (FIELDS.length + 1));

    return (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
            <div
                role="progressbar"
                aria-label="Contact form progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="h-1.5 bg-muted"
            >
                <div
                    className="h-full rounded-r-full bg-primary transition-[width] duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="flex min-h-[380px] flex-col p-6 md:p-10">
                {sent ? (
                    <div className="my-auto animate-in fade-in zoom-in-95 duration-300 text-center">
                        <span className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
                            <Check className="size-7" aria-hidden />
                        </span>
                        <h3
                            ref={sentRef}
                            tabIndex={-1}
                            className="mt-6 text-2xl font-bold tracking-tight outline-none wrap-anywhere"
                        >
                            Thank you, {values.name.trim().split(/\s+/)[0]}.
                        </h3>
                        <p className="mt-2 text-muted-foreground wrap-anywhere">
                            Your message is sent. I’ll reply to {values.email.trim()}.
                        </p>
                        <button type="button" onClick={reset} className={`${quietClass} mt-4`}>
                            Send another message
                        </button>
                    </div>
                ) : (
                    <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
                        <p className="text-sm text-muted-foreground">
                            Question {step + 1} of {FIELDS.length}
                        </p>

                        <div
                            key={field}
                            className="my-auto animate-in fade-in slide-in-from-right-4 py-6 duration-300"
                        >
                            <label
                                htmlFor="contact-answer"
                                className="mb-5 block text-2xl font-bold tracking-tight md:text-3xl wrap-anywhere"
                            >
                                {ask(values.name.trim().split(/\s+/)[0])}
                            </label>
                            {field === "message" ? (
                                <textarea
                                    {...inputProps}
                                    rows={4}
                                    maxLength={5000}
                                    className={`${fieldClass} resize-none`}
                                    onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
                                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey))
                                            e.currentTarget.form?.requestSubmit();
                                    }}
                                />
                            ) : (
                                <input
                                    {...inputProps}
                                    type={field === "email" ? "email" : "text"}
                                    autoComplete={field}
                                    enterKeyHint="next"
                                    maxLength={field === "email" ? 254 : 80}
                                    className={fieldClass}
                                />
                            )}
                            <p
                                id="contact-error"
                                role="alert"
                                className="mt-2 min-h-5 text-sm text-red-600 dark:text-red-400"
                            >
                                {error}
                            </p>
                        </div>

                        <div className="flex items-center justify-between">
                            {step > 0 ? (
                                <button
                                    type="button"
                                    onClick={() => goTo(step - 1)}
                                    disabled={sending}
                                    className={quietClass}
                                >
                                    <ArrowLeft className="size-4" aria-hidden /> Back
                                </button>
                            ) : (
                                <span />
                            )}
                            <button type="submit" disabled={sending} className={primaryClass}>
                                {sending ? (
                                    <>
                                        Sending
                                        <Loader2 className="size-4 animate-spin" aria-hidden />
                                    </>
                                ) : step < LAST ? (
                                    <>
                                        Next <ArrowRight className="size-4" aria-hidden />
                                    </>
                                ) : (
                                    <>
                                        Send message <Send className="size-4" aria-hidden />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
