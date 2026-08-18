import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div class="flex flex-col gap-y-1">
        <div className="flex flex-col bg-red-500">
          <h1> Hello, Vite + React!</h1>
        </div>
        <div>
          <p>
            <button
              class="w-30 bg-blue-500 text-white py-2 rounded"
              onClick={() => setCount((count) => count + 1)}
            >
              count is {count}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
