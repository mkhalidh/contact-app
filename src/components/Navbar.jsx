import React from 'react'

const Navbar = () => {
  return (
    <div className="h-[60px] my-4 bg-white rounded-lg flex justify-center items-center ">
      <img src="/logos_firebase.svg" alt="firebase"  />
      <h1 className='inter ml-2 text-xl'>Firebase Contact App</h1>
    </div>
  );
}

export default Navbar