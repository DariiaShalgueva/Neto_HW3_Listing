import React from 'react'
import Listing from './components/Listing'
import { listingsData } from './data/data'

function App() {
  return (
    <div className="wrapper">
      <Listing items={listingsData} />
    </div>
  )
}

export default App