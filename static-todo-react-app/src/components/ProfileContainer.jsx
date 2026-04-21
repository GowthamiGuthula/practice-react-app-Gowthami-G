// 3. Create a ProfileContainer.jsx File
// ○ Create a ProfileContainer functional component.
// ○ Render multiple instances of ProfileCard with different data for each
// profile.
import React from 'react';
import ProfileCard from './ProfileCard';

const ProfileContainer = () => {
  const profiles = [
    { name: 'John Doe', age: 30, bio: 'Software Engineer' },
    { name: 'Jane Smith', age: 25, bio: 'Designer' },
    { name: 'Bob Johnson', age: 35, bio: 'Manager' }
  ];

  return (
    <div>
      {profiles.map((profile, index) => (
        <ProfileCard
          key={index}
          name={profile.name}
          age={profile.age}
          bio={profile.bio}
        />
      ))}
    </div>
  );
};
            

export default ProfileContainer;