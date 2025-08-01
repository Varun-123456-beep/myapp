import React from 'react';
export default function Child({ onGreet }) {
  return (
    <div>
      <h2>Child Component</h2>
      <button onClick={onGreet}>Greet Parent</button>
    </div>
  );
}
