import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import Footer from './components/Footer/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Navbar></Navbar>

    <div className="  flex gap-5 mt-5 max-w-[1200px] mx-auto">
      <div className="hero-content text-center flex-1 bg-base-200 py-13 bg-linear-to-br from-[#422AD5] to-fuchsia-500 text-white rounded-lg">
        <div className="">
          <h1 className="text-l font-semibold">In Progress</h1>
          <p className="py-3 text-4xl font-bold">0</p>
        </div>
      </div>

      <div className="hero-content text-center flex-1 bg-base-200 bg-linear-to-br from-green-400 to-teal-500 text-white rounded-lg">
        <div className="max-w-md">
          <h1 className="text-l font-semibold">Resolved</h1>
          <p className="py-3 text-4xl font-bold">0</p>
        </div>
      </div>
    </div>

    <Banner></Banner>

  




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
