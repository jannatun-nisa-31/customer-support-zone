import { Suspense } from 'react'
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

    


    
    <Footer></Footer>

    </>
  )
}

export default App
