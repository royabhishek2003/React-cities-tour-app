import './App.css';
import data from './data';
import Tours from './components/Tours';
import React, { useState } from 'react';
import { useEffect } from 'react';

function App() {
  const [tours, setTours] = useState(data);

  function removeTour(id) {
    const newtour = tours.filter((tour) => tour.id !== id);
    setTours(newtour);
  }

  if (tours.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          No Tours Left
        </h2>

        <button
          className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition"
          onClick={() => setTours(data)}
        >
          Refresh
        </button>
      </div>
    );
  }

  return (


    // <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-4">
    //   <input type="text" onChange={clickHandler} />
    // </div>


    // <Window></Window>



    <Tours tour={tours} removetour={removeTour}></Tours>

  );
}

export default App;
