import { Handler } from '@netlify/functions';

// Notification configuration
const CONFIG = {
  // Phone number to receive SMS notifications
  smsNumber: '+15109481380',
  // Email to receive notifications
  notificationEmail: 'Olbiviousguy28@gmail.com',
};

// Twilio configuration (user needs to set these in Netlify environment variables)
const getTwilioConfig = () => ({
  accountSid: process.env.TWILIO_ACCOUNT_SID,
  authToken: process.env.TWILIO_AUTH_TOKEN,
  fromNumber: process.env.TWILIO_PHONE_NUMBER,
});

// Send SMS via Twilio
async function sendSMS(to: string, message: string): Promise<boolean> {
  const { accountSid, authToken, fromNumber } = getTwilioConfig();
  
  if (!accountSid || !authToken || !fromNumber) {
    console.log('Twilio not configured. SMS would be sent to:', to);
    console.log('Message:', message);
    return false;
  }

  try {
    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
        },
        body: new URLSearchParams({
          To: to,
          From: fromNumber,
          Body: message,
        }).toString(),
      }
    );

    if (response.ok) {
      console.log('SMS sent successfully');
      return true;
    } else {
      const error = await response.text();
      console.error('SMS send failed:', error);
      return false;
    }
  } catch (error) {
    console.error('SMS send error:', error);
    return false;
  }
}

// Send email notification via Netlify's built-in email or external service
async function sendEmail(to: string, subject: string, body: string): Promise<boolean> {
  // Check if SendGrid is configured
  const sendgridApiKey = process.env.SENDGRID_API_KEY;
  
  if (!sendgridApiKey) {
    console.log('SendGrid not configured. Email would be sent to:', to);
    console.log('Subject:', subject);
    console.log('Body:', body);
    return false;
  }

  try {
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${sendgridApiKey}`,
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: to }],
          },
        ],
        from: { email: 'notifications@magnatesagency.com', name: 'Magnates Agency' },
        subject: subject,
        content: [
          {
            type: 'text/plain',
            value: body,
          },
        ],
      }),
    });

    if (response.ok) {
      console.log('Email sent successfully');
      return true;
    } else {
      const error = await response.text();
      console.error('Email send failed:', error);
      return false;
    }
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

export const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // Parse form data
    const params = new URLSearchParams(event.body || '');
    const formData: Record<string, string> = {};
    
    params.forEach((value, key) => {
      if (key !== 'form-name' && key !== 'bot-field') {
        formData[key] = value;
      }
    });

    // Check for honeypot
    if (params.get('bot-field')) {
      return {
        statusCode: 200,
        body: JSON.stringify({ success: true }),
      };
    }

    const { name, email, company, phone, message } = formData;

    // Prepare notification messages
    const smsMessage = `New lead from Magnates Agency website!\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCompany: ${company || 'N/A'}\nReply STOP to opt out.`;

    const emailSubject = `New Lead: ${name} from ${company || 'Unknown Company'}`;
    const emailBody = `
New consultation request from Magnates Agency website:

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Company: ${company || 'Not provided'}

Message:
${message || 'No message provided'}

---
This is an automated notification from your website.
    `.trim();

    // Send notifications (these will log if not configured)
    const [smsResult, emailResult] = await Promise.all([
      sendSMS(CONFIG.smsNumber, smsMessage),
      sendEmail(CONFIG.notificationEmail, emailSubject, emailBody),
    ]);

    // Log the submission for debugging
    console.log('Form submission received:', {
      name,
      email,
      company,
      phone,
      smsSent: smsResult,
      emailSent: emailResult,
    });

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: JSON.stringify({ 
        success: true,
        notifications: {
          sms: smsResult,
          email: emailResult,
        },
      }),
    };
  } catch (error) {
    console.error('Form submission error:', error);
    
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      }),
    };
  }
};
