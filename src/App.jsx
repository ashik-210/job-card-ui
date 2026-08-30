import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='bg-black min-h-screen flex justify-center items-center max-sm:flex-col gap-5 p-5 sm:flex-wrap'>
      <Card position={'Junior Developer'} tag1={"App"} tag2={"Testing"} />
      <Card />
      <Card position='Cloud Developer' tag1='Jest' tag2='JWT' />
    </div>
  )
}

export default App