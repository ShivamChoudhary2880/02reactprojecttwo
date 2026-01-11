import React from 'react';
import delete_icon from '../assets/delete.png';

const UserCard = (props) => {
  return (
    <div className="w-60 h-60 bg-black text-center">
      <p>{props.name}</p>
      <img src={props.image} alt="" />
      <p>{props.desc}</p>
      <img src={props.image} alt="" />
    </div>
  );
}

export default UserCard
