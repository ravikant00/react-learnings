import React from 'react'
import { useNavigate } from 'react-router'

export default function Navbar2() {
   let navigate = useNavigate();
    
  return (
    <div>
      <button
        onClick={() => {
          navigate("/");
        }}
        className="font-medium bg-emerald-800 px-5 py-2 rounded m-2 cursor-pointer active:scale-95"
      >
        Return To HomePage
      </button>

      <button
        onClick={() => {
          navigate(-1);
        }}
        className="font-medium bg-emerald-800 px-5 py-2 rounded m-2 cursor-pointer active:scale-95"
      >
        Prev
      </button>

      <button
        onClick={() => {
          navigate(+1);
        }}
        className="font-medium bg-emerald-800 px-5 py-2 rounded m-2 cursor-pointer active:scale-95"
      >
        Next
      </button>
    </div>
  );
}
