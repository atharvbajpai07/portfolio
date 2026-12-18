import React, { useState, useEffect } from 'react';

const HUD: React.FC = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const timeString = now.toISOString().split('T')[1].slice(0, 8) + ' UTC';
      setTime(timeString);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 font-mono text-[10px] sm:text-[12px] text-primary/40 tracking-[0.1em] uppercase p-6 sm:p-10">
      {/* Top Left */}
      <div className="absolute top-6 left-6 sm:top-10 sm:left-10">
        SYS.ON // V.2.4<br />
        LAT: 12.9716° N<br />
        LNG: 77.5946° E
      </div>

      {/* Top Right */}
      <div className="absolute top-6 right-6 sm:top-10 sm:right-10 text-right">
        STATUS: OPTIMAL<br />
        MEM: 48% ALLOC<br />
        NET: UPLINK EST.
      </div>

      {/* Bottom Left */}
      <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10">
        ARCH // ATHARV.B<br />
        SEC_LVL: OMEGA
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 text-right">
        {time}
      </div>
    </div>
  );
};

export default HUD;
