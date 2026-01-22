import nodemailer from "nodemailer";

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  return await transport.sendMail({
    from: `Edrian Biagi <${process.env.EMAIL_FROM}>`,
    to,
    envelope: {
      from: process.env.EMAIL_FROM,
      to,
    },
    subject,
    html,
  });
}
