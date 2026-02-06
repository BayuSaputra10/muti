export function Balloons() {
  const balloons = [
    { color: '#FF69B4', size: 60, left: '5%', delay: '0s', duration: '6s' },
    { color: '#FFB6C1', size: 50, left: '15%', delay: '1s', duration: '7s' },
    { color: '#FF1493', size: 55, left: '85%', delay: '0.5s', duration: '6.5s' },
    { color: '#FFC0CB', size: 45, left: '92%', delay: '1.5s', duration: '7.5s' },
    { color: '#FF69B4', size: 50, left: '10%', delay: '2s', duration: '6s' },
    { color: '#FFB6C1', size: 55, left: '90%', delay: '2.5s', duration: '7s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {balloons.map((balloon, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            left: balloon.left,
            bottom: '-100px',
            animation: `floatSlow ${balloon.delay} ${balloon.duration} infinite ease-in-out`,
          }}
        >
          {/* Balloon */}
          <div className="relative">
            <div
              className="rounded-full shadow-lg"
              style={{
                width: `${balloon.size}px`,
                height: `${balloon.size * 1.2}px`,
                background: `linear-gradient(135deg, ${balloon.color} 0%, ${balloon.color}dd 100%)`,
                position: 'relative',
              }}
            >
              {/* Highlight */}
              <div
                className="absolute top-2 left-2 w-4 h-6 bg-white rounded-full opacity-40"
                style={{ filter: 'blur(3px)' }}
              />
            </div>
            
            {/* Balloon tie */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-gray-400"
              style={{ height: '15px', bottom: '-15px' }}
            />
            
            {/* String */}
            <svg
              className="absolute left-1/2 -translate-x-1/2"
              style={{ top: `${balloon.size * 1.2 + 15}px` }}
              width="2"
              height="100"
            >
              <path
                d="M 1 0 Q 5 25, 1 50 Q -3 75, 1 100"
                stroke="#999"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
