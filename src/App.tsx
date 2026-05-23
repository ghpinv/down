import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Clock
} from 'lucide-react';
import ParticleCanvas from './components/ParticleCanvas';
import { playTechClick, playAlertWarning } from './components/AudioEngine';

export default function App() {
  const [showHistoryAlert, setShowHistoryAlert] = useState(false);
  const [alertType, setAlertType] = useState<'success' | 'warning' | null>(null);
  const [alertMessage, setAlertMessage] = useState('');
  const [currentTime, setCurrentTime] = useState('2026-05-23 07:42:53'); // Pre-set to current metadata timestamp

  // Sync real-time clock starting with the user metadata absolute timestamp for visual authenticity
  useEffect(() => {
    const epoch = new Date('2026-05-23T07:42:53Z');
    let secsPassed = 0;
    
    const interval = setInterval(() => {
      secsPassed++;
      const current = new Date(epoch.getTime() + secsPassed * 1000);
      setCurrentTime(
        current.toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle the interactive "Back" trigger
  const handleBackNavigation = () => {
    playTechClick(1.0);
    
    // Simulate back action with a beautiful notification since default browser history may be empty in an iframe sandbox
    const hasHistory = window.history && window.history.length > 1;
    
    if (hasHistory) {
      try {
        window.history.back();
      } catch (err) {
        triggerHistoryNotification();
      }
    } else {
      triggerHistoryNotification();
    }
  };

  const triggerHistoryNotification = () => {
    playAlertWarning();
    setAlertType('warning');
    setAlertMessage('No active browser path found. This domain is currently parked as a secure entry point.');
    setShowHistoryAlert(true);
    
    setTimeout(() => {
      setShowHistoryAlert(false);
    }, 4500);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between select-none scanline text-gray-100 overflow-y-auto font-sans">
      
      {/* Absolute Background Particle Field for tactile depth */}
      <ParticleCanvas />

      {/* Visual Background Effects & Massive Ambient Glow */}
      <div className="absolute inset-0 grid-dots opacity-10 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[800px] bg-red-600 rounded-full blur-[160px] opacity-20 pointer-events-none z-0" />
      
      {/* Floating System Notification Banner */}
      <AnimatePresence>
        {showHistoryAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 pointer-events-auto`}
          >
            <div className={`p-4 rounded-full border border-red-500/50 bg-red-950/95 backdrop-blur-lg flex items-center justify-between gap-3 shadow-sleek-glow text-red-200`}>
              <div className="flex items-center gap-3 min-w-0">
                <ShieldAlert className="w-4 h-4 flex-shrink-0 text-red-400 animate-pulse" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white truncate">
                  {alertMessage}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Header Segment */}
      <header className="relative w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10 border-b border-white/5 bg-black/10 backdrop-blur-xs">
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-red-950/30 border border-red-500/30">
            <span className="text-red-500 font-mono font-bold text-sm tracking-tighter">P</span>
            <div className="absolute inset-0 rounded-lg bg-red-500/5" />
          </div>
          <span className="font-mono text-xs tracking-wider text-red-300">
            pinv.dev // <span className="text-red-400/90">OFFLINE_GATEWAY</span>
          </span>
        </div>
        
        {/* Top Right Server Status Indicator */}
        <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/25 py-1 px-3 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-400">
            offline status
          </span>
        </div>
      </header>

      {/* Primary Layout Wrapper */}
      <main className="relative w-full max-w-4xl mx-auto px-4 py-8 sm:py-16 z-10 flex flex-col items-center justify-center gap-8 flex-1">
        
        {/* Main Status Panel Card (Sleek Glassmorphic Crimson container) */}
        <div className="w-full bg-[#1b0606]/60 border border-red-500/20 rounded-3xl p-6 sm:p-12 shadow-sleek-glow backdrop-blur-lg relative overflow-hidden">
          
          {/* Diagnostic status line decoration */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
          
          {/* Alert Icon matching the Sleek design exactly */}
          <div className="mb-12 flex items-center justify-center">
            <div className="w-24 h-24 rounded-2xl bg-red-600/20 border border-red-500/50 flex items-center justify-center shadow-sleek-glow">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </div>
          </div>

          {/* Heading Requirement: "This subdomain is reserved." with slick fade-in animation */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="text-center text-4xl sm:text-7xl font-extrabold uppercase tracking-tighter text-white leading-none mb-8 drop-shadow-lg"
          >
            This subdomain <br />
            <span className="text-red-500">is reserved.</span>
          </motion.h1>

          {/* Body Requirement: "The server operating this API for pinv.dev has been shut down..." */}
          <p className="text-center text-lg sm:text-2xl text-red-100/70 font-light leading-relaxed max-w-3xl mb-12 mx-auto">
            The server operating this API for <code className="bg-red-900/50 px-2 rounded font-mono text-red-300 text-sm sm:text-xl">pinv.dev</code> has been shut down, operations for these domains may return to regular.
          </p>

          {/* Primary Call-to-actions containing pulsing 'Back' button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2">
            
            {/* BACK BUTTON REQUIREMENT with a gentle breathing/pulse effect */}
            <motion.button
              id="btn-back-action"
              onClick={handleBackNavigation}
              animate={{ 
                scale: [1, 1.03, 1],
                boxShadow: [
                  '0 0 10px rgba(239, 68, 68, 0.1)',
                  '0 0 25px rgba(255, 255, 255, 0.25)',
                  '0 0 10px rgba(239, 68, 68, 0.1)'
                ]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2.2, 
                ease: 'easeInOut' 
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="px-12 py-4 bg-white text-red-950 font-extrabold rounded-full hover:bg-red-50 transition-colors shadow-2xl flex items-center justify-center gap-3 w-full sm:w-auto cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back
            </motion.button>

          </div>

          {/* Decorative Technical Status Info required by Design Template */}
          <div className="mt-16 pt-8 border-t border-red-500/20 w-full flex flex-col sm:flex-row justify-between items-center gap-4 opacity-40 text-center sm:text-left">
            <span className="font-mono text-xs tracking-widest uppercase text-red-300">ERROR_CODE: 0x404_API_SHUTDOWN</span>
            <span className="font-mono text-xs tracking-widest uppercase text-red-300">SYSTEM: INFRA_V2</span>
          </div>

        </div>

      </main>

      {/* Decorative branding watermark in the corner matching design layout */}
      <div className="absolute bottom-6 left-6 opacity-20 pointer-events-none hidden lg:block select-none z-10">
        <span className="text-xs tracking-widest uppercase font-bold text-red-300">PI-NV API GATEWAY</span>
      </div>

      {/* Layout Footer */}
      <footer className="relative w-full max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 z-10 border-t border-white/5 bg-black/10 backdrop-blur-xs font-mono text-[11px] text-gray-500">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-red-500" />
          <span>Epoch Event registered at: <span className="text-gray-300">{currentTime}</span></span>
        </div>
      </footer>

    </div>
  );
}
