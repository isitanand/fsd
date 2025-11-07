import React from 'react';
import './profile.css';

function Profile({ data }) {
  return (
    <div className='profile-card'>
      <img src={data.image} alt={`${data.myname}'s profile`} />
      <div className="profile-info">
        <h2>{data.myname.toUpperCase()}</h2>
        <h3>{`${data.branch.toUpperCase()} - ${data.section.toUpperCase()}`}</h3>
        <p>{data.college}</p>
      </div>
    </div>
  );
}

export default Profile;
