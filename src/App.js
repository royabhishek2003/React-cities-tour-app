import './App.css';
import data from './data';
import Tours from './components/Tours';
import React, { useState } from 'react';
import { useEffect } from 'react';
import Window from './components/Window';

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

  // // Use Effect 
  //   const[text, setText]= useState('');
  //   function clickHandler(event){
  //     setText(event.target.value);
  //     console.log(text);
  //   }
  //   // Variation -1 every Render 
  //   // useEffect(()=>{
  //   //   console.log("Rendering of App is Done!");
  //   // });

  //   // variation- 2 First Render 
  //   // useEffect(()=>{
  //   //   console.log("Rendering of App is Done!");
  //   // },[]) ;

  //   // variation -3 on every time when value of dependency is changed 
  //   // useEffect(()=>{
  //   //    console.log("Value change is observed");
  //   // },[text]);


  //   // variation -4 
  //   useEffect(()=>{
  //     console.log("listner Added! ");

  //     return ()=>{
  //     // add event listner
  //       console.log("Listner removed");
  //     }
  //   },[text]);
  //     // if any canges done on text so before react runs the new state it removes the prevoius state first because 
  //     // because of that we are not having multiple listners 
  return (

    
    // <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-4">
    //   <input type="text" onChange={clickHandler} />
    // </div>


    // <Window></Window>



    <Tours tour={tours} removetour={removeTour}></Tours>

  );
}

export default App;
