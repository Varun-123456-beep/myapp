import React from 'react';
import Child from './Child.js';

export default function Parent() {
  const greet = () => {
    alert('Hello from the Parent!');
  };

  return <Child onGreet={greet} />;
}
