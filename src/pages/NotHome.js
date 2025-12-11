import React, { useState, useEffect } from 'react';
import './NotHome.css';  // ← 导入CSS文件

const NotHome = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (count < 0) {
      setCount(0);
      return;
    }
    if (count > 5) {
      setMessage("You passed 5!");
    } else {
      setMessage('');
    }
  }, [count]);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div className="not-home-container">
      <h1>Not Home</h1>
      <p>You've left home! This is a different page.</p>
      
      <div className="counter-box">
        <h2>Counter: {count}</h2>
        
        <div className="button-group">
          <button onClick={increment} className="counter-btn">Increase</button>
          <button onClick={decrement} className="counter-btn">Decrease</button>
        </div>

        {message && <p className="success-message">{message}</p>}
      </div>
    </div>
  );
};

export default NotHome;