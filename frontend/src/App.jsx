import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Blogs from './components/Blogs'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Blogs/>}></Route>
        <Route ></Route>
      </Routes>
    </>
  )
}

export default App
