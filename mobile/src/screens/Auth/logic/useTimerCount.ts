import {useEffect, useRef, useState} from 'react';

let timer: NodeJS.Timeout;

const useTimerCount = () => {
  const [count, setCount] = useState(35);
  const [isTimerStarted, setIsTimerStarted] = useState(false);

  const startTimer = () => {
    if (isTimerStarted) return;
    setIsTimerStarted(true);
  };

  const stopTimer = () => {
    setIsTimerStarted(false);
    setCount(35);
  };

  const resetTimer = () => {
    stopTimer();
    setCount(35);
  };

  useEffect(() => {
    if (count === 0) {
      stopTimer();
      return;
    }
    if (isTimerStarted) {
      timer = setInterval(() => {
        setCount(prev => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [count, isTimerStarted]);

  return {count, startTimer, stopTimer, resetTimer, isTimerStarted};
};

export default useTimerCount;
