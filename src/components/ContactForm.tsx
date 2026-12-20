import React, { useState, FormEvent } from 'react';
import './ContactForm.css';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface Web3FormsResponse {
  success: boolean;
  message: string;
}

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus('error');
      setErrorMessage('The contact form is not configured. Please contact us by phone.');
      return;
    }

    formData.append('access_key', accessKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        setStatus('error');
        setErrorMessage(`Request failed (${response.status}). Please try again.`);
        return;
      }

      const data: Web3FormsResponse = await response.json();

      if (data.success) {
        setStatus('success');
        const currentFormData = new FormData(form);
        if (
          ['name', 'email', 'phone', 'message'].every(
            (field) => currentFormData.get(field) === formData.get(field)
          )
        ) {
          form.reset();
        }
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      {/* Optional: Customize the email subject line you receive */}
      <input type="hidden" name="subject" value="New Website Contact Form Submission" />
      
      {/* Optional: Honeypot field to block spam bots */}
      <input type="checkbox" name="botcheck" className="contact-honeypot" />

      <div>
        <label htmlFor="name">Full Name *</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Enter your full name"
          required
        />
      </div>

      <div>
        <label htmlFor="email">Email Address *</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="you@example.com"
          required
        />
      </div>

      <div>
        <label htmlFor="phone">Phone Number *</label>
        <input
          id="phone"
          type="tel"
          name="phone"
          placeholder="415-897-7002"
          required
        />
      </div>

      <div>
        <label htmlFor="message">Message / Pickup Location</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Your text goes here!"
        />
      </div>

      <button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending...' : 'Send Request'}
      </button>

      <p role="status" className="form-status-success">
        {status === 'success' ? 'Request sent! We will get back to you soon.' : ''}
      </p>

      {status === 'error' && (
        <p role="alert" className="form-status-error">{errorMessage}</p>
      )}
    </form>
  );
}
