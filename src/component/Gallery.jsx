import React from 'react';
import Profile from './Profile';

function Gallery() {
  const students = [
    {
      myname: "Anand Choubey",
      branch: "CS",
      section: "B",
      college: "Abes Engineering College",
      image: "/images/images/22.jpg",
    },
    {
      myname: "Rohit Sharma",
      branch: "ECE",
      section: "A",
      college: "Abes Engineering College",
      image: "/images/images/24.jpg",
    },
    {
      myname: "Sita Kumari",
      branch: "IT",
      section: "B",
      college: "Abes Engineering College",
      image: "/images/images/23.jpg",
    },
    // Add more students here
  ];

  return (
    <div className="gallery-container">
      {students.map((student, index) => (
        <Profile key={index} data={student} />
      ))}
    </div>
  );
}

export default Gallery;
