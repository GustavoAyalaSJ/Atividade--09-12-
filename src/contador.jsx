import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  return (
    <div>
      {/* Este div representa o "Quadrado". 
      
      */}
      <div data-testid="counter-square">
        {count}
      </div>

      <button onClick={handleIncrement}>
        Aumentar valor
      </button>
    </div>
  );
}