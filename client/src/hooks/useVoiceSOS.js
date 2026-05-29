import { useEffect, useRef, useCallback } from 'react';

const COMMANDS_EN = ['help', 'emergency', 'accident', 'sos', 'save me'];
const COMMANDS_TA = ['உதவி', 'அவசரம்', 'விபத்து', 'என்னை காப்பாற்று'];

export function useVoiceSOS({ onTrigger, enabled = true, language = 'en' }) {
  const recognitionRef = useRef(null);

  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return false;

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
      const commands = language === 'ta' ? COMMANDS_TA : COMMANDS_EN;
      if (commands.some((c) => transcript.includes(c.toLowerCase()))) {
        onTrigger?.('voice');
      }
    };

    recognition.start();
    recognitionRef.current = recognition;
    return true;
  }, [onTrigger, language]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ok = startListening();
    return () => {
      if (ok) stopListening();
    };
  }, [enabled, startListening, stopListening]);

  return { startListening, stopListening, supported: !!(window.SpeechRecognition || window.webkitSpeechRecognition) };
}
