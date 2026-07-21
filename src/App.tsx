import { useState } from 'react';
import { 
  Sliders, 
  RotateCcw, 
  Sun, 
  Moon, 
  Palette,
  MousePointer,
  Settings,
  X,
  RefreshCw,
  Eye
} from 'lucide-react';
import WavyCubesBackground, { WaveParams } from './components/WavyCubesBackground';

/**
 * PRESETS CATALOG FOR WAVY CUBES BACKGROUND
 * Pre-configured visual themes optimized for different aesthetic atmospheres (Light, Dark, Solar, Cyberpunk, etc.)
 */
const PRESETS: Record<string, { name: string; desc: string; icon: string; params: WaveParams }> = {
  energia_light: {
    name: 'EnergIA Light (Fundo Claro)',
    desc: 'Otimizado para fundos claros/brancos. Cubos de porcelana translúcida com brilho verde-esmeralda e ciano.',
    icon: '✨',
    params: {
      gridSize: 36,
      speed: 1.2,
      frequency: 0.15,
      amplitude: 2.0,
      spacing: 1.1,
      themeName: 'energia_light',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.1,
      roughness: 0.25,
      colorShift: false,
      sparks: true
    }
  },
  energia_smart: {
    name: 'EnergIA Smart (Fundo Escuro)',
    desc: 'Esmeralda para Ciano vibrante com reflexos metálicos. Ideal para atmosferas cyberpunk e dark mode.',
    icon: '🔋',
    params: {
      gridSize: 36,
      speed: 1.3,
      frequency: 0.15,
      amplitude: 2.0,
      spacing: 1.1,
      themeName: 'energia',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.75,
      roughness: 0.15,
      colorShift: false,
      sparks: true
    }
  },
  solar_gold: {
    name: 'Geração Solar Fotovoltaica',
    desc: 'Gradiente Âmbar Solar para Esmeralda com reflexos intensos de iluminação.',
    icon: '☀️',
    params: {
      gridSize: 38,
      speed: 1.6,
      frequency: 0.18,
      amplitude: 2.5,
      spacing: 1.1,
      themeName: 'solar',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.8,
      roughness: 0.1,
      colorShift: true,
      sparks: true
    }
  },
  smart_grid_5g: {
    name: 'Rede Elétrica Inteligente 5G',
    desc: 'Ciano Elétrico e Azul Cobalto de alta frequência representando transmissão IoT de dados.',
    icon: '⚡',
    params: {
      gridSize: 40,
      speed: 2.4,
      frequency: 0.20,
      amplitude: 2.2,
      spacing: 1.05,
      themeName: 'smart_grid',
      interaction: 'repel',
      cameraType: 'perspective',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.85,
      roughness: 0.1,
      colorShift: false,
      sparks: true
    }
  },
  eco_efficiency: {
    name: 'Eficiência Eco (Cilindros)',
    desc: 'Verde Floresta e Menta com ondas suaves em formato de cilindros elegantes.',
    icon: '🌱',
    params: {
      gridSize: 32,
      speed: 0.9,
      frequency: 0.12,
      amplitude: 1.4,
      spacing: 1.2,
      themeName: 'eco_efficiency',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'cylinder',
      metalness: 0.3,
      roughness: 0.4,
      colorShift: false,
      sparks: true
    }
  },
  v2g_battery: {
    name: 'Bateria BESS & Veículo V2G',
    desc: 'Roxo Elétrico e Âmbar de alta densidade com pulso acelerado.',
    icon: '🏎️',
    params: {
      gridSize: 36,
      speed: 2.0,
      frequency: 0.16,
      amplitude: 3.0,
      spacing: 1.1,
      themeName: 'v2g_battery',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.85,
      roughness: 0.1,
      colorShift: true,
      sparks: true
    }
  },
  clean_hydro: {
    name: 'Bacia Hidrelétrica',
    desc: 'Azul Safira e Ciano Gelado simulando fluxo contínuo de água.',
    icon: '💧',
    params: {
      gridSize: 34,
      speed: 1.1,
      frequency: 0.14,
      amplitude: 1.8,
      spacing: 1.15,
      themeName: 'clean_hydro',
      interaction: 'orbit',
      cameraType: 'perspective',
      wireframe: false,
      cubeShape: 'cylinder',
      metalness: 0.5,
      roughness: 0.2,
      colorShift: false,
      sparks: true
    }
  }
};

/**
 * Main Application Component
 * Demonstrates the 3D Wavy Cubes background restricted strictly inside a Hero Section
 */
export default function App() {
  // 3D Wave parameters state
  const [params, setParams] = useState<WaveParams>(PRESETS.energia_light.params);
  const [activePreset, setActivePreset] = useState<string>('energia_light');
  
  // Navigation & Control Panel state
  const [activeTab, setActiveTab] = useState<'tweak' | 'presets'>('tweak');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

  // Helper to update individual 3D parameters
  const updateParam = <K extends keyof WaveParams>(key: K, value: WaveParams[K]) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  // Helper to apply preset configurations
  const applyPreset = (presetKey: string) => {
    if (PRESETS[presetKey]) {
      setParams(PRESETS[presetKey].params);
      setActivePreset(presetKey);
      if (presetKey === 'energia_light') {
        setTheme('light');
      } else {
        setTheme('dark');
      }
    }
  };

  // Reset to default light mode preset
  const handleReset = () => {
    applyPreset('energia_light');
  };

  // Toggle between Light and Dark mode
  const toggleTheme = () => {
    if (theme === 'dark') {
      applyPreset('energia_light');
    } else {
      applyPreset('energia_smart');
    }
  };

  return (
    <div className={`w-full min-h-screen font-sans select-none transition-colors duration-500 overflow-x-hidden ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* SECTION 1: HERO SECTION WITH 3D CANVAS CONTAINED INSIDE */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col justify-between">
        
        {/* 3D WebGL Canvas Layer - Strictly contained inside Hero */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <WavyCubesBackground params={params} />
        </div>

        {/* Floating Top Controls (Light/Dark Toggle & Settings Panel Toggle) */}
        <header className="relative z-20 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-end pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-2">
            {/* Light / Dark Mode Button */}
            <button 
              onClick={toggleTheme} 
              className={`p-2.5 rounded-2xl border backdrop-blur-md transition-all flex items-center justify-center gap-2 text-xs font-bold shadow-sm ${
                theme === 'dark' 
                  ? 'bg-slate-900/80 border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'bg-white/90 border-slate-200 text-slate-700 hover:bg-white shadow'
              }`}
              title={theme === 'dark' ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
            </button>

            {/* Toggle Configuration Panel Button */}
            <button
              onClick={() => setIsPanelOpen(prev => !prev)}
              className={`px-4 py-2.5 rounded-2xl border backdrop-blur-md transition-all flex items-center gap-2 text-xs font-bold shadow-md cursor-pointer ${
                isPanelOpen
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold'
                  : theme === 'dark'
                    ? 'bg-slate-900/90 border-slate-800 text-slate-200 hover:bg-slate-800'
                    : 'bg-white/90 border-slate-200 text-slate-800 hover:bg-white'
              }`}
            >
              {isPanelOpen ? <X size={16} /> : <Settings size={16} />}
              <span>{isPanelOpen ? 'Ocultar Ajustes' : 'Ajustar 3D'}</span>
            </button>
          </div>
        </header>

        {/* Hero Bottom Scroll Cue */}
        <div className="relative z-10 w-full flex justify-center pb-8 pointer-events-none">
          <a
            href="#conteudo-pagina"
            className="pointer-events-auto inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold shadow-lg backdrop-blur-md hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-slate-950 transition-all duration-300 group"
          >
            <span>Rolar para baixo</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-y-1 font-bold text-sm text-emerald-600 dark:text-emerald-400 group-hover:text-slate-950">↓</span>
          </a>
        </div>

      </section>

      {/* Floating Collapsible Settings Panel */}
      {isPanelOpen && (
        <aside className={`fixed top-20 right-4 z-40 w-80 sm:w-96 max-h-[80vh] rounded-3xl border shadow-2xl backdrop-blur-2xl flex flex-col transition-all duration-300 overflow-hidden ${
          theme === 'dark' 
            ? 'bg-slate-950/90 border-slate-800/80 text-slate-200' 
            : 'bg-white/95 border-slate-200/80 text-slate-800'
        }`}>
          
          {/* Panel Header */}
          <div className={`p-4 border-b flex items-center justify-between ${
            theme === 'dark' ? 'border-slate-800/60 bg-slate-900/40' : 'border-slate-200/60 bg-slate-100/50'
          }`}>
            <div className="flex items-center gap-2">
              <Sliders size={16} className="text-emerald-500" />
              <h2 className="text-sm font-bold tracking-tight">Painel de Configuração</h2>
            </div>
            <button 
              onClick={() => setIsPanelOpen(false)}
              className={`p-1 rounded-lg transition-colors ${
                theme === 'dark' ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-200 text-slate-600'
              }`}
            >
              <X size={16} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className={`p-2 flex gap-1 border-b ${
            theme === 'dark' ? 'border-slate-800/60 bg-slate-900/20' : 'border-slate-200/60 bg-slate-50'
          }`}>
            <button
              onClick={() => setActiveTab('tweak')}
              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'tweak'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sliders size={13} />
              Parâmetros
            </button>
            <button
              onClick={() => setActiveTab('presets')}
              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'presets'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Palette size={13} />
              Presets
            </button>
          </div>

          {/* Tab Contents */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
            
            {/* 1. TWEAK PARAMETERS */}
            {activeTab === 'tweak' && (
              <div className="space-y-5">
                
                {/* Element Shape */}
                <div>
                  <label className={`block text-xs font-bold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    Formato dos Elementos
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['box', 'cylinder', 'sphere'] as const).map((shape) => (
                      <button
                        key={shape}
                        onClick={() => updateParam('cubeShape', shape)}
                        className={`py-1.5 px-2 text-xs font-medium rounded-xl border transition-all capitalize ${
                          params.cubeShape === shape
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                            : theme === 'dark'
                              ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {shape === 'box' ? 'Cubos' : shape === 'cylinder' ? 'Cilindros' : 'Esferas'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid Size & Spacing */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Densidade da Grade</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.gridSize} × {params.gridSize}</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="45"
                      step="1"
                      value={params.gridSize}
                      onChange={(e) => updateParam('gridSize', parseInt(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Espaçamento</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.spacing.toFixed(2)} px</span>
                    </div>
                    <input
                      type="range"
                      min="0.8"
                      max="1.8"
                      step="0.05"
                      value={params.spacing}
                      onChange={(e) => updateParam('spacing', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>
                </div>

                {/* Wave Dynamics */}
                <div className="space-y-3 pt-2 border-t border-slate-800/40">
                  <h3 className={`font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-800'}`}>
                    <RefreshCw size={13} className="text-emerald-500" />
                    Ondas e Animação
                  </h3>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Velocidade da Onda</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.speed.toFixed(1)} Hz</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="4.0"
                      step="0.1"
                      value={params.speed}
                      onChange={(e) => updateParam('speed', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Frequência Espacial</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.frequency.toFixed(3)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.04"
                      max="0.35"
                      step="0.01"
                      value={params.frequency}
                      onChange={(e) => updateParam('frequency', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Altura (Amplitude)</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.amplitude.toFixed(1)} px</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="5.0"
                      step="0.1"
                      value={params.amplitude}
                      onChange={(e) => updateParam('amplitude', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>
                </div>

                {/* Camera & Material */}
                <div className="space-y-3 pt-2 border-t border-slate-800/40">
                  <h3 className={`font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-800'}`}>
                    <Eye size={13} className="text-emerald-500" />
                    Câmera e Material
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => updateParam('cameraType', 'orthographic')}
                      className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all ${
                        params.cameraType === 'orthographic'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                          : theme === 'dark'
                            ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                            : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      📐 Isométrica
                    </button>
                    <button
                      onClick={() => updateParam('cameraType', 'perspective')}
                      className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all ${
                        params.cameraType === 'perspective'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                          : theme === 'dark'
                            ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                            : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      🎥 Perspectiva 3D
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Metalizado</span>
                        <span className="font-mono">{params.metalness.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.0"
                        max="1.0"
                        step="0.05"
                        value={params.metalness}
                        onChange={(e) => updateParam('metalness', parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 h-1 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Rugosidade</span>
                        <span className="font-mono">{params.roughness.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.0"
                        max="1.0"
                        step="0.05"
                        value={params.roughness}
                        onChange={(e) => updateParam('roughness', parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 h-1 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={params.sparks ?? true}
                        onChange={(e) => updateParam('sparks', e.target.checked)}
                        className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                      />
                      <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>⚡ Poeira 3D</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={params.wireframe}
                        onChange={(e) => updateParam('wireframe', e.target.checked)}
                        className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                      />
                      <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>Wireframe</span>
                    </label>
                  </div>
                </div>

                {/* Mouse Interaction */}
                <div className="space-y-2 pt-2 border-t border-slate-800/40">
                  <h3 className={`font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-800'}`}>
                    <MousePointer size={13} className="text-emerald-500" />
                    Interação do Cursor
                  </h3>

                  <div className="grid grid-cols-2 gap-1.5">
                    {(['ripple', 'repel', 'orbit', 'none'] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => updateParam('interaction', mode)}
                        className={`py-1.5 px-2 text-xs font-medium rounded-xl border transition-all ${
                          params.interaction === mode
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                            : theme === 'dark'
                              ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                              : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {mode === 'ripple' && '🌊 Ondas de Choque'}
                        {mode === 'repel' && '💥 Repulsão'}
                        {mode === 'orbit' && '🔄 Orbitar Câmera'}
                        {mode === 'none' && '🚫 Passivo'}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* 2. PRESETS CATALOG */}
            {activeTab === 'presets' && (
              <div className="space-y-3">
                {Object.entries(PRESETS).map(([key, item]) => (
                  <button
                    key={key}
                    onClick={() => applyPreset(key)}
                    className={`w-full p-3 rounded-2xl text-left border transition-all relative overflow-hidden group ${
                      activePreset === key
                        ? 'bg-emerald-500/10 border-emerald-500 shadow-md ring-1 ring-emerald-500/30'
                        : theme === 'dark'
                          ? 'bg-slate-900/30 border-slate-800/60 hover:bg-slate-900/60 text-slate-300'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
                      <h4 className={`font-bold text-xs ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        {item.name}
                      </h4>
                      {activePreset === key && (
                        <span className="ml-auto text-[9px] font-mono uppercase bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full font-bold">
                          Ativo
                        </span>
                      )}
                    </div>
                    <p className={`text-[11px] leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* Panel Footer */}
          <div className={`p-3 border-t flex items-center justify-between text-xs ${
            theme === 'dark' ? 'border-slate-800/60 bg-slate-900/40' : 'border-slate-200/60 bg-slate-100/50'
          }`}>
            <button
              onClick={handleReset}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl border font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <RotateCcw size={12} />
              Resetar
            </button>
            <span className="text-[10px] font-mono text-emerald-500 font-bold">60 FPS WebGL</span>
          </div>

        </aside>
      )}

      {/* SECTION 2: CONTENT SECTION BELOW HERO */}
      <main id="conteudo-pagina" className="relative z-10 w-full min-h-[80vh] flex items-center justify-center bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 py-32 transition-colors">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            O 3D ficou restrito ao hero e subiu ao rolar a página.
          </h2>
        </div>
      </main>

    </div>
  );
}


