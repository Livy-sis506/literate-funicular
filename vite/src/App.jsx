import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1 className="text-2xl font-bold">Hello from Café Fausse!</h1>
      <p>This is a minimal React setup with JSX.</p>
      <button
        className="bg-blue-500 text-white py-2 px-4 rounded-md mt-1 cursor-pointer hover:bg-blue-600 transition-colors duration-100"
        onClick={() => setCount(count + 1)}
      >
        Count: {count}
      </button>
    </div>
  );
}

export default App;
