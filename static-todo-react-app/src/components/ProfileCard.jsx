// Create a ProfileCard.jsx File
// ○ Define a ProfileCard functional component that accepts props for
// name, age, and bio.
// ○ Render the data dynamically using props.



// ProfileCard.jsx
import React from 'react';

const ProfileCard = ({ name, age, bio }) => {   
    return (
        <div className="profile-card">
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <p>Bio: {bio}</p>
        </div>
    );
};

export default ProfileCard;
