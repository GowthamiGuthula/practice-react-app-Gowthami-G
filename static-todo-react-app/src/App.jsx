// 4. Export Components
// ○ Ensure that both ProfileCard and ProfileContainer are exported.

// Part 2: Combining Components in App.jsx
// 1. Import Components
// ○ Import ProfileContainer into App.jsx.
// 2. Render the Container
// ○ Add ProfileContainer inside the App component
// App.jsx
import React from 'react';
import ProfileContainer from './components/ProfileContainer';

const App = () => {
  return (
    <div>
      <h1>Profile List</h1>
      <ProfileContainer />
    </div>
  );
};

export default App;