import React from 'react'
import Profile from './Components/Profile'
import Nav from './Components/Nav'
import Cards from './Components/Cards'
import { BsJavascript } from 'react-icons/bs'
import NewProfile from './Components/NewProfile'
import NewNAv from './Components/NewNAv'


function App() {
  return (
    <div class="">
      {/* <Profile /> */}
      <NewProfile/>
      <NewNAv />
      <Cards />
    </div>
  )
}

export default App
