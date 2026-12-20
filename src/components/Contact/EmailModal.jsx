import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSend, FiTrash2 } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

const ModalOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(5, 6, 8, 0.85);
  backdrop-filter: blur(8px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
`;

const ModalContent = styled(motion.div)`
  background: var(--bg);
  width: 100%;
  max-width: 600px;
  max-height: calc(100dvh - 2 * var(--space-4));
  overflow-y: auto;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 48px rgba(5, 6, 8, 0.7);
  display: flex;
  flex-direction: column;
`;

const ModalHeader = styled.div`
  background: var(--surface);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-5);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);

  h2 {
    font-size: var(--fs-base);
    font-weight: 700;
    color: var(--text);
  }
`;

const IconButton = styled.button`
  width: var(--tap);
  height: var(--tap);
  flex: none;
  background: none;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-2);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: rgba(154, 160, 166, 0.12);
    color: var(--yellow);
  }
`;

const FormField = styled.div`
  padding: var(--space-2) var(--space-5);
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 56px;

  label, .label {
    flex: none;
    width: 64px;
    color: var(--muted);
    font-size: var(--fs-sm);
  }

  input {
    flex: 1;
    min-width: 0;
    min-height: var(--tap);
    background: none;
    border: none;
    color: var(--text);
    font-size: var(--fs-base); /* 16px+ prevents iOS zoom on focus */
    outline: none;

    &::placeholder { color: var(--muted); opacity: 0.7; }
  }

  &:focus-within { box-shadow: inset 2px 0 0 var(--yellow); }
`;

const EmailChip = styled(motion.button)`
  min-width: 0;
  max-width: 100%;
  min-height: 32px;
  padding: var(--space-1) var(--space-3);
  background: rgba(245, 194, 66, 0.1);
  color: var(--yellow);
  border: 1px solid rgba(245, 194, 66, 0.25);
  border-radius: var(--radius-sm);
  font-size: var(--fs-sm);
  text-align: left;
  overflow-wrap: anywhere;
  cursor: ${p => (p.$static ? 'default' : 'pointer')};
  transition: background 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: rgba(245, 194, 66, ${p => (p.$static ? 0.1 : 0.16)});
  }
`;

const MessageBody = styled.div`
  padding: var(--space-4) var(--space-5);
  flex-grow: 1;

  textarea {
    display: block;
    width: 100%;
    min-height: clamp(160px, 30vh, 260px);
    background: none;
    border: none;
    color: var(--text);
    resize: vertical;
    font-size: var(--fs-base);
    line-height: var(--lh-body);
    outline: none;

    &::placeholder { color: var(--muted); opacity: 0.7; }
  }

  .error {
    margin-top: var(--space-3);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    background: rgba(229, 72, 58, 0.12);
    color: #FF8A7E;
    font-size: var(--fs-sm);
  }
`;

const ModalFooter = styled.div`
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-5);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  border-top: 1px solid var(--line);
  background: var(--surface);
`;

const SendButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--tap);
  padding: 0 var(--space-5);
  background: var(--yellow);
  color: var(--bg);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--fs-sm);
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover { background: #F7CF66; transform: translateY(-1px); }
  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

const Success = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-7) var(--space-5);
  text-align: center;

  .icon {
    width: 72px;
    height: 72px;
    margin-bottom: var(--space-2);
    border-radius: 50%;
    border: 2px solid var(--yellow);
    background: rgba(245, 194, 66, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--yellow);
  }

  h2 { font-size: var(--fs-xl); }
  p { color: var(--text-2); font-size: var(--fs-base); max-width: 40ch; }
`;

const EmailModal = ({ isOpen, onClose, defaultTo }) => {
  const [formData, setFormData] = useState({
    from: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState(null);
  const [isFromEditing, setIsFromEditing] = useState(true);

  // Reset form when modal opens or closes
  useEffect(() => {
    if (isOpen) {
      setFormData({ from: '', subject: '', message: '' });
      setError(null);
      setIsSending(false);
      setIsSent(false);
      setIsFromEditing(true);
    }
  }, [isOpen]);

  // Close on Escape, and stop the page behind the dialog from scrolling
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    // Filter out same-email sending
    if (formData.from.toLowerCase().trim() === defaultTo.toLowerCase().trim()) {
      setError("You cannot send a message to your own email address. Please use a different sender email.");
      return;
    }

    setIsSending(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const currentTime = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    const templateParams = {
      name: formData.from,
      email: formData.from,
      title: formData.subject,
      message: formData.message,
      time: currentTime
    };

    // Send the notification email to you
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log('Notification sent!', response.status, response.text);

        // Also send the auto-reply email to the sender
        return emailjs.send(serviceId, autoReplyTemplateId, templateParams, publicKey);
      })
      .then((response) => {
        console.log('Auto-reply sent!', response.status, response.text);
        setIsSending(false);
        setIsSent(true);
        setTimeout(() => {
          onClose();
          setTimeout(() => setIsSent(false), 500);
        }, 3000);
      })
      .catch((err) => {
        console.error('EMAILJS ERROR:', err);
        setIsSending(false);
        setError('Failed to send message. Please try again or reach out on LinkedIn.');
      });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <ModalOverlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <ModalContent
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={isSent ? undefined : 'email-modal-title'}
            aria-label={isSent ? 'Message sent' : undefined}
          >
            <AnimatePresence mode="wait">
              {!isSent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ModalHeader>
                    <h2 id="email-modal-title">New Message</h2>
                    <IconButton type="button" onClick={onClose} aria-label="Close"><FiX size={20} /></IconButton>
                  </ModalHeader>

                  <form onSubmit={handleSubmit}>
                    <FormField>
                      <label htmlFor="email-from">From</label>
                      {isFromEditing ? (
                        <input
                          id="email-from"
                          type="email"
                          autoComplete="email"
                          name="from"
                          placeholder="Your email address"
                          required
                          autoFocus
                          value={formData.from}
                          onChange={handleChange}
                          onBlur={() => formData.from && setIsFromEditing(false)}
                        />
                      ) : (
                        <EmailChip
                          type="button"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          onClick={() => setIsFromEditing(true)}
                          aria-label={`From ${formData.from}, click to edit`}
                        >
                          {formData.from}
                        </EmailChip>
                      )}
                    </FormField>

                    <FormField>
                      <span className="label">To</span>
                      <EmailChip as="span" $static>
                        {defaultTo}
                      </EmailChip>
                    </FormField>

                    <FormField>
                      <label htmlFor="email-subject">Subject</label>
                      <input
                        id="email-subject"
                        type="text"
                        name="subject"
                        placeholder="What's this about?"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </FormField>

                    <MessageBody>
                      <textarea
                        name="message"
                        aria-label="Message"
                        placeholder="Write your message here..."
                        required
                        value={formData.message}
                        onChange={handleChange}
                      />
                      {error && (
                        <div className="error" role="alert">
                          {error}
                        </div>
                      )}
                    </MessageBody>

                    <ModalFooter>
                      <SendButton type="submit" disabled={isSending}>
                        {isSending ? 'Sending...' : 'Send'} <FiSend size={16} aria-hidden="true" />
                      </SendButton>
                      <IconButton type="button" onClick={() => setFormData({ from: '', subject: '', message: '' })} aria-label="Clear message">
                        <FiTrash2 size={18} />
                      </IconButton>
                    </ModalFooter>
                  </form>
                </motion.div>
              ) : (
                <Success
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  role="status"
                >
                  <motion.div
                    className="icon"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  >
                    <FiSend size={32} aria-hidden="true" />
                  </motion.div>
                  <h2>Message Sent!</h2>
                  <p>Thanks for reaching out. I&apos;ve received your message and sent a confirmation to your email.</p>
                </Success>
              )}
            </AnimatePresence>
          </ModalContent>
        </ModalOverlay>
      )}
    </AnimatePresence>
  );
};

EmailModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  defaultTo: PropTypes.string.isRequired,
};

export default EmailModal;
