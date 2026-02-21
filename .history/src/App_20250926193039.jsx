import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import Card from './components/Card/Card'
import Footer from './components/Footer/Footer'


const fetchTicket = async () => {
  const res = await fetch("/public/ticketData.json");
  return res.json();
};

function App() {
  const fetchPromise = fetchTicket();
  console.log(fetchPromise);

  return (
    <>

    <Navbar></Navbar>

    <Banner></Banner>

    <div className="max-w-[1200px] mx-auto mt-15">
        <div className="flex">
          <div className="flex-3/4">
            <h1 className="font-semibold text-xl ">Customer Tickets</h1>
            <Suspense fallback={"Data is loading..."}>
              <Card fetchPromise={fetchPromise}></Card>
            </Suspense>
          </div>
          <div className="flex-1/4 ml-3">
            <h2 className="font-semibold text-xl ">Task Status</h2>
            <p className="text-xs pt-4 text-gray-500">
              Select a ticket to add to Task Status
            </p>
            <h2 className="font-semibold text-xl pt-8">Resolved Task</h2>
            <p className="text-xs pt-4 text-gray-500">No resolved tasks yet.</p>
          </div>
        </div>
      </div>


  

    

  




      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>


      


    
    <Footer></Footer>

    </>
  )
}

export default App
