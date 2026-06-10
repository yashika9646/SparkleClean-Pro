const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.post('/api/send-email', async (req, res) => {
  const { name, email, phone, serviceType, preferredDate, message, source } = req.body;
  
  const ownerEmail = process.env.OWNER_EMAIL || 'yashika9646@gmail.com';
  
  let transporter;
  let isTestAccount = false;
  
  // Choose transport configuration
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    try {
      // Generate test SMTP service from ethereal.email
      const testAccount = await nodemailer.createTestAccount();
      isTestAccount = true;
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      console.log('Created temporary test SMTP account: ', testAccount.user);
    } catch (err) {
      console.error('Failed to create Ethereal test account, sending simple log response.', err);
      // Fallback response if offline or ethereal fails
      return res.status(200).json({
        success: true,
        message: 'Inquiry received by server log (offline fallback).',
        data: req.body
      });
    }
  }

  // Construct Email Content
  const mailOptions = {
    from: `"SparkleCleen Pro Website" <${process.env.SMTP_FROM || 'info@sparklecleanpro.ca'}>`,
    to: ownerEmail,
    subject: `New Lead Inquiry [${source || 'General'}] - ${name}`,
    text: `
      You have received a new inquiry from the SparkleCleen Pro website:
      
      Source Form: ${source || 'General Form'}
      Customer's Name: ${name}
      Customer's Phone Number: ${phone}
      Customer's Email: ${email || 'Not provided'}
      Service Type: ${serviceType || 'Not specified'}
      Preferred Date: ${preferredDate || 'Not specified'}
      Message / Notes:
      ${message || 'None'}
    `,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">New Website Lead</h2>
        <p style="font-size: 14px; color: #64748b;"><strong>Source Form:</strong> ${source || 'General Form'}</p>
        <div style="margin-top: 20px; font-size: 15px; line-height: 1.6;">
          <p><strong>Customer Name:</strong> ${name}</p>
          <p><strong>Customer Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
          <p><strong>Customer Email:</strong> <a href="mailto:${email}">${email || 'Not provided'}</a></p>
          <p><strong>Service Type Selected:</strong> ${serviceType || 'Not specified'}</p>
          <p><strong>Preferred Date:</strong> ${preferredDate || 'Not specified'}</p>
          <p style="margin-top: 15px;"><strong>Message / Notes:</strong></p>
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; border-left: 4px solid #cbd5e1; font-style: italic;">
            ${message || 'None'}
          </div>
        </div>
        <p style="font-size: 12px; color: #94a3b8; margin-top: 30px; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px;">
          Sent automatically from SparkleCleen Pro site lead manager.
        </p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully. MessageId: %s', info.messageId);
    
    if (isTestAccount) {
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log('Preview URL: %s', previewUrl);
      return res.status(200).json({
        success: true,
        message: 'Inquiry received. Email sent to test inbox.',
        previewUrl: previewUrl,
      });
    }
    
    res.status(200).json({ success: true, message: 'Inquiry email sent successfully!' });
  } catch (error) {
    console.error('Failed to send email notification:', error);
    res.status(500).json({ success: false, error: 'Failed to send notification email.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
