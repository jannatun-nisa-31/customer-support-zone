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

    <Banner></Banner>


    <div className="grid grid-cols-2 gap-2.5 mt-4 ">
      {promiseData.map((data) => (
        <div key={data.id}>
          <div className="h-[150px]  bg-gray-100 rounded-lg drop-shadow-lg">
            <div className="flex justify-between p-2">
              <h1 className="font-semibold text-lg">{data.title}</h1>
              <button className="rounded-2xl py-1 px-4 bg-green-300">
                {data.status}
              </button>
            </div>
            <p className="p-2">{data.description}</p>
            <div className="flex justify-between p-2">
              <div className="flex items-center">
                <p className="text-xs font-bold">{data.id}</p>
                <p className="ml-4 text-m">{data.priority}</p>
              </div>
              <div className="flex items-center">
                <p className="text-xs">{data.customer}</p>
                <p className="ml-4 text-xs">
                  <span>🕧</span> {data.createdAt}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    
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
