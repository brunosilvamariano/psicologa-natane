'use client';
import { useEffect, useState } from 'react';
import { personalBookingUrl } from './personal-content';
export default function FloatingWhatsApp() {
 const [hidden, setHidden] = useState(false);
 useEffect(() => {
  const contact = document.getElementById('contact');
  if (!contact) return;
  const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0 });
  observer.observe(contact);
  return () => observer.disconnect();
 }, []);
 return <a href={personalBookingUrl} className="floating-whatsapp" data-hidden={hidden} aria-label="Conversar pelo WhatsApp" aria-hidden={hidden} tabIndex={hidden ? -1 : 0}><svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.9 11.9 0 0 0 1.8 17.8L.2 23.6l6-1.6A11.9 11.9 0 0 0 24 11.6c0-3.1-1.2-6-3.5-8.1ZM12 21.3c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4a9.8 9.8 0 1 1 8.2 4.5Zm5.4-7.3c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.4.2-.7.1a8 8 0 0 1-3.9-3.4c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.1.2 2.2 3.4 5.4 4.8 2 .8 2.8.9 3.8.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg></a>;
}
