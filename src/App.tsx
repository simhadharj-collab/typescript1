import { useState } from 'react'

function App() {
  const [count, setCount] = useState<number>(0)

  const increment = (): void => {
    setCount((c) => c + 1)
  }

  return (
    <div>
      <h1>React+TypeScript - 2500031371</h1>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default App