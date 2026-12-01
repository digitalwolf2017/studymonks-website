import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, stage, message, source } = body;

    // Validate required fields
    if (!name || (!email && !phone)) {
      return NextResponse.json(
        { error: "Name and at least an email or phone number are required." },
        { status: 400 }
      );
    }

    // Clean helper to remove quotes, leading/trailing whitespace
    const cleanStr = (val?: string) => (val || "").replace(/^["'](.*)["']$/, "$1").trim();
    const escapeHtml = (val?: string) =>
      (val || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const smtpHost = cleanStr(process.env.SMTP_HOST) || "smtp.gmail.com";
    const smtpPort = Number(cleanStr(process.env.SMTP_PORT)) || 465;
    const smtpSecure = cleanStr(process.env.SMTP_SECURE) === "true" || smtpPort === 465;
    const smtpUser = cleanStr(process.env.SMTP_USER || process.env.GMAIL_USER);
    const smtpPass = cleanStr(process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD).replace(/\s+/g, "");
    const mailFromName = cleanStr(process.env.MAIL_FROM_NAME) || "Study Monks Website";
    const mailFrom = cleanStr(process.env.MAIL_FROM) || smtpUser;
    const receiverEmail =
      cleanStr(process.env.LEAD_RECEIVER_EMAIL || process.env.MAIL_TO) ||
      mailFrom ||
      smtpUser;

    if (!smtpUser || !smtpPass) {
      console.warn("⚠️ SMTP credentials (SMTP_USER/GMAIL_USER, SMTP_PASS/GMAIL_APP_PASSWORD) are not set in .env");
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Please add SMTP_USER and SMTP_PASS to your .env file.",
        },
        { status: 500 }
      );
    }

    // Configure Nodemailer transporter
    const transporter = nodemailer.createTransport(
      smtpHost.includes("gmail")
        ? {
            service: "gmail",
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          }
        : {
            host: smtpHost,
            port: smtpPort,
            secure: smtpSecure,
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          }
    );

    const submissionTime = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    });

    const leadSource = source || "Free Trial / Lead Popup Form";
    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email);
    const safeStage = escapeHtml(stage);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
    const safeSource = escapeHtml(leadSource);

    const mailOptions = {
      from: {
        name: mailFromName,
        address: mailFrom,
      },
      to: receiverEmail,
      replyTo: email || smtpUser,
      subject: `🌐 Website Lead: ${name} (${stage || "General Inquiry"})`,
      text: `
New Website Lead — Study Monks (studymonks.com):
--------------------------------------------------
Name: ${name}
Phone: ${phone || "Not provided"}
Email: ${email || "Not provided"}
Cambridge Stage / Grade: ${stage || "Not specified"}
Form Source: Website — ${leadSource}
Message / Notes: ${message || "None"}
Received at: ${submissionTime} (IST)
      `,
      html: `
        <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">
          Website Inquiry from ${safeName} (${safeStage || "General Inquiry"}) • Phone: ${safePhone || "N/A"} • Email: ${safeEmail || "N/A"}
        </div>
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <div style="text-align: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #182C74;">
            <span style="display: inline-block; background-color: #dbeafe; color: #182C74; font-size: 11px; font-weight: bold; letter-spacing: 0.6px; text-transform: uppercase; padding: 4px 12px; border-radius: 999px; margin-bottom: 10px;">
              Study Monks Website
            </span>
            <h2 style="color: #182C74; margin: 0; font-size: 22px;">New Website Lead / Inquiry</h2>
            <p style="color: #64748b; font-size: 13px; margin: 6px 0 0 0;">Received from Study Monks Website (${safeSource})</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr style="background-color: #f8fafc;">
              <td style="padding: 12px 16px; font-weight: bold; color: #475569; width: 35%; border-bottom: 1px solid #e2e8f0;">Full Name:</td>
              <td style="padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #e2e8f0;"><strong>${safeName}</strong></td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: bold; color: #475569; border-bottom: 1px solid #e2e8f0;">Phone Number:</td>
              <td style="padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                <a href="tel:${safePhone}" style="color: #2563eb; text-decoration: none; font-weight: bold;">${safePhone || "Not provided"}</a>
              </td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 12px 16px; font-weight: bold; color: #475569; border-bottom: 1px solid #e2e8f0;">Email Address:</td>
              <td style="padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                <a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none;">${safeEmail || "Not provided"}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: bold; color: #475569; border-bottom: 1px solid #e2e8f0;">Cambridge Stage:</td>
              <td style="padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">
                <span style="background-color: #e0e7ff; color: #3730a3; padding: 4px 10px; border-radius: 6px; font-weight: bold; font-size: 12px;">
                  ${safeStage || "Not specified"}
                </span>
              </td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="padding: 12px 16px; font-weight: bold; color: #475569; border-bottom: 1px solid #e2e8f0;">Source:</td>
              <td style="padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #e2e8f0;">Website &bull; ${safeSource}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; font-weight: bold; color: #475569; vertical-align: top; border-bottom: 1px solid #e2e8f0;">Message / Notes:</td>
              <td style="padding: 12px 16px; color: #0f172a; border-bottom: 1px solid #e2e8f0; line-height: 1.5;">${safeMessage || "No message provided"}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
            Submitted on ${submissionTime} (IST) &bull; Study Monks Website
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    // Also forward to the legacy leads.php in the background so both systems are synchronized
    try {
      fetch("https://studymonks.com/api/leads.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }).catch(() => null);
    } catch {
      // Ignore background sync errors
    }

    return NextResponse.json({
      success: true,
      message: "Lead received and email sent successfully.",
    });
  } catch (error: any) {
    console.error("Error in /api/leads:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process lead" },
      { status: 500 }
    );
  }
}
