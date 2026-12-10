import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { GardenAssistant } from './GardenAssistant';

export const GardenAssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <div className="garden-assistant-widget">
      <div
        id="garden-assistant-popup"
        className="garden-assistant-popup"
        hidden={!isOpen}
        aria-hidden={!isOpen}
      >
        <GardenAssistant onClose={() => setIsOpen(false)} />
      </div>
      <button
        type="button"
        className="garden-assistant-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close garden assistant' : 'Open garden assistant'}
        aria-expanded={isOpen}
        aria-controls="garden-assistant-popup"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>{isOpen ? 'Close' : 'Garden help'}</span>
      </button>
    </div>
  );
};
