import React from 'react';

function Section() {
  return (
    <div className='section'>
      <h4>All available courses</h4>

      <ul>
        <li><h1>Courses</h1></li>
        <li><h1>BCA</h1></li>
        <li><h1>MCA</h1></li>
        <li><h1>BBA</h1></li>
        <li><h1>BSC</h1></li>
      </ul>

      <div>
        <h3>My image</h3>
        <img src="../php.jpeg" alt="img" width="50" height="50" />
      </div>

    </div>
  );
}

export default Section;
