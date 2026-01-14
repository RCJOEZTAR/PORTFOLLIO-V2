import React from 'react';

const WaveBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-900">
      <svg
        className="absolute bottom-0 left-0 w-full h-[50vh] min-h-[400px]"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <style>
          {`
            @keyframes wave {
              0% { transform: translateX(0) translateZ(0) scaleY(1); }
              50% { transform: translateX(-25%) translateZ(0) scaleY(0.8); }
              100% { transform: translateX(-50%) translateZ(0) scaleY(1); }
            }
            .wave-path {
              animation: wave 20s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite alternate;
              transform-origin: bottom center;
            }
          `}
        </style>
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#334155', stopOpacity: 0.4 }} />
            <stop offset="100%" style={{ stopColor: '#1e293b', stopOpacity: 0.4 }} />
          </linearGradient>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: '#475569', stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: '#334155', stopOpacity: 0.3 }} />
          </linearGradient>
          <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
             <stop offset="0%" style={{ stopColor: '#64748b', stopOpacity: 0.2 }} />
            <stop offset="100%" style={{ stopColor: '#475569', stopOpacity: 0.2 }} />
          </linearGradient>
        </defs>
        
        {/* Wave 1 - Back */}
        <path
          className="wave-path"
          fill="url(#grad1)"
          d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          style={{ animationDuration: '30s', animationDelay: '-5s' }}
        />

        {/* Wave 2 - Middle */}
        <path
          className="wave-path"
          fill="url(#grad2)"
          d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          style={{ animationDuration: '20s', animationDelay: '-2s' }}
        />

        {/* Wave 3 - Front */}
        <path
          className="wave-path"
          fill="url(#grad3)"
          d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,106.7C672,117,768,171,864,197.3C960,224,1056,224,1152,213.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          style={{ animationDuration: '15s', animationDelay: '0s' }}
        />
      </svg>
    </div>
  );
};

export default WaveBackground;
