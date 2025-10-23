import React from 'react'
import Header from './compnents/Header'
import About from './compnents/About'
import Projects from './compnents/Projects'

const App = () => {
  return (
    <div className='w-full overflow-hidden'>
      <Header/>
      <About/>
      <Projects/>

    </div>
  )
}

export default App
