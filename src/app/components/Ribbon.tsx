interface RibbonProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
}

export function Ribbon({ position = 'top-right', color = '#FF69B4' }: RibbonProps) {
  const positionClasses = {
    'top-left': 'top-0 left-0 rotate-[-45deg] -translate-x-10 -translate-y-10',
    'top-right': 'top-0 right-0 rotate-45 translate-x-10 -translate-y-10',
    'bottom-left': 'bottom-0 left-0 rotate-45 -translate-x-10 translate-y-10',
    'bottom-right': 'bottom-0 right-0 rotate-[-45deg] translate-x-10 translate-y-10',
  };

  return (
    <div className={`absolute ${positionClasses[position]} pointer-events-none`}>
      <div className="relative w-40 h-12">
        {/* Main ribbon */}
        <div
          className="absolute inset-0 shadow-lg"
          style={{
            background: `linear-gradient(180deg, ${color} 0%, ${color}dd 100%)`,
            clipPath: 'polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%, 5% 50%)',
          }}
        />
        
        {/* Ribbon tails */}
        <div
          className="absolute -left-8 top-0 w-8 h-12 shadow-md"
          style={{
            background: `linear-gradient(90deg, ${color}aa 0%, ${color} 100%)`,
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
          }}
        />
        <div
          className="absolute -right-8 top-0 w-8 h-12 shadow-md"
          style={{
            background: `linear-gradient(270deg, ${color}aa 0%, ${color} 100%)`,
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
          }}
        />
        
        {/* Shine effect */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(180deg, white 0%, transparent 50%)',
            clipPath: 'polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%, 5% 50%)',
          }}
        />
      </div>
    </div>
  );
}
