import micOn from './mic-on.png'
import micOff from './mic-off.png'
import "./UserCard.css"
import Button from './Button'

const UserCard = ({ name, role, micState }) => {
  const avatarColors = ["#6AECE1, #26CCC2, #FFF57E, #FFB76C"]
  const avatarColor = avatarColors[Math.floor(Math.random() * avatarColors.length)]
  return (
    <>
      <div className='user-card'>
        <div className='avatar' style={{ backgroundColor: avatarColor }}>{name[0]}</div>

        <div>

          <div className='name'>{name}</div>
          <div className='role'>{role}</div>

        </div>

 
 <Button title = "Message"/>

        <img src={micState === "On" ? micOn : micOff} className='mic-state' />


      </div>


    </>
  );
}
export default UserCard;