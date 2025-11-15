import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);
  const [spinKey, setSpinKey] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    setSpinKey(spinKey + 1);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
            <h1 className="text-2xl font-bold">Hello from Café Fausse!</h1>
            <p>This is a minimal React setup with JSX.</p>
            <button
              key={spinKey}
              className={`bg-blue-500 text-white py-2 px-4 rounded-md mt-1 cursor-pointer hover:bg-blue-600 transition-colors duration-100 ${spinKey > 0 ? 'animate-spin-once' : ''}`}
              onClick={handleClick}
            >
              Count: {count}
            </button>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
