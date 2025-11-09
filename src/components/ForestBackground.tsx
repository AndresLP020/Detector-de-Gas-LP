'use client'

interface ForestBackgroundProps {
  isTransitioning?: boolean
}

export default function ForestBackground({ isTransitioning = false }: ForestBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Fondo negro original */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, 
              #1a2332 0%, 
              #0f1419 40%,
              #000000 100%
            )
          `
        }}
      />
      
      {/* Montañas de fondo */}
      <div className="absolute bottom-0 w-full">
        <svg viewBox="0 0 1200 400" className="w-full h-80">
          <path 
            d="M0,400 L0,250 L200,150 L400,200 L600,120 L800,180 L1000,100 L1200,160 L1200,400 Z" 
            fill="rgba(15, 23, 42, 0.8)"
          />
          <path 
            d="M0,400 L0,300 L150,220 L350,270 L550,200 L750,240 L950,180 L1200,220 L1200,400 Z" 
            fill="rgba(30, 41, 59, 0.6)"
          />
        </svg>
      </div>
      
      {/* Árboles del bosque - Estilo silueta realista */}
      <div className="absolute bottom-0 w-full h-full">
        {/* Árboles de fondo lejanos */}
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={`far-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${i * 8.5}%`,
              height: '30vh',
              zIndex: 1
            }}
          >
            <svg 
              width="120" 
              height="100%" 
              viewBox="0 0 120 300" 
              preserveAspectRatio="xMidYEnd meet"
              className="h-full"
            >
              {/* Tronco del pino */}
              <rect x="55" y="220" width="10" height="80" fill="#000000" />
              {/* Capas del pino de arriba hacia abajo */}
              <path d="M60 80 L40 140 L80 140 Z" fill="#000000" />
              <path d="M60 110 L35 160 L85 160 Z" fill="#000000" />
              <path d="M60 140 L30 180 L90 180 Z" fill="#000000" />
              <path d="M60 170 L25 200 L95 200 Z" fill="#000000" />
              <path d="M60 200 L20 230 L100 230 Z" fill="#000000" />
            </svg>
          </div>
        ))}
        
        {/* Árboles del medio */}
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={`mid-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${i * 12}%`,
              height: '50vh',
              zIndex: 2
            }}
          >
            <svg 
              width="180" 
              height="100%" 
              viewBox="0 0 180 400" 
              preserveAspectRatio="xMidYEnd meet"
              className="h-full"
            >
              {/* Tronco del pino */}
              <rect x="85" y="320" width="15" height="80" fill="#000000" />
              {/* Capas del pino más detalladas */}
              <path d="M90 60 L60 120 L120 120 Z" fill="#000000" />
              <path d="M90 100 L55 150 L125 150 Z" fill="#000000" />
              <path d="M90 130 L50 180 L130 180 Z" fill="#000000" />
              <path d="M90 160 L45 210 L135 210 Z" fill="#000000" />
              <path d="M90 190 L40 240 L140 240 Z" fill="#000000" />
              <path d="M90 220 L35 270 L145 270 Z" fill="#000000" />
              <path d="M90 250 L30 300 L150 300 Z" fill="#000000" />
            </svg>
          </div>
        ))}
        
        {/* Árboles del frente - Muy grandes */}
        {Array.from({ length: 5 }, (_, i) => (
          <div
            key={`front-${i}`}
            className="absolute bottom-0"
            style={{
              left: `${i * 20}%`,
              height: '85vh',
              zIndex: 3
            }}
          >
            <svg 
              width="250" 
              height="100%" 
              viewBox="0 0 250 600" 
              preserveAspectRatio="xMidYEnd meet"
              className="h-full"
            >
              {/* Tronco grande del pino */}
              <rect x="120" y="500" width="20" height="100" fill="#000000" />
              {/* Capas del pino gigante */}
              <path d="M130 40 L80 110 L180 110 Z" fill="#000000" />
              <path d="M130 90 L75 150 L185 150 Z" fill="#000000" />
              <path d="M130 130 L70 190 L190 190 Z" fill="#000000" />
              <path d="M130 170 L65 230 L195 230 Z" fill="#000000" />
              <path d="M130 210 L60 270 L200 270 Z" fill="#000000" />
              <path d="M130 250 L55 310 L205 310 Z" fill="#000000" />
              <path d="M130 290 L50 350 L210 350 Z" fill="#000000" />
              <path d="M130 330 L45 390 L215 390 Z" fill="#000000" />
              <path d="M130 370 L40 430 L220 430 Z" fill="#000000" />
              <path d="M130 410 L35 470 L225 470 Z" fill="#000000" />
              <path d="M130 450 L30 510 L230 510 Z" fill="#000000" />
            </svg>
          </div>
        ))}
        
        {/* Árboles laterales que se salen del frame */}
        <div
          className="absolute bottom-0 -left-20"
          style={{
            height: '95vh',
            zIndex: 4
          }}
        >
          <svg 
            width="300" 
            height="100%" 
            viewBox="0 0 300 700" 
            preserveAspectRatio="xMidYEnd meet"
            className="h-full"
          >
            <rect x="140" y="600" width="25" height="100" fill="#000000" />
            <path d="M150 30 L90 120 L210 120 Z" fill="#000000" />
            <path d="M150 100 L85 180 L215 180 Z" fill="#000000" />
            <path d="M150 160 L80 240 L220 240 Z" fill="#000000" />
            <path d="M150 220 L75 300 L225 300 Z" fill="#000000" />
            <path d="M150 280 L70 360 L230 360 Z" fill="#000000" />
            <path d="M150 340 L65 420 L235 420 Z" fill="#000000" />
            <path d="M150 400 L60 480 L240 480 Z" fill="#000000" />
            <path d="M150 460 L55 540 L245 540 Z" fill="#000000" />
            <path d="M150 520 L50 600 L250 600 Z" fill="#000000" />
          </svg>
        </div>
        
        <div
          className="absolute bottom-0 -right-20"
          style={{
            height: '95vh',
            zIndex: 4
          }}
        >
          <svg 
            width="300" 
            height="100%" 
            viewBox="0 0 300 700" 
            preserveAspectRatio="xMidYEnd meet"
            className="h-full"
          >
            <rect x="140" y="600" width="25" height="100" fill="#000000" />
            <path d="M150 30 L90 120 L210 120 Z" fill="#000000" />
            <path d="M150 100 L85 180 L215 180 Z" fill="#000000" />
            <path d="M150 160 L80 240 L220 240 Z" fill="#000000" />
            <path d="M150 220 L75 300 L225 300 Z" fill="#000000" />
            <path d="M150 280 L70 360 L230 360 Z" fill="#000000" />
            <path d="M150 340 L65 420 L235 420 Z" fill="#000000" />
            <path d="M150 400 L60 480 L240 480 Z" fill="#000000" />
            <path d="M150 460 L55 540 L245 540 Z" fill="#000000" />
            <path d="M150 520 L50 600 L250 600 Z" fill="#000000" />
          </svg>
        </div>
      </div>
      
      {/* Poste de luz - Más cerca del login y súper alto */}
      <div className="absolute bottom-0" style={{ left: '30%', zIndex: 5 }}>
        {/* Base del poste súper alta - casi toda la pantalla */}
        <div className="w-10 h-screen bg-gradient-to-t from-gray-800 via-gray-700 to-gray-600 relative shadow-2xl" style={{ height: '90vh' }}>
          {/* Lámpara gigante en la parte superior */}
          <div className="absolute -top-32 -left-16 w-40 h-40">
            {/* Soporte de la lámpara súper grueso */}
            <div className="w-8 h-16 bg-gray-700 mx-auto mb-4 shadow-lg"></div>
            {/* Carcasa de la lámpara gigante */}
            <div className="w-40 h-24 bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 rounded-t-3xl relative shadow-xl">
              {/* Cristal de la lámpara */}
              <div className={`absolute top-4 left-4 w-32 h-16 bg-gradient-to-b from-yellow-100 to-yellow-200 rounded-xl opacity-90 ${isTransitioning ? 'animate-pulse' : ''}`}></div>
              {/* Luz brillante súper intensa */}
              <div className={`absolute top-20 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-yellow-300 rounded-full opacity-95 shadow-2xl ${isTransitioning ? 'lamp-burnout' : ''}`}></div>
              {/* Reflejo en el cristal */}
              <div className={`absolute top-6 left-6 w-16 h-10 bg-white rounded-lg opacity-40 ${isTransitioning ? 'animate-pulse' : ''}`}></div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .lamp-burnout {
          animation: lampBurnoutSequence 4s ease-in-out forwards;
        }
        
        @keyframes lampBurnoutSequence {
          0% {
            opacity: 0.95;
            background: #fde047;
            box-shadow: 0 0 20px rgba(255, 235, 59, 0.8);
          }
          15% {
            opacity: 1;
            background: #f59e0b;
            box-shadow: 0 0 30px rgba(255, 150, 0, 1);
          }
          20% {
            opacity: 1;
            background: #dc2626;
            box-shadow: 0 0 40px rgba(255, 50, 0, 1.2);
          }
          25% {
            opacity: 0.1;
            background: #450a0a;
            box-shadow: 0 0 2px rgba(255, 0, 0, 0.3);
          }
          30% {
            opacity: 0;
            background: #000000;
            box-shadow: none;
          }
          60% {
            opacity: 0.8;
            background: #fde047;
            box-shadow: 0 0 15px rgba(255, 235, 59, 0.6);
          }
          65% {
            opacity: 0;
            background: #000000;
            box-shadow: none;
          }
          70% {
            opacity: 0.9;
            background: #fde047;
            box-shadow: 0 0 20px rgba(255, 235, 59, 0.8);
          }
          75% {
            opacity: 0.2;
            background: #451a03;
            box-shadow: 0 0 3px rgba(255, 235, 59, 0.2);
          }
          80% {
            opacity: 0.9;
            background: #fde047;
            box-shadow: 0 0 18px rgba(255, 235, 59, 0.7);
          }
          85% {
            opacity: 0.1;
            background: #451a03;
            box-shadow: 0 0 1px rgba(255, 235, 59, 0.1);
          }
          90% {
            opacity: 0.85;
            background: #fde047;
            box-shadow: 0 0 16px rgba(255, 235, 59, 0.6);
          }
          100% {
            opacity: 0.85;
            background: #fde047;
            box-shadow: 0 0 16px rgba(255, 235, 59, 0.6);
          }
        }
      `}</style>
    </div>
  )
}