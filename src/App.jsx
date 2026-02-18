import { useState } from 'react'
import './App.css'

function App() {
  const [openLogin, setOpenLogin] = useState(false)
  const [openRegister, setOpenRegister] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  const handleLogin = () => {
    setOpenLogin(false)
    setOpenRegister(false)
    setShowDashboard(true)
  }

  return (
    <>
      {!showDashboard && (
        <>
          <button onClick={() => {
            setOpenLogin(true)
            setOpenRegister(false)
          }}>
            Open Login
          </button>

          <button onClick={() => {
            setOpenRegister(true)
            setOpenLogin(false)
          }}>
            Open Registration
          </button>
        </>
      )}

      {openLogin && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /> <br />
            <input type="password" placeholder="Password" /> <br />

            <div className="actions">
              <button onClick={() => setOpenLogin(false)}>Cancel</button>
              <button onClick={handleLogin}>Login</button>
            </div>
          </div>
        </div>
      )}

      {openRegister && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            <input type="text" placeholder="Username" /> <br />
            <input type="password" placeholder="Password" /> <br />

            <div className="actions">
              <button onClick={() => setOpenRegister(false)}>Cancel</button>
              <button>Register</button>
            </div>
          </div>
        </div>
      )}

      {showDashboard && (
        <div className="dashboard">
          <h1>Welcome to Dashboard 🎉</h1>
          <p>You are successfully logged in.</p>

          <button onClick={() => {
            setShowDashboard(false)
          }}>
            Logout
          </button>
        </div>
      )}
    </>
  )
}

export default App
