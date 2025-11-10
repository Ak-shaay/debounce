import './App.css';
import { useState, useMemo } from 'react';

function App() {
  const [search, setSearch] = useState("");

  const debounce = (fn, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        fn(...args);
      }, delay);
    };
  };

  const handleChange = (value) => {
    console.log("Searched for: ", value);
  };

  // useMemo ensures debounce function is stable and not recreated on each render
  const debouncedSearch = useMemo(
    () => debounce(handleChange, 300),
    []
  );

  return (
    <div className="App">
      <label>Debounce search</label>
      <input
        type="text"
        value={search}
        onChange={(e) => {
          const value = e.target.value;
          setSearch(value);
          debouncedSearch(value);
        }}
      />
    </div>
  );
}

export default App;
