const nodemailer = require('nodemailer');

// Create transporter with Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: 'swapnilchidrawar46@gmail.com',
    pass: 'gykjaayxaboqrwrv' // 16-character app password
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Verify transporter configuration
transporter.verify(function (error, success) {
  if (error) {
    console.error('❌ Email transporter verification failed:', error.message);
    console.log('\n📧 To fix Gmail authentication:');
    console.log('1. Go to: https://myaccount.google.com/security');
    console.log('2. Enable 2-Step Verification if not enabled');
    console.log('3. Go to: https://myaccount.google.com/apppasswords');
    console.log('4. Generate a new App Password for "Mail"');
    console.log('5. Update the password in backend/src/utils/emailService.js\n');
  } else {
    console.log('✅ Email server is ready to send emails');
  }
});

/**
 * Send welcome email with login credentials to new employee
 */
const sendWelcomeEmail = async (employeeData) => {
  const { email, name, loginId, temporaryPassword, employeeId, companyName } = employeeData;

  const mailOptions = {
    from: '"WorkSphere HR" <swapnilchidrawar46@gmail.com>',
    to: email,
    subject: `Welcome to ${companyName} - Your Account Credentials`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .credentials-box { background: white; border: 2px solid #10b981; border-radius: 8px; padding: 20px; margin: 20px 0; }
          .credential-item { margin: 15px 0; }
          .credential-label { font-weight: 600; color: #6b7280; font-size: 14px; }
          .credential-value { font-family: monospace; font-size: 16px; color: #111827; background: #f3f4f6; padding: 8px 12px; border-radius: 4px; display: inline-block; margin-top: 5px; }
          .button { display: inline-block; background: #10b981; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 20px 0; }
          .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px; }
          .warning { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 28px;">Welcome to ${companyName}!</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Your employee account has been created</p>
          </div>
          
          <div class="content">
            <h2 style="color: #111827; margin-top: 0;">Hi ${name},</h2>
            
            <p>Welcome aboard! Your HR team has created your employee account. Below are your login credentials to access the WorkSphere employee portal.</p>
            
            <div class="credentials-box">
              <h3 style="margin-top: 0; color: #10b981;">Your Login Credentials</h3>
              
              <div class="credential-item">
                <div class="credential-label">Employee ID:</div>
                <div class="credential-value">${employeeId}</div>
              </div>
              
              <div class="credential-item">
                <div class="credential-label">Login ID:</div>
                <div class="credential-value">${loginId}</div>
              </div>
              
              <div class="credential-item">
                <div class="credential-label">Temporary Password:</div>
                <div class="credential-value">${temporaryPassword}</div>
              </div>
              
              <div class="credential-item">
                <div class="credential-label">Email:</div>
                <div class="credential-value">${email}</div>
              </div>
            </div>
            
            <div class="warning">
              <strong>⚠️ Important:</strong> This is a temporary password. You must activate your account and create a new password on your first login.
            </div>
            
            <h3 style="color: #111827;">Next Steps:</h3>
            <ol style="line-height: 2;">
              <li>Visit the employee portal at <strong>http://localhost:5174</strong></li>
              <li>Click on <strong>"Sign Up"</strong> (Account Activation)</li>
              <li>Enter your <strong>Employee ID</strong> and <strong>Email</strong></li>
              <li>Create a new secure password</li>
              <li>Login with your Login ID or Email and new password</li>
            </ol>
            
            <center>
              <a href="http://localhost:5174/signup" class="button">Activate Your Account</a>
            </center>
            
            <p style="margin-top: 30px; color: #6b7280; font-size: 14px;">
              <strong>Need help?</strong> Contact your HR team or reply to this email.
            </p>
          </div>
          
          <div class="footer">
            <p>This is an automated email from WorkSphere HR System.</p>
            <p>© 2026 ${companyName}. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendWelcomeEmail
};
