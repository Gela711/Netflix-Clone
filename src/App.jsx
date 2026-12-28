import { useState } from 'react'

import './App.css'
import Footer from './Components/Footer/Footer'

import DisplayRow from "./Components/DisplayRow/DisplayRow";
import Banner from './Components/banner/Banner';
import Header from './Components/Header/Header';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
      <Banner/>
      <DisplayRow/>
      <Footer />
    </>
  );
}

export default App
