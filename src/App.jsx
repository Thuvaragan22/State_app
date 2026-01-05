import React, { useState } from 'react';

const CounterApp = () => {
  // Initialize state at 0
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-[#282c34] flex flex-col items-center justify-center text-white font-sans">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-8">Simple Counter App</h1>

      {/* Count Display */}
      <p className="text-xl mb-6">
        Count: <span className="font-mono">{count}</span>
      </p>

      {/* Button Container */}
      <div className="flex gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors font-medium"
        >
          Increment
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors font-medium"
        >
          Decrement
        </button>

        <button
          onClick={() => setCount(0)}
          className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors font-medium"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default CounterApp;