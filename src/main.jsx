import { createRoot } from 'react-dom/client'
import './index.css'
import UserCard from './UserCard'
import Button, { DisableButton, ConfirmButton } from "./Button"




createRoot(document.getElementById('root')).render(
  <>
    <h1 style={{
      color: "white"
    }}>Cockpit</h1>


    <Button title="Click" />
    <DisableButton title="No" />
    <ConfirmButton title="Press it!!!!" />

    <div className='container'>
      <UserCard name="Ashish" role="Admin" micState="On" />
      <UserCard name="Rajesh" role="visitor" micState="Off" />
      <UserCard name="Yash" role="visitor" micState="Off" />
      <UserCard name="Samir" role="visitor" micState="On" />
    </div>
  </>
)
