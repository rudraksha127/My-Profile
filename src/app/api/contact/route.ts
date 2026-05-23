import { NextRequest, NextResponse } from "next/server";
import { ContactFormSchema } from "@/lib/validations";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Server-side validation
    const result = ContactFormSchema.safeParse(body);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, message } = result.data;

    // If Resend API key is configured, send the email
    if (resendApiKey) {
      const resend = new Resend(resendApiKey);

      await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: "rudrakshudiya@gmail.com",
        subject: `🔴 RANGER ALERT: New Contact from ${name}`,
        replyTo: email,
        html: `
          <!DOCTYPE html>
          <html>
          <head><meta charset="utf-8"></head>
          <body style="background:#000;color:#fff;font-family:'JetBrains Mono',monospace;padding:40px">
            <div style="max-width:600px;margin:0 auto;border:1px solid rgba(220,38,38,0.3);border-radius:16px;padding:32px;background:linear-gradient(135deg,rgba(20,20,40,0.95),rgba(0,0,0,0.95))">
              <div style="text-align:center;margin-bottom:24px">
                <div style="font-size:40px">⚡</div>
                <h1 style="font-family:'Orbitron',sans-serif;font-size:20px;color:#dc2626;margin:8px 0">NEW TRANSMISSION RECEIVED</h1>
                <p style="font-size:12px;color:rgba(255,255,255,0.4)">COMMAND CENTER — PRIORITY MESSAGE</p>
              </div>
              <table style="width:100%;border-collapse:collapse">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:12px;color:rgba(255,255,255,0.5);width:80px">NAME</td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:14px;color:#fff;font-weight:bold">${name}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:12px;color:rgba(255,255,255,0.5)">EMAIL</td>
                  <td style="padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:14px;color:#60a5fa">${email}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;vertical-align:top;font-size:12px;color:rgba(255,255,255,0.5)">MESSAGE</td>
                  <td style="padding:12px 0;font-size:14px;color:rgba(255,255,255,0.8);white-space:pre-wrap">${message}</td>
                </tr>
              </table>
              <div style="margin-top:24px;padding-top:16px;border-top:1px solid rgba(220,38,38,0.2);text-align:center">
                <p style="font-size:10px;color:rgba(255,255,255,0.2);font-family:'JetBrains Mono',monospace">
                  🔴 MISSION BRIEFING RECEIVED · REPLY TO ${email}
                </p>
              </div>
            </div>
          </body>
          </html>
        `,
      });

      return NextResponse.json({
        success: true,
        message: "MISSION TRANSMITTED ✓",
      });
    }

    // No API key configured — return clear message but still succeed (demo mode)
    console.warn("RESEND_API_KEY not configured — contact form is in demo mode");
    return NextResponse.json({
      success: true,
      message: "MISSION RECEIVED (DEMO MODE) ✓",
      demo: true,
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to transmit message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
