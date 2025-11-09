'use client'

import { useState } from 'react'
import SnowEffect from './SnowEffect'
import ForestBackground from './ForestBackground'

export default function LoginPage() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionStep, setTransitionStep] = useState(0)

  const handleRegisterClick = () => {
    setIsTransitioning(true)
    setTransitionStep(0)
    
    // Cambiar elementos progresivamente con cada parpadeo
    const timeouts = [
      setTimeout(() => setTransitionStep(1), 1500), // Primer parpadeo - cambiar título
      setTimeout(() => setTransitionStep(2), 2600), // Segundo parpadeo - cambiar campos principales
      setTimeout(() => setTransitionStep(3), 3200), // Tercer parpadeo - cambiar botones y texto
      setTimeout(() => setTransitionStep(4), 3800), // Cuarto parpadeo - cambiar botón final
      setTimeout(() => {
        setIsRegistering(true)
        setIsTransitioning(false)
        setTransitionStep(0)
      }, 4000)
    ]
  }

  const handleBackToLogin = () => {
    setIsTransitioning(true)
    setTransitionStep(0)
    
    // Cambiar elementos progresivamente con cada parpadeo (orden inverso)
    const timeouts = [
      setTimeout(() => setTransitionStep(1), 1500), // Primer parpadeo - cambiar título
      setTimeout(() => setTransitionStep(2), 2600), // Segundo parpadeo - cambiar campos principales
      setTimeout(() => setTransitionStep(3), 3200), // Tercer parpadeo - cambiar botones y texto
      setTimeout(() => setTransitionStep(4), 3800), // Cuarto parpadeo - cambiar botón final
      setTimeout(() => {
        setIsRegistering(false)
        setIsTransitioning(false)
        setTransitionStep(0)
      }, 4000)
    ]
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Fondo de bosque con poste de luz */}
      <ForestBackground isTransitioning={isTransitioning} />
      
      {/* Efecto de copos de nieve */}
      <SnowEffect />
      
      {/* Transición elegante con copos de nieve durante el cambio */}
      {isTransitioning && (
        <div className="absolute inset-0 z-30 pointer-events-none">
          {/* Cortina suave que se desliza - en el fondo */}
          <div className="elegant-transition" style={{ zIndex: 1 }}></div>
          
          {/* EFECTO DE FOCO FUNDIÉNDOSE Y PANTALLA NEGRA */}
          <div className="lamp-burnout-overlay"></div>
        </div>
      )}
      
      {/* Contenido del login */}
      <div className="relative z-20 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md ml-24">
          {/* Recuadro del login iluminado por la lámpara izquierda */}
          <div 
            className={`backdrop-blur-sm bg-black/25 border border-yellow-200/20 rounded-xl shadow-2xl relative ${!isRegistering ? 'p-8' : 'p-6'}`}
            style={{
              boxShadow: `
                -20px 0 40px rgba(255, 248, 220, 0.15),
                -10px 0 20px rgba(255, 248, 220, 0.1),
                0 0 30px rgba(255, 248, 220, 0.08),
                inset -2px 0 0 rgba(255, 248, 220, 0.2),
                inset 0 1px 0 rgba(255, 255, 255, 0.1)
              `,
              height: '580px',
              overflow: 'hidden'
            }}
          >
            {/* Formulario dinámico */}
            <div className="text-center text-white">
              <h1 className={`font-bold text-yellow-100 ${!isRegistering ? 'text-4xl mb-8' : 'text-3xl mb-4'}`}>
                {(() => {
                  if (!isTransitioning) {
                    return !isRegistering ? 'Iniciar sesión' : 'Crear cuenta'
                  }
                  // Durante la transición, cambiar el título en el primer parpadeo
                  if (transitionStep >= 1) {
                    return !isRegistering ? 'Crear cuenta' : 'Iniciar sesión'
                  }
                  return !isRegistering ? 'Iniciar sesión' : 'Crear cuenta'
                })()}
              </h1>
              
              <form className={`${!isRegistering ? 'space-y-6' : 'space-y-4'}`}>
                {(() => {
                  // Determinar qué formulario mostrar basado en el estado de transición
                  const showRegisterForm = isTransitioning 
                    ? (transitionStep >= 2 ? !isRegistering : isRegistering)
                    : isRegistering
                  
                  if (!showRegisterForm) {
                    return (
                      <>
                        {/* Campo de email */}
                    <div className="text-left">
                      <label htmlFor="email" className="block text-sm font-medium text-yellow-200/90 mb-2">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    {/* Campo de contraseña */}
                    <div className="text-left">
                      <label htmlFor="password" className="block text-sm font-medium text-yellow-200/90 mb-2">
                        Contraseña
                      </label>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        className="w-full px-4 py-3 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    {/* Checkbox recordar sesión */}
                    <div className="flex items-center justify-between text-left">
                      <div className="flex items-center">
                        <input
                          id="remember"
                          name="remember"
                          type="checkbox"
                          className="h-4 w-4 text-yellow-300 bg-black/40 border-yellow-200/30 rounded focus:ring-yellow-300/50 focus:ring-2"
                        />
                        <label htmlFor="remember" className="ml-2 block text-sm text-yellow-200/80">
                          Recordar sesión
                        </label>
                      </div>
                      
                      <div className="text-sm">
                        <a href="#" className="text-yellow-300 hover:text-yellow-200 transition-colors">
                          ¿Olvidaste tu contraseña?
                        </a>
                      </div>
                    </div>

                    {/* Botón de login */}
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold py-3 px-4 rounded-lg hover:from-yellow-300 hover:to-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      Iniciar sesión
                    </button>
                      </>
                    )
                  } else {
                    return (
                      <>
                        {/* Campos de registro con mejor distribución del espacio */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-left">
                            <label htmlFor="firstName" className="block text-sm font-medium text-yellow-200/90 mb-1">
                              Nombre
                            </label>
                            <input
                              type="text"
                              id="firstName"
                              name="firstName"
                              className="w-full px-3 py-2.5 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200 text-sm"
                              placeholder="Nombre"
                              required
                            />
                          </div>

                          <div className="text-left">
                            <label htmlFor="lastName" className="block text-sm font-medium text-yellow-200/90 mb-1">
                              Apellido
                            </label>
                            <input
                              type="text"
                              id="lastName"
                              name="lastName"
                              className="w-full px-3 py-2.5 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200 text-sm"
                              placeholder="Apellido"
                              required
                            />
                          </div>
                        </div>

                        <div className="text-left">
                          <label htmlFor="regEmail" className="block text-sm font-medium text-yellow-200/90 mb-1">
                            Correo electrónico
                          </label>
                          <input
                            type="email"
                            id="regEmail"
                            name="regEmail"
                            className="w-full px-3 py-2.5 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200 text-sm"
                            placeholder="tu@email.com"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-left">
                            <label htmlFor="regPassword" className="block text-sm font-medium text-yellow-200/90 mb-1">
                              Contraseña
                            </label>
                            <input
                              type="password"
                              id="regPassword"
                              name="regPassword"
                              className="w-full px-3 py-2.5 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200 text-sm"
                              placeholder="••••••••"
                              required
                            />
                          </div>

                          <div className="text-left">
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-yellow-200/90 mb-1">
                              Confirmar contraseña
                            </label>
                            <input
                              type="password"
                              id="confirmPassword"
                              name="confirmPassword"
                              className="w-full px-3 py-2.5 bg-black/40 border border-yellow-200/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 focus:border-yellow-300/50 transition-all duration-200 text-sm"
                              placeholder="••••••••"
                              required
                            />
                          </div>
                        </div>

                        <div className="flex items-center">
                          <input
                            id="acceptTerms"
                            name="acceptTerms"
                            type="checkbox"
                            className="h-4 w-4 text-yellow-300 bg-black/40 border-yellow-200/30 rounded focus:ring-yellow-300/50 focus:ring-2"
                            required
                          />
                          <label htmlFor="acceptTerms" className="ml-2 block text-sm text-yellow-200/80">
                            Acepto los <span className="text-yellow-300 underline cursor-pointer">términos y condiciones</span>
                          </label>
                        </div>

                        {/* Botón de registro */}
                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold py-3 px-4 rounded-lg hover:from-yellow-300 hover:to-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 transform hover:scale-105 transition-all duration-200 shadow-lg text-sm"
                        >
                          Crear cuenta
                        </button>
                      </>
                    )
                  }
                })()}

                {/* Separador */}
                <div className={`relative ${!isRegistering ? 'my-6' : 'my-5'}`}>
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-yellow-200/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-black/25 text-yellow-200/60">o continúa con</span>
                  </div>
                </div>

                {/* Botones de redes sociales */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className={`flex items-center justify-center px-4 ${(() => {
                      const useRegisterStyle = isTransitioning 
                        ? (transitionStep >= 3 ? !isRegistering : isRegistering)
                        : isRegistering
                      return !useRegisterStyle ? 'py-2' : 'py-2.5'
                    })()} border border-yellow-200/30 rounded-lg bg-black/20 text-white hover:bg-black/40 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 transition-all duration-200`}
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <span className="text-sm">Google</span>
                  </button>
                  
                  <button
                    type="button"
                    className={`flex items-center justify-center px-4 ${(() => {
                      const useRegisterStyle = isTransitioning 
                        ? (transitionStep >= 3 ? !isRegistering : isRegistering)
                        : isRegistering
                      return !useRegisterStyle ? 'py-2' : 'py-2.5'
                    })()} border border-yellow-200/30 rounded-lg bg-black/20 text-white hover:bg-black/40 focus:outline-none focus:ring-2 focus:ring-yellow-300/50 transition-all duration-200`}
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                    <span className="text-sm">Twitter</span>
                  </button>
                </div>

                {/* Link de registro */}
                <p className={`text-center ${!isRegistering ? 'text-sm mt-6' : 'text-sm mt-5'} text-yellow-200/70`}>
                  {(() => {
                    // Cambiar el texto final en el paso 4 de la transición
                    const showRegisterText = isTransitioning 
                      ? (transitionStep >= 4 ? !isRegistering : isRegistering)
                      : isRegistering
                    
                    if (!showRegisterText) {
                      return (
                        <>
                          ¿No tienes una cuenta?{' '}
                          <button 
                            onClick={handleRegisterClick}
                            className="text-yellow-300 hover:text-yellow-200 font-medium transition-colors underline"
                          >
                            Regístrate aquí
                          </button>
                        </>
                      )
                    } else {
                      return (
                        <>
                          ¿Ya tienes una cuenta?{' '}
                          <button 
                            onClick={handleBackToLogin}
                            className="text-yellow-300 hover:text-yellow-200 font-medium transition-colors underline"
                          >
                            Inicia sesión
                          </button>
                        </>
                      )
                    }
                  })()}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .elegant-transition {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.1) 30%,
            rgba(255, 255, 255, 0.3) 50%,
            rgba(255, 255, 255, 0.1) 70%,
            transparent 100%
          );
          animation: smoothSweep 2.5s ease-in-out;
        }
        
        .lamp-burnout-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: rgba(0, 0, 0, 1);
          z-index: 1000;
          pointer-events: none;
          animation: lampBurnoutSequence 4s ease-in-out forwards;
        }
        

        

        
        @keyframes smoothSweep {
          0% {
            transform: translateX(100%);
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateX(-100%);
            opacity: 0;
          }
        }
        
        @keyframes lampBurnoutSequence {
          0% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          25% {
            opacity: 0.3;
            background: rgba(0, 0, 0, 0.3);
          }
          30% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          59% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          60% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          64% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          65% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          69% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          70% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          74% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          75% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          79% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          80% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          84% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          85% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          89% {
            opacity: 1;
            background: rgba(0, 0, 0, 1);
          }
          90% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
          100% {
            opacity: 0;
            background: rgba(0, 0, 0, 0);
          }
        }
      `}</style>
    </div>
  )
}