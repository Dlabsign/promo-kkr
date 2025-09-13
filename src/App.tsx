import React, { useState, useEffect } from 'react';

// Main component for the responsive image app
function App() {
  // State to store the current orientation.
  // We initialize it by checking the window's orientation on first load.
  const [isLandscape, setIsLandscape] = useState(window.matchMedia("(orientation: landscape)").matches);

  // State for the typing animation text
  const [displayText, setDisplayText] = useState('');
  const fullText = "BUILDING CHURCHES IN OUR YOUTH | BUILDING CHURCHES IN OUR YOUTH | ";

  useEffect(() => {
    // Create a media query list for landscape orientation
    const mediaQuery = window.matchMedia("(orientation: landscape)");

    // Function to handle changes in orientation
    const handleOrientationChange = (e) => {
      setIsLandscape(e.matches);
    };

    // Add a listener for changes to the media query
    mediaQuery.addEventListener('change', handleOrientationChange);

    // Clean up the event listener when the component unmounts
    return () => {
      mediaQuery.removeEventListener('change', handleOrientationChange);
    };
  }, []);

  useEffect(() => {
    let i = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typingInterval = setInterval(() => {
      if (!isDeleting) {
        if (i < fullText.length) {
          setDisplayText(fullText.substring(0, i + 1));
          i++;
        } else {
          isDeleting = true;
          typingSpeed = 50; // Faster deleting speed
        }
      } else {
        if (i > 0) {
          setDisplayText(fullText.substring(0, i - 1));
          i--;
        } else {
          isDeleting = false;
          typingSpeed = 15;
        }
      }
    }, typingSpeed);

    // Clean up the interval when the component unmounts
    return () => clearInterval(typingInterval);
  }, []);

  // Determine the image source based on the orientation state
  const imageUrl = isLandscape
    ? '/src/assets/horizontal.png'
    : '/src/assets/vertical.png';

  return (
    <div>
      <div className="w-screen h-full relative overflow-hidden flex flex-col">
        <img
          src={imageUrl}
          alt="Gambar berdasarkan orientasi layar"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute  w-full p-4 text-white text-3xl md:text-5xl font-extrabold whitespace-nowrap overflow-hidden text-center">
        <div>
          {displayText}
        </div>
      </div>
    </div>
  );
}

export default App;
