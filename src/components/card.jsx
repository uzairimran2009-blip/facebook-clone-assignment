import React from 'react';
import './layout.css'
import './Main.jsx';


const UserCard = (props) => {
  console.log(props);
  return (
    <div className='card'>
      <div className="card-top">
        <div className="card-top-left">
          <img src={props.postIcon} alt="profile_picture" />
          <div className="card-top-left-content">
            <h3>{props.titleName}</h3>
            <div className="card-top-left-content-bottom">
              <p className='delay-time'>{props.delayTime}</p>
              <img src={props.earthIcon} alt="Earth" />
            </div>
          </div>
        </div>
        <div className="card-top-right">
          <img className='three-icon' src={props.threeDotsIcon} alt="Three Dots" />
          <img className='cross' src={props.crossIcon} alt="Cross" />
        </div>
      </div>
      <p className='description'>{props.description}</p>
      <img src={props.postImg} alt="Post" />
      <div className="card-bottom">
        <div className="card-bottom-components">
          <div className="card-bottom-component">
            <img src={props.likeIcon} alt="Like" />
            <p>{props.likeNumber}</p>
          </div>
          <div className="card-bottom-component">
            <img src={props.messageIcon} alt="Message" />
            <p>{props.messageNumber}</p>
          </div>
          <div className="card-bottom-component">
            <img src={props.shareIcon} alt="Share" />
            <p>{props.shareNumber}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard;