import './App.css';
import { useRef, useEffect, useState } from "react";
import BentoBox from "./components/BentoBox";
import Navbar from "./components/Navbar"; // 1. Import the Navbar

function App() {
  const ref = useRef(null);

  const [dimensions, setDimensions] = useState({
    normal: {
      width: 250,
      height: 200,
    },
    shrinked: {
      width: 410,
      height: 100,
      mobileWidth: 300,
      mobileHeight: 100,
    },
    expanded: {
      width: 410,
      height: 300,
      mobileWidth: 300,
      mobileHeight: 350,
    },
  });

  useEffect(() => {
    const updateDimensions = () => {
      if (ref.current) {
        const containerWidth = ref.current.offsetWidth;

        if (containerWidth < 600) {
          setDimensions({
            normal: { width: containerWidth, height: 200 },
            shrinked: { width: containerWidth, height: 100, mobileWidth: 700, mobileHeight: 100 },
            expanded: { width: containerWidth, height: 300, mobileWidth: 700, mobileHeight: 350 },
          });
        } else {
          setDimensions({
            normal: { width: 250, height: 200 },
            shrinked: { width: 410, height: 100, mobileWidth: 700, mobileHeight: 100 },
            expanded: { width: 410, height: 300, mobileWidth: 700, mobileHeight: 350 },
          });
        }
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  return (
    // 2. Main App Wrapper (Light Gray Background)
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* 3. The Professional Navbar */}
      <Navbar />

      {/* 4. Dashboard Content Area */}
      <main style={{ 
        padding: '40px 20px', // Top/Bottom padding, Side padding
        display: 'flex', 
        justifyContent: 'center',
        width: '100%'
      }}>
        
        {/* This div controls the width of your grid */}
        <div
          ref={ref}
          style={{
            width: "100%",
            maxWidth: "1280px", // Limits width on huge screens (standard dashboard max-width)
            overflowX: "hidden",
          }}
        >
          <BentoBox dimensions={dimensions} />
        </div>
      </main>
    </div>
  );
}

export default App;