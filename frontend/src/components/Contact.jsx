import React, { useState } from 'react';

const INITIAL_FORM = { name: '', email: '', message: '' };

function Contact({ email }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Failed to send message.');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section__title">
          <span className="section__title-num">05.</span> Get In Touch
        </h2>
        <p> lets connect</p>

        <div className="contact__layout">
          <div className="contact__intro">
            <p>
              I'm currently open to new opportunities. Whether you have a question,
              a project idea, or just want to say hi — my inbox is always open.
              
            </p>
            {email && (
              <a href={`mailto:${email}`} className="contact__email">
                {email}
              </a>
            )}
          </div>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div className="contact__form-group">
              <label htmlFor="contact-name" className="contact__label">
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="contact__input"
                placeholder="Jane Smith"
                required
                disabled={status === 'loading' || status === 'success'}
                autoComplete="name"
              />
            </div>

            <div className="contact__form-group">
              <label htmlFor="contact-email" className="contact__label">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="contact__input"
                placeholder="jane@example.com"
                required
                disabled={status === 'loading' || status === 'success'}
                autoComplete="email"
              />
            </div>

            <div className="contact__form-group">
              <label htmlFor="contact-message" className="contact__label">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className="contact__input contact__textarea"
                placeholder="Your message..."
                rows={6}
                required
                disabled={status === 'loading' || status === 'success'}
              />
            </div>

            {status === 'success' && (
              <div className="contact__feedback contact__feedback--success" role="alert">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Message sent! I'll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="contact__feedback contact__feedback--error" role="alert">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {errorMsg}
              </div>
            )}

            {status !== 'success' && (
              <button
                type="submit"
                className="btn btn--primary contact__submit"
                disabled={status === 'loading'}
                aria-busy={status === 'loading'}
              >
                {status === 'loading' ? (
                  <>
                    <span className="contact__spinner" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
