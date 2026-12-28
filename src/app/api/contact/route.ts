import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getSiteData } from "@/lib/site-content";

type ContactFormState = {
    name: string;
    email: string;
    message: string;
};

/** Everything below is attacker-controlled and lands in an HTML email. */
const escapeHtml = (v: string) =>
    v
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export async function POST(request: NextRequest) {
    const data: ContactFormState = await request.json();
    const { name, email, message } = data;

    if (!name?.trim() || !email?.includes("@") || !message?.trim()) {
        return NextResponse.json({ status: "error", ok: false }, { status: 400 });
    }

    // Editable at /admin/site/contact; the env var stays the fallback.
    const { contact } = await getSiteData();
    const to = contact.email.trim() || process.env.CONTACT_EMAIL;
    if (!to) return NextResponse.json({ status: "error", ok: false }, { status: 500 });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    try {
        await transporter.sendMail({
            from: `${name} <${email}>`,
            to,
            replyTo: { name, address: email },
            subject: `[afifzilani.com] New message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `
        <div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#18181b;max-width:600px">
          <p style="margin:0"><strong>${safeName}</strong><br><a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p style="margin:20px 0;white-space:pre-wrap">${safeMessage}</p>
          <p style="margin:0;font-size:12px;color:#71717a">Sent from the contact form on afifzilani.com</p>
        </div>
      `,
        });
        return NextResponse.json({ status: "success", ok: true }, { status: 200 });
    } catch {
        return NextResponse.json({ status: "error", ok: false }, { status: 500 });
    }
}
