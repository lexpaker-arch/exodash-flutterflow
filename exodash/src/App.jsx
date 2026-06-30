import React from 'react';
import { Wifi, Bluetooth, Navigation2, Music, Car, Settings, User, Cloud } from 'lucide-react';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col p-4 box-border">
      {/* Header */}
      <header className="flex justify-between items-center mb-4 px-4">
        <div className="flex items-center gap-6 text-exo-muted">
          <Wifi size={20} className="text-exo-cyan" />
          <Bluetooth size={20} />
          <span>10:45</span>
          <span className="text-exo-cyan flex items-center gap-2">
            <Cloud size={20} /> Conexão em Nuvem
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-widest text-white">EXODASH</h1>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-sm text-exo-muted uppercase block">Motorista: <span className="text-white">Gleice</span></span>
            <span className="text-xs text-exo-cyan uppercase">Modo de Direção Dinâmico</span>
          </div>
          <div className="bg-exo-panel p-2 rounded-full border border-exo-border text-exo-cyan">
            <User size={20} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex gap-4 h-full pb-2">
        {/* Sidebar Left */}
        <nav className="w-16 flex flex-col items-center justify-center gap-10 py-8 glass-panel">
          <Navigation2 size={24} className="text-exo-cyan drop-shadow-[0_0_8px_rgba(0,255,204,0.8)]" />
          <Music size={24} className="text-exo-muted hover:text-white transition-colors cursor-pointer" />
          <Car size={24} className="text-exo-muted hover:text-white transition-colors cursor-pointer" />
          <Settings size={24} className="text-exo-muted hover:text-white transition-colors cursor-pointer" />
        </nav>

        {/* 3 Panels Layout */}
        <main className="flex-1 grid grid-cols-3 gap-4">
          
          {/* Panel 1: Telemetria */}
          <div className="glass-panel p-6 flex flex-col">
            <h2 className="text-xs text-exo-muted uppercase mb-4 border-b border-exo-border pb-2">Painel de Telemetria</h2>
            <h3 className="text-lg text-white mb-6">TELEMETRIA</h3>
            <div className="flex-1 flex flex-col">
              <div className="text-8xl font-bold text-white tracking-tighter mb-8">118 <span className="text-2xl font-normal text-exo-muted">KM/H</span></div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <p className="text-sm text-exo-muted">Marcha</p>
                  <p className="text-2xl text-white font-bold">D</p>
                </div>
                <div>
                  <p className="text-sm text-exo-muted">Hodômetro</p>
                  <p className="text-xl text-white font-bold"><span className="text-exo-muted text-sm font-normal">HOD</span> 206.547 <span className="text-exo-muted text-sm font-normal">KM</span></p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-exo-border pt-4">
                <div>
                  <p className="text-sm text-exo-muted">Autonomia</p>
                  <p className="text-xl text-white font-bold">502 <span className="text-exo-muted text-sm font-normal">KM</span></p>
                </div>
                <div>
                  <p className="text-sm text-exo-muted">Potência</p>
                  <p className="text-xl text-white font-bold">145 <span className="text-exo-muted text-sm font-normal">KW</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 2: IA Central */}
          <div className="glass-panel p-6 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-6 left-6 w-full pr-12">
               <h2 className="text-xs text-exo-muted uppercase mb-4 border-b border-exo-border pb-2 text-left">Painel do Núcleo de IA</h2>
               <h3 className="text-lg text-white text-left">ASSISTENTE DE I.A.</h3>
            </div>
            
            {/* AI Ring Placeholder */}
            <div className="w-72 h-72 rounded-full border border-exo-cyan/20 flex items-center justify-center relative mt-12 shadow-[0_0_60px_rgba(0,255,204,0.15)]">
              <div className="absolute inset-2 border-2 border-dashed border-exo-cyan/40 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-6 border-4 border-exo-cyan/60 rounded-full blur-sm"></div>
              <div className="text-center z-10 bg-exo-panel/50 rounded-full p-8 backdrop-blur-sm">
                <h3 className="text-4xl font-bold text-white mb-2">EXO AI</h3>
                <p className="text-xs text-white uppercase tracking-widest">Núcleo Ativo</p>
                <p className="text-[10px] text-exo-cyan mt-1">Analisando dados<br/>de condução...</p>
              </div>
            </div>

            <button className="mt-auto mb-4 px-12 py-3 rounded-full border border-exo-cyan text-exo-cyan hover:bg-exo-cyan/10 transition-all uppercase tracking-widest text-sm">
              Ativar
            </button>
          </div>

          {/* Panel 3: Midia */}
          <div className="glass-panel p-6 flex flex-col relative">
            <h2 className="text-xs text-exo-muted uppercase mb-4 border-b border-exo-border pb-2">Painel de Mídia</h2>
            <h3 className="text-lg text-white mb-6">MÍDIA</h3>
            
            <div className="flex-1 flex flex-col items-center">
              <p className="text-xs text-exo-muted uppercase mb-4">Reproduzindo Agora</p>
              <div className="w-48 h-48 bg-gradient-to-br from-[#0a192f] to-black rounded-xl border border-exo-cyan/30 mb-6 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,204,0.1)]">
                 {/* Placeholder for album art */}
                 <div className="text-exo-cyan/50 text-xs text-center border border-exo-cyan/20 p-4 rounded-full">Cover Art</div>
              </div>
              
              <h3 className="text-2xl font-bold text-white tracking-wide">CYBER-FLOW</h3>
              <p className="text-sm text-exo-muted mb-8">NEON ARCHITECTS</p>

              {/* Progress Bar */}
              <div className="w-full flex items-center gap-4 mb-6">
                <span className="text-xs text-exo-muted">03:15</span>
                <div className="flex-1 h-1 bg-exo-border rounded-full relative">
                  <div className="absolute left-0 top-0 h-full w-2/3 bg-exo-cyan rounded-full shadow-[0_0_10px_#00ffcc]"></div>
                  <div className="absolute left-2/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span className="text-xs text-exo-muted">04:58</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
