import React, { useState } from 'react';
import { siteConfig } from '../config/site';
import { Mail,Copy, Check, Linkedin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  function handleSubmit(e) {
    e.preventDefault();
    // Native verified fallback: prefill a direct mailto link to Abdul's verified email
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(`Sender Name: ${formState.name}\nSender Email: ${formState.email}\n\nMessage:\n${formState.message}`);
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="section-spacer container" id="contact">
      <div className="section-label">Collaboration</div>
      <h2 className="section-title">Get in Touch</h2>
      <p className="section-desc">
        {siteConfig.identity.availability}. Reach out directly via email or connect on LinkedIn.
      </p>

      <div className="contact-grid">
        <div>
          <div className="contact-info-list">
            <a href={`mailto:${siteConfig.contact.email}`} className="contact-item">
              <div className="contact-item-icon">
                <Mail size={20} />
              </div>
              <div className="contact-item-content">
                <span>Official Email</span>
                <strong>{siteConfig.contact.email}</strong>
              </div>
            </a>

            <a
              href={siteConfig.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item-icon">
                <Linkedin size={20} />
              </div>
              <div className="contact-item-content">
                <span>LinkedIn Profile</span>
                <strong>linkedin.com/in/abdul-majid-1ab08a286</strong>
              </div>
            </a>
          </div>

          <button 
            onClick={handleCopyEmail}
            className="btn btn-outline"
            style={{ fontSize: "0.78rem", padding: "0.35rem 0.75rem", marginTop: "0.5rem" }}
            >
            {copied ? <><Check size={14} color="var(--accent)" /> Copied to Clipboard!</> : <><Copy size={14} /> Copy Email</>}
          </button>

          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.5" }}>
            Note: In accordance with privacy standards, personal phone numbers and residential addresses
            are withheld from public indexing.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">Your Name</label>
            <input
              id="contact-name"
              type="text"
              required
              className="form-input"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              placeholder="e.g. Dr. Alex Vance"
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">Email Address</label>
            <input
              id="contact-email"
              type="email"
              required
              className="form-input"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              placeholder="e.g. alex@institution.org"
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-msg" className="form-label">Message</label>
            <textarea
              id="contact-msg"
              required
              className="form-textarea"
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Share collaboration opportunities, project questions, or research inquiries..."
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            {sent ? (
              <>
                <CheckCircle2 size={16} /> Opening Mail Client...
              </>
            ) : (
              <>
                <Send size={16} /> Send Direct Message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}