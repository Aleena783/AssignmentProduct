import React from 'react'
import View from './components/View'
import Nav from './components/Nav'
import PostData from './components/AddProduct'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Nav/>
      {/* <View/>
      <PostData/> */}
      <Routes>
        <Route path='/' element={<View/>}></Route>
        <Route path='/add' element={<PostData/>}></Route>
      </Routes>
      
    </div>
  )
}

export default App
