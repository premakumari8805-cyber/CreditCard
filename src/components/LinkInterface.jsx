import React, { useEffect, useRef, useState } from 'react';
import { CloudRain, Flame, Snowflake, Wind, PhoneOff, Mic, Video, VideoOff } from 'lucide-react';

const ControlButton = ({ icon: Icon, label, isActive, onClick, colorClass }) => (
    <button
        onClick={onClick}
        className={`
      flex flex-col items-center justify-center w-20 h-20 rounded-2xl transition-all duration-300
      ${isActive ? `bg-opacity-20 ${colorClass} shadow-[0_0_20px_currentColor]` : 'bg-white/5 hover:bg-white/10'}
      border border-white/10 backdrop-blur-md
    `}
    >
        <Icon
            className={`w-8 h-8 mb-2 transition-all ${isActive ? 'scale-110' : ''}`}
            color={isActive ? 'currentColor' : '#aaa'}
        />
        <span className="text-xs font-medium text-gray-300">{label}</span>
    </button>
);

const LinkInterface = ({ activeEffects, toggleEffect }) => {
    const videoRef = useRef(null);
    const [cameraActive, setCameraActive] = useState(true);

    useEffect(() => {
        // Attempt to access webcam
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: true, audio: false })
                .then(stream => {
                    if (videoRef.current) videoRef.current.srcObject = stream;
                })
                .catch(err => console.log("Camera access denied or missing", err));
        }
    }, []);

    return (
        <div className="relative z-20 flex flex-col items-center justify-between h-full max-w-md mx-auto py-8 px-4">

            {/* Header */}
            <div className="w-full flex justify-between items-center mb-6">
                <div className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/5">
                    <span className="w-2 h-2 inline-block rounded-full bg-green-500 animate-pulse mr-2"></span>
                    <span className="text-sm font-medium">Connected to Alice</span>
                </div>
            </div>

            {/* Video Feed Area */}
            <div className="relative w-full aspect-[3/4] bg-black/40 rounded-[32px] overflow-hidden border border-white/10 shadow-2xl glass-panel">
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className={`w-full h-full object-cover ${cameraActive ? 'opacity-100' : 'opacity-0'}`}
                />

                {!cameraActive && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/20">
                        <VideoOff size={48} />
                    </div>
                )}

                {/* Local user PIP */}
                <div className="absolute bottom-4 right-4 w-24 h-32 bg-gray-800 rounded-xl border border-white/20 overflow-hidden shadow-lg">
                    {/* Mock local user or duplicate stream */}
                    <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-500" />
                </div>
            </div>

            {/* Controls */}
            <div className="w-full mt-8">
                <h3 className="text-sm uppercase tracking-widest text-white/40 mb-4 text-center">4D Sensation Controls</h3>

                <div className="grid grid-cols-4 gap-4">
                    <ControlButton
                        icon={CloudRain}
                        label="Rain"
                        isActive={activeEffects.includes('rain')}
                        onClick={() => toggleEffect('rain')}
                        colorClass="text-blue-400 bg-blue-500"
                    />
                    <ControlButton
                        icon={Flame}
                        label="Heat"
                        isActive={activeEffects.includes('heat')}
                        onClick={() => toggleEffect('heat')}
                        colorClass="text-orange-500 bg-orange-500"
                    />
                    <ControlButton
                        icon={Snowflake}
                        label="Cold"
                        isActive={activeEffects.includes('cold')}
                        onClick={() => toggleEffect('cold')}
                        colorClass="text-cyan-400 bg-cyan-500"
                    />
                    <ControlButton
                        icon={Wind}
                        label="Scent"
                        isActive={activeEffects.includes('scent')}
                        onClick={() => toggleEffect('scent')}
                        colorClass="text-pink-500 bg-pink-500"
                    />
                </div>

                {/* Call Actions */}
                <div className="flex justify-center gap-6 mt-8">
                    <button className="p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all backdrop-blur-md">
                        <Mic size={24} />
                    </button>
                    <button className="p-4 rounded-full bg-red-500/80 hover:bg-red-600 transition-all shadow-lg shadow-red-500/30">
                        <PhoneOff size={28} />
                    </button>
                    <button
                        className="p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all backdrop-blur-md"
                        onClick={() => setCameraActive(!cameraActive)}
                    >
                        {cameraActive ? <Video size={24} /> : <VideoOff size={24} />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LinkInterface;
