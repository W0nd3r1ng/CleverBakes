# EmailJS Setup Instructions

## Configuration

The contact form is configured to use EmailJS. You need to set up your EmailJS account and update the configuration in `src/components/Contact.jsx`.

### Steps:

1. **Create an EmailJS Account**
   - Go to https://www.emailjs.com/
   - Sign up for a free account

2. **Create an Email Service**
   - In the EmailJS dashboard, go to "Email Services"
   - Add a new service (Gmail, Outlook, etc.)
   - Note your **Service ID** (e.g., `service_test`)

3. **Create an Email Template**
   - Go to "Email Templates"
   - Create a new template
   - Use these template variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{message}}` - Message content
     - `{{reply_to}}` - Reply-to email (same as from_email)
   - Set the "To Email" field to: `dumpstermail000@gmail.com`
   - Note your **Template ID** (e.g., `template_test`)

4. **Get Your Public Key**
   - Go to "Account" → "General"
   - Copy your **Public Key**

5. **Update Contact.jsx**
   - Open `src/components/Contact.jsx`
   - Find these lines (around line 25-27):
     ```javascript
     const serviceId = 'service_test'
     const templateId = 'template_test'
     const publicKey = 'YOUR_PUBLIC_KEY'
     ```
   - Replace with your actual values:
     ```javascript
     const serviceId = 'your_service_id'
     const templateId = 'your_template_id'
     const publicKey = 'your_public_key'
     ```

### Testing

After setup, test the form by:
1. Filling out the contact form
2. Submitting it
3. Checking `dumpstermail000@gmail.com` for the email

The form will show success/error messages automatically.

