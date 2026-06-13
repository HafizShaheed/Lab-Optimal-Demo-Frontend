import { useState, useEffect } from 'react';

const InactivityTimer = ({ onLogout, timeoutInMinutes }) => {
  const [timer, setTimer] = useState(null);

  const resetTimer = () => {
    clearTimeout(timer);
    const newTimer = setTimeout(() => {
      onLogout();
    }, timeoutInMinutes * 60 * 1000);
    setTimer(newTimer);
  };

  useEffect(() => {
    const events = ['mousedown', 'keydown'];

    const onActivity = () => resetTimer();

    events.forEach(event => {
      document.addEventListener(event, onActivity);
    });

    resetTimer(); // Initial setup

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, onActivity);
      });
      clearTimeout(timer);
    };
  }, [onLogout, timeoutInMinutes, timer]);

  return null;
};

export default InactivityTimer;
