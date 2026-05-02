import nodemailer from "nodemailer";
import { createWelcomeEmailTemplate } from "./emailTemplates.js";

export const sendWelcomeEmail = async (email, name, url) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // optional debug
    await transporter.verify();
    console.log("Email server ready");

    const mailOptions = {
      from: `"Chatify" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to Chatify 🎉",
      html: createWelcomeEmailTemplate(name, url),
    };

    await transporter.sendMail(mailOptions);
    console.log("Welcome email sent");
    
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send welcome email");
  }
};