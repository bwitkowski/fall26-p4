import { useState } from 'react'
import './App.css'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('Brewers win the world series!')

  return (
    <>
      <Header />
      <section id="center">
        <h1>Hello world</h1>

        <input type="text" placeholder="Type something..." value={message} onChange={(e) => setMessage(e.target.value)} />
        <hr />
        <h2>{message}</h2>
        <hr />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
