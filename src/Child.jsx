import React, { useState } from 'react';

const Child = ({ onsendData }) => {
  // const [val, setVal] = useState(0);

  // const handleUpdate = () => {
  //   onsendData(val);
  // };

  return (
    <div>
      Child data to parent
      <button onClick={() => onsendData(1)}>Increment</button>
      <button onClick={() => onsendData(-1)}>Decremnt</button>
    </div>
  );
};

export default Child;
