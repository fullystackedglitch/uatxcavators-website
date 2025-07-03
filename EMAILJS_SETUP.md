# EmailJS Setup Guide

To enable actual email sending from your sponsorship form, you need to set up EmailJS. Follow these steps:

## 1. Create EmailJS Account

1. Go to [EmailJS](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

## 2. Create Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (recommended) and connect your `uatxcavators@gmail.com` account
4. Note down your **Service ID** (e.g., `service_xyz123`)

## 3. Create Email Template

1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Set up your template with these variables:

```
Subject: {{subject}}

From: {{from_name}} ({{from_email}})
Company: {{company}}

Message:
{{message}}
```

4. Note down your **Template ID** (e.g., `template_abc456`)

## 4. Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `user_def789`)

## 5. Update Your Code

In `src/components/Contact.js`, replace these placeholders with your actual values:

```javascript
const serviceID = 'YOUR_SERVICE_ID'; // Replace with your Service ID
const templateID = 'YOUR_TEMPLATE_ID'; // Replace with your Template ID  
const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your Public Key
```

## 6. Test the Form

1. Start your development server: `npm start`
2. Navigate to the sponsorship form
3. Fill out and submit a test form
4. Check your `uatxcavators@gmail.com` inbox

## 7. Production Considerations

### Environment Variables (Recommended)
For security, store your keys in environment variables:

1. Create a `.env` file in your project root:
```
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

2. Update your code to use environment variables:
```javascript
const serviceID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const templateID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
```

3. Add `.env` to your `.gitignore` file

### Rate Limiting
- Free plan: 200 emails/month
- If you need more, consider upgrading to a paid plan

## 8. Alternative Services

If you prefer other email services, EmailJS also supports:
- Outlook
- Yahoo
- Custom SMTP
- SendGrid
- Mailgun

## Troubleshooting

- **CORS errors**: Make sure you're using the correct domain in EmailJS settings
- **Template errors**: Ensure all variables in your template match the ones sent from the form
- **Gmail blocking**: You might need to enable "Less secure app access" or use App Passwords

Your sponsorship form will now send emails directly to `uatxcavators@gmail.com` without requiring users to have an email client configured! 