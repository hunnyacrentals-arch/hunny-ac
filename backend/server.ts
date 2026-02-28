import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import rateLimit from "express-rate-limit";

dotenv.config();

console.log("ENV CHECK:", process.env.EMAIL_USER);

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error("❌ EMAIL ENV VARIABLES NOT LOADED");
  process.exit(1);
}

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST"],
  credentials: true
}));

// Global Rate Limiter (Prevents Spam Attacks)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per IP per window
  message: "Too many requests. Please try again later."
});

app.use('/api', limiter);

/* ==============================
   EMAIL CONFIGURATION
================================= */

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465, false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  family: 4
}as any);

// Verify connection on startup
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ SMTP Connection Failed:");
    console.error(error);
  } else {
    console.log("✅ SMTP Server is ready to send emails");
  }
});

/* ==============================
   RENTAL ENQUIRY ROUTE
================================= */

app.post('/api/enquiry', async (req, res) => {
  try {
    console.log("📩 RAW BODY:", req.body);

    const { name, phone, location, message } = req.body;

    if (!name || !phone || !location || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Rental Enquiry from ${name}`,
      text: message
    });

    console.log("✅ Email sent:", info.response);

    return res.json({ success: true });

  } catch (error) {
    console.error("🔥 FULL EMAIL ERROR:", error);
    return res.status(500).json({
      error: "Failed to send enquiry email",
      details: error?.message
    });
  }
});

/* ==============================
   REPAIR SERVICE ROUTE
================================= */

app.post('/api/repair', async (req, res) => {
  try {
    const { name, phone, address, serviceType, issueType, message } = req.body;

    if (!name || !phone || !address || !serviceType || !issueType) {
      return res.status(400).json({ error: 'All required fields missing' });
    }

    const emailContent = `
 REPAIR SERVICE REQUEST

Problem Type: ${issueType}
Service Type: ${serviceType}

Customer Name: ${name}
Phone: ${phone}
Address: ${address}

Additional Details:
${message || "No additional details provided"}
    `;

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New  Repair Request from ${name}`,
      text: emailContent
    });

    console.log("✅ Repair Email Sent:", info.response);

    return res.json({ success: true });

  } catch (error) {
    console.error("🔥 REPAIR EMAIL ERROR:", error);
    return res.status(500).json({
      error: "Failed to send repair request",
      details: error?.message
    });
  }
});


/* ==============================
   BUY AC ROUTE
================================= */

app.post('/api/buy', async (req, res) => {
  try {
    const {
      name,
      phone,
      location,
      brand,
      type,
      tonnage,
      salePrice,
      warrantyMonths
    } = req.body;

    if (!name || !phone || !location) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const emailContent = `
AC PURCHASE REQUEST

Product Details:
Brand: ${brand}
Type: ${type}
Tonnage: ${tonnage} Ton


Customer Details:
Name: ${name}
Phone: ${phone}
Location: ${location}
    `;

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New AC Purchase Request from ${name}`,
      text: emailContent
    });

    console.log("✅ Buy Email Sent:", info.response);

    return res.json({ success: true });

  } catch (error) {
    console.error("🔥 BUY EMAIL ERROR:", error);
    return res.status(500).json({
      error: "Failed to send purchase request",
      details: error?.message
    });
  }
});


/* ==============================
   SELL (BUY-BACK) ROUTE
================================= */

app.post('/api/sell', async (req, res) => {
  try {
    const {
      name,
      phone,
      location,
      brand,
      age,
      condition
    } = req.body;

    if (!name || !phone || !location || !brand || !age || !condition) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const emailContent = `
AC SELL-BACK REQUEST

AC Details:
Brand: ${brand}
Age: ${age} Years
Condition: ${condition}

Customer Details:
Name: ${name}
Phone: ${phone}
Location: ${location}
    `;

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New AC Sell Request from ${name}`,
      text: emailContent
    });

    console.log("✅ Sell Email Sent:", info.response);

    return res.json({ success: true });

  } catch (error) {
    console.error("🔥 SELL EMAIL ERROR:", error);
    return res.status(500).json({
      error: "Failed to send sell request",
      details: error?.message
    });
  }
});







/* ==============================
   SERVER
================================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.use((err: any, req: any, res: any, next: any) => {
  console.error("GLOBAL ERROR HANDLER:");
  console.error(err);
  res.status(500).json({
    error: "Server error",
    details: err.message
  });
});
