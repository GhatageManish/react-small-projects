import React, { useState, useCallback } from 'react';

  const App = () => {
  const [length, setLength] = useState(8);
  const [isNumAllowed, setIsNumAllowed] = useState(false);
  const [isCharAllowed, setIsCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (isNumAllowed) str += "12334567890";
    if (isCharAllowed) str += "!@#$%^&*{}[]|`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, isNumAllowed, isCharAllowed, setPassword]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-start justify-center py-12 px-4">
      {/* Card */}
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-xl p-6 text-orange-400">
        {/* Heading */}
        <h1 className="text-white text-3xl font-bold text-center mb-6">
          Password Generator
        </h1>

        {/* Input + Button */}
        <div className="flex mb-4 shadow-inner rounded-lg overflow-hidden">
          <input
            type="text"
            value={password}
            className="flex-1 outline-none py-2 px-3 text-gray-900 bg-gray-100"
            placeholder="password"
            readOnly
          />
          <button
            onClick={passwordGenerator}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-semibold transition-colors duration-200"
          >
            Generate
          </button>
        </div>

        {/* Slider */}
        <div className="flex items-center justify-between gap-2 text-sm mt-4">
          <label className="text-gray-300">Length: {length}</label>
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="flex-1 cursor-pointer accent-blue-500"
          />
        </div>

        {/* Optional: Number and Symbol Checkboxes */}
        <div className="flex gap-4 mt-4">
          <label className="flex items-center gap-1 text-gray-300">
            <input
              type="checkbox"
              checked={isNumAllowed}
              onChange={(e) => setIsNumAllowed(e.target.checked)}
              className="accent-blue-500"
            />
            Numbers
          </label>
          <label className="flex items-center gap-1 text-gray-300">
            <input
              type="checkbox"
              checked={isCharAllowed}
              onChange={(e) => setIsCharAllowed(e.target.checked)}
              className="accent-blue-500"
            />
            Symbols
          </label>
        </div>
      </div>
    </div>
  );
};

export default App;
