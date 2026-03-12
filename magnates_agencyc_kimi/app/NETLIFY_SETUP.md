# Netlify Setup Guide for Magnates Agency

## Form Notifications Setup

This website includes a contact form that can send SMS and email notifications when someone submits.

### 1. Deploy to Netlify

1. Push your code to GitHub/GitLab
2. Connect your repository to Netlify
3. Deploy the site

### 2. Enable Netlify Forms

Netlify Forms are automatically enabled. The form is configured with:
- `data-netlify="true"` attribute
- Hidden `form-name` field
- Honeypot field for spam protection

### 3. Email Notifications (Built-in)

Netlify automatically sends email notifications for form submissions.

To configure:
1. Go to your site dashboard in Netlify
2. Navigate to **Forms** → **Form notifications**
3. Add notification → **Email notification**
4. Enter: `Olbiviousguy28@gmail.com`
5. Save

### 4. SMS Notifications (Twilio Required)

To enable SMS notifications to **+1 510-948-1380**:

#### Step 1: Create Twilio Account
1. Go to [twilio.com](https://www.twilio.com)
2. Sign up for a free account
3. Get a phone number (or use your existing one)

#### Step 2: Get Credentials
From your Twilio Console, copy:
- **Account SID** (starts with AC...)
- **Auth Token**
- **Phone Number** (the Twilio number that will send SMS)

#### Step 3: Add Environment Variables in Netlify
1. Go to your site dashboard → **Site settings** → **Environment variables**
2. Add these variables:
   - `TWILIO_ACCOUNT_SID` = your_account_sid
   - `TWILIO_AUTH_TOKEN` = your_auth_token
   - `TWILIO_PHONE_NUMBER` = your_twilio_phone_number (e.g., +1234567890)

#### Step 4: Redeploy
After adding environment variables, trigger a new deploy.

### 5. Enhanced Email (Optional - SendGrid)

For better email delivery, you can use SendGrid:

1. Create a [SendGrid](https://sendgrid.com) account
2. Get an API key
3. Add to Netlify environment variables:
   - `SENDGRID_API_KEY` = your_api_key

### Testing

Submit a test form on your live site. Check:
1. Form appears in Netlify Forms dashboard
2. Email received at Olbiviousguy28@gmail.com
3. SMS received at +1 510-948-1380 (if Twilio configured)

### Phone Number Updates

The phone number **+1 510-948-1380** is used throughout the site:
- Navigation bar
- Hero section CTA
- Contact section
- Footer

To change it, update in these files:
- `src/sections/Navigation.tsx`
- `src/sections/HeroSection.tsx`
- `src/sections/ContactSection.tsx`
- `netlify/functions/form-submission.ts` (for SMS notifications)

### Support

For issues:
- Netlify Forms docs: https://docs.netlify.com/forms/setup/
- Twilio SMS docs: https://www.twilio.com/docs/sms
