import React, { useState } from 'react';
import Child from './Child';

function App() {
   const [count, setCount] = useState(0);
  const handleUpdate = (data) => {
    setCount((prev) => prev + data);
  };

  return (
    <div>
      <h1>Counter </h1>
      {count}
      <Child onsendData={handleUpdate} />
    </div>
  );
}

export default App
