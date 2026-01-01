import { useState } from 'react'
import UserContextProvider from './userContext/UserContextProvider'
import Profile from './component/Profile'
import Login from './component/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
        <Login/>
        <Profile/>
    </UserContextProvider>
  )
}

export default App
