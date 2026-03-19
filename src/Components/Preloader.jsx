import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    // A brief timeout to ensure everything is mounted
    const timer = setTimeout(() => {
      const pieces = containerRef.current.querySelectorAll('.puzzle-piece');
      const piecesArray = Array.from(pieces);
      // Shuffle array to make the assembly order random
      piecesArray.sort(() => Math.random() - 0.5);

      const tl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => {
          // Trigger the website intro immediately
          window.dispatchEvent(new CustomEvent('aisa-intro-trigger'));
          
          // Smooth fade out of the loader overlay
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: onComplete,
            delay: 0.2 // Small hold to let the signal propagate
          });
        }
      });

      // Step 1: Set initial exploded position
      gsap.set(pieces, {
        x: () => (Math.random() - 0.5) * window.innerWidth * 1.5,
        y: () => (Math.random() - 0.5) * window.innerHeight * 1.5,
        z: () => (Math.random() - 0.5) * 800,
        rotationZ: () => (Math.random() - 0.5) * 720,
        rotationX: () => (Math.random() - 0.5) * 360,
        rotationY: () => (Math.random() - 0.5) * 360,
        scale: () => Math.random() * 3 + 1,
        opacity: 0
      });

      gsap.set('.ambient-light', { opacity: 0 });
      gsap.set('.glow-ring', { scale: 0.2, opacity: 0 });

      // Step 2: Fast Assembly
      tl.to(piecesArray, {
        x: 0, y: 0, z: 0,
        rotationZ: 0, rotationX: 0, rotationY: 0,
        scale: 1, opacity: 1,
        duration: 1.2,
        stagger: 0.04,
        ease: 'expo.out'
      })
        // Step 3: Snappy Energy flash
        .to('.text-wrapper', {
          scale: 1.08,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut'
        }, '-=0.2')
        .to('.brain-svg', {
          scale: 1.15,
          filter: 'drop-shadow(0 0 35px rgba(0, 195, 255, 0.9))',
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut'
        }, '<')
        // Quick fade in lights and ring
        .to('.ambient-light', {
          opacity: 0.5,
          duration: 0.6
        }, '-=0.4')
        .to('.glow-ring', {
          scale: 1,
          opacity: 1,
          duration: 0.6
        }, '<');

    }, 100);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#0b0c10',
        zIndex: 999999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(20, 30, 50, 0.8), transparent 50%),
          radial-gradient(circle at 50% 100%, rgba(10, 10, 20, 0.9), transparent 50%)
        `,
        perspective: '1000px',
        overflow: 'hidden'
      }}
    >
      <div 
        className="ambient-light" 
        style={{
          position: 'absolute', width: '50vw', height: '50vw',
          background: 'radial-gradient(circle, rgba(0, 195, 255, 0.15) 0%, transparent 60%)',
          borderRadius: '50%', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none'
        }}
      />
      <div 
        className="ambient-light secondary" 
        style={{
          position: 'absolute',
          background: 'radial-gradient(circle, rgba(144, 0, 255, 0.15) 0%, transparent 60%)',
          width: '40vw', height: '40vw', mixBlendMode: 'screen',
          borderRadius: '50%', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none'
        }}
      />
      <div 
        className="glow-ring" 
        style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: '450px', height: '450px', borderRadius: '50%',
          border: '1px dashed rgba(0, 195, 255, 0.15)', pointerEvents: 'none',
          boxShadow: 'inset 0 0 30px rgba(0, 195, 255, 0.05), 0 0 40px rgba(144, 0, 255, 0.05)',
          zIndex: 1
        }}
      />

      <div className="logo-wrapper" style={{
        position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '20px', transformStyle: 'preserve-3d'
      }}>
        <div className="brain-wrapper" style={{ width: '180px', height: '180px', transformStyle: 'preserve-3d' }}>
          <svg className="brain-svg" viewBox="0 0 24 24" style={{
            width: '100%', height: '100%', stroke: 'url(#brain-grad)',
            filter: 'drop-shadow(0 0 10px rgba(144, 0, 255, 0.5))', overflow: 'visible'
          }}>
            <defs>
              <linearGradient id="brain-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00c3ff" />
                <stop offset="100%" stopColor="#9000ff" />
              </linearGradient>
            </defs>
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M3.477 10.896a4 4 0 0 1 .585-.396" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M19.938 10.5a4 4 0 0 1 .585.396" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M6 18a4 4 0 0 1-1.967-.516" />
            <path className="puzzle-piece brain-path" style={{ strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none', willChange: 'transform, opacity', transformOrigin: 'center center' }} d="M19.967 17.484A4 4 0 0 1 18 18" />
          </svg>
        </div>
        <div className="text-wrapper" style={{ display: 'flex', alignItems: 'flex-start', fontSize: '7rem', fontWeight: 900, letterSpacing: '5px', transformStyle: 'preserve-3d' }}>
          <span className="puzzle-piece letter" style={{ display: 'inline-block', background: 'linear-gradient(135deg, #00c3ff, #9000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))', willChange: 'transform, opacity', transformOrigin: 'center center' }}>A</span>
          <span className="puzzle-piece letter" style={{ display: 'inline-block', background: 'linear-gradient(135deg, #00c3ff, #9000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))', willChange: 'transform, opacity', transformOrigin: 'center center' }}>I</span>
          <span className="puzzle-piece letter" style={{ display: 'inline-block', background: 'linear-gradient(135deg, #00c3ff, #9000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))', willChange: 'transform, opacity', transformOrigin: 'center center' }}>S</span>
          <span className="puzzle-piece letter" style={{ display: 'inline-block', background: 'linear-gradient(135deg, #00c3ff, #9000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5))', willChange: 'transform, opacity', transformOrigin: 'center center' }}>A</span>
          <span className="puzzle-piece tm" style={{ display: 'inline-block', fontSize: '2.5rem', fontWeight: 700, marginTop: '1rem', marginLeft: '0.5rem', background: 'linear-gradient(135deg, #00c3ff, #9000ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', willChange: 'transform, opacity', transformOrigin: 'center center' }}>™</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
