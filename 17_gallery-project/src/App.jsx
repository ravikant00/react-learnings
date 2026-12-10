import React from 'react'
import { useState } from 'react';
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=10");

    console.log(response.data);
    
    
  }
  

  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">
      <button 
      onClick={getData}
      
      className="bg-green-700 text-white px-4 py-1 rounded-xl">
        GetData</button>
      <div className="flex h-[82%] flex-wrap gap-4 p-2"></div>

      <div className="flex justify-center gap-6 items-center p-4">
        <button
          style={{ opacity: index == 1 ? 0.6 : 1 }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        >
          Prev
        </button>
        <h4>Page</h4>
        <button className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold">
          Next
        </button>
      </div>
    </div>
  );
}

export default App