import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Upload, X, ZoomIn, ZoomOut, Minimize, Camera, RefreshCw, Play, Zap, Clock } from 'lucide-react';
import { BoundingBox, Keypoint } from '../types';

interface ImageWorkspaceProps {
  image: string | null;
  onImageUpload: (base64: string) => void;
  onClear: () => void;
  boxes: BoundingBox[];
  isAnalyzing: boolean;
  onAutoAnalyze?: (base64: string) => void; // Callback for live loop
}

export const ImageWorkspace: React.FC<ImageWorkspaceProps> = ({ 
  image, 
  onImageUpload, 
  onClear, 
  boxes, 
  isAnalyzing,
  onAutoAnalyze 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [scale, setScale] = useState(1);
  const [isCameraMode, setIsCameraMode] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [isLiveAnalysis, setIsLiveAnalysis] = useState(false);
  const [intervalMs, setIntervalMs] = useState(2000);
  
  // Use a ref to track analyzing state inside the interval closure
  const isAnalyzingRef = useRef(isAnalyzing);

  useEffect(() => {
    isAnalyzingRef.current = isAnalyzing;
  }, [isAnalyzing]);

  // --- Camera Logic ---
  const startCamera = async () => {
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsStreaming(false);
    }
    setIsLiveAnalysis(false);
  };

  const flipCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const captureFrame = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg');
      }
    }
    return null;
  };

  const handleCaptureClick = () => {
    const dataUrl = captureFrame();
    if (dataUrl) {
        onImageUpload(dataUrl);
        stopCamera();
        setIsCameraMode(false);
    }
  };

  // --- Live Analysis Logic ---
  useEffect(() => {
    if (isLiveAnalysis && onAutoAnalyze) {
        // Initial capture
        const initialData = captureFrame();
        if (initialData && !isAnalyzingRef.current) {
            onAutoAnalyze(initialData);
        }

        const id = window.setInterval(() => {
            if (!isAnalyzingRef.current) {
                const dataUrl = captureFrame();
                if (dataUrl) onAutoAnalyze(dataUrl);
            }
        }, intervalMs);

        return () => {
            window.clearInterval(id);
        };
    }
  }, [isLiveAnalysis, intervalMs, onAutoAnalyze]); // isAnalyzingRef handles the check inside

  const toggleCameraMode = () => {
    if (isCameraMode) {
      stopCamera();
      setIsCameraMode(false);
    } else {
      onClear();
      setIsCameraMode(true);
    }
  };

  // Effect to restart camera when flipping
  useEffect(() => {
    if (isCameraMode) {
      startCamera();
    }
    return () => stopCamera();
  }, [isCameraMode, facingMode]);

  // Handle File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload(reader.result as string);
        setIsCameraMode(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Rendering & Visuals ---

  // Helper to draw skeleton lines
  const renderSkeleton = (box: BoundingBox, idx: number) => {
    if (!box.keypoints || box.keypoints.length === 0) return null;

    // We need to map labels to connections. 
    // Standard map: Nose->Neck, Neck->Shoulders, Shoulder->Elbow->Wrist, Hip->Knee->Ankle
    // Since Gemini might return arbitrary labels, we try to match common ones.
    const kpMap = new Map<string, Keypoint>();
    box.keypoints.forEach(k => kpMap.set(k.label.toLowerCase().replace(/_/g, ' '), k));

    const connections = [
        ['nose', 'neck'], ['neck', 'left shoulder'], ['neck', 'right shoulder'],
        ['left shoulder', 'left elbow'], ['left elbow', 'left wrist'],
        ['right shoulder', 'right elbow'], ['right elbow', 'right wrist'],
        ['left shoulder', 'left hip'], ['right shoulder', 'right hip'], // Torso
        ['left hip', 'left knee'], ['left knee', 'left ankle'],
        ['right hip', 'right knee'], ['right knee', 'right ankle'],
        ['left hip', 'right hip'], ['left shoulder', 'right shoulder']
    ];

    // Find "closest" matching keypoint logic could be added here, but exact match for now.
    
    return (
        <svg key={`skel-${idx}`} className="absolute top-0 left-0 w-full h-full pointer-events-none z-20">
            {connections.map(([start, end], i) => {
                // Fuzzy match helper
                const p1 = Array.from(kpMap.values()).find(k => k.label.includes(start));
                const p2 = Array.from(kpMap.values()).find(k => k.label.includes(end));

                if (p1 && p2) {
                    return (
                        <line 
                            key={i}
                            x1={`${p1.x * 100}%`} y1={`${p1.y * 100}%`}
                            x2={`${p2.x * 100}%`} y2={`${p2.y * 100}%`}
                            stroke="#06b6d4" 
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    );
                }
                return null;
            })}
             {/* Draw Dots */}
             {box.keypoints.map((kp, kpi) => (
                <circle cx={`${kp.x * 100}%`} cy={`${kp.y * 100}%`} r="3" fill="#ec4899" key={kpi} />
             ))}
        </svg>
    );
  };

  const renderBoxes = () => {
    if (boxes.length === 0) return null;

    return boxes.map((box, idx) => {
      const style = {
        top: `${box.ymin * 100}%`,
        left: `${box.xmin * 100}%`,
        width: `${(box.xmax - box.xmin) * 100}%`,
        height: `${(box.ymax - box.ymin) * 100}%`,
      };

      return (
        <React.Fragment key={idx}>
             {/* Bounding Box */}
            <div
            className="absolute border border-cyan-400/80 bg-cyan-400/5 transition-all duration-300 group cursor-pointer z-10"
            style={style}
            >
                {/* Corner Markers */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400"></div>

                <div className="absolute -top-6 left-0 flex flex-col items-start">
                    <span className="bg-cyan-500 text-black text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-sm shadow-sm whitespace-nowrap">
                        {box.label}
                    </span>
                    {box.confidence && (
                        <span className="bg-black/70 text-cyan-400 text-[9px] px-1 rounded-sm mt-0.5 backdrop-blur-sm">
                            {Math.round(box.confidence * 100)}%
                        </span>
                    )}
                </div>
            </div>
            {/* Skeleton Overlay (Full image scope needed for normalized coordinates, but if they are 0-1 relative to image, we can put SVG in parent) */}
        </React.Fragment>
      );
    });
  };

  const renderSkeletonOverlay = () => {
      // Skeletons need a full-size SVG overlay over the image, not inside the box div,
      // because keypoints are usually normalized to the whole image.
      if (!boxes.some(b => b.keypoints)) return null;

      return boxes.map((box, idx) => renderSkeleton(box, idx));
  };


  // --- Mode: Empty State ---
  if (!image && !isCameraMode) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-700 rounded-2xl bg-slate-800/30 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </div>

        <div className="z-10 flex flex-col items-center">
            <div 
            className="bg-slate-800 p-8 rounded-full mb-8 cursor-pointer hover:scale-110 transition-transform duration-300 shadow-2xl shadow-blue-900/20 group border border-slate-700"
            onClick={() => fileInputRef.current?.click()}
            >
            <Upload className="text-blue-500 group-hover:text-blue-400" size={48} />
            </div>

            <h3 className="text-2xl font-bold text-slate-200 mb-3 text-center">Vision Workspace</h3>
            <p className="text-slate-400 text-center max-w-md mb-8">
            Upload an image or use the Live Camera to access 50+ AI vision tools including pose estimation, OCR, and scene analysis.
            </p>

            <div className="flex gap-4">
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-900/50"
                >
                    <Upload size={18} />
                    Upload Image
                </button>
                <button 
                    onClick={toggleCameraMode}
                    className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-xl font-semibold transition-all border border-slate-600"
                >
                    <Camera size={18} />
                    Live Camera
                </button>
            </div>
            
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
        </div>
      </div>
    );
  }

  // --- Mode: Camera ---
  if (isCameraMode) {
      return (
        <div className="flex-1 flex flex-col h-full bg-black rounded-2xl overflow-hidden border border-slate-700 relative">
            {/* Top Controls */}
            <div className="absolute top-4 right-4 z-30 flex flex-col gap-2">
                 <button onClick={toggleCameraMode} className="p-3 bg-red-500/80 hover:bg-red-500 text-white rounded-full backdrop-blur shadow-lg">
                    <X size={24} />
                </button>
                <button onClick={flipCamera} className="p-3 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full backdrop-blur border border-slate-600 shadow-lg">
                    <RefreshCw size={24} />
                </button>
            </div>
            
            {/* HUD Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10 border-[1px] border-cyan-500/20 m-4 rounded-xl">
                 <div className="absolute top-0 left-0 p-4 font-mono text-cyan-500 text-xs bg-black/40 rounded-br-xl backdrop-blur-sm flex flex-col gap-1">
                    <span>LIVE_FEED::ACTIVE</span>
                    <span>MODE::{isLiveAnalysis ? 'CONTINUOUS_ANALYSIS' : 'STANDBY'}</span>
                    <span>INTERVAL::{intervalMs}ms</span>
                    {isLiveAnalysis && isAnalyzing && <span className="text-yellow-400 animate-pulse">PROCESSING...</span>}
                 </div>
                 {!isLiveAnalysis && (
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-cyan-500/50 rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
                     </div>
                 )}
            </div>

            {/* Live Analysis Overlay on top of Video */}
            {isLiveAnalysis && boxes.length > 0 && (
                <div className="absolute inset-0 z-20 pointer-events-none">
                     <div className="relative w-full h-full">
                         {renderBoxes()}
                         {renderSkeletonOverlay()}
                     </div>
                </div>
            )}

            <div className="flex-1 relative flex items-center justify-center bg-black overflow-hidden">
                <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover"
                    onLoadedMetadata={() => setIsStreaming(true)}
                />
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-4 z-20 pointer-events-auto">
                {isLiveAnalysis ? (
                    <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 p-3 rounded-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5 shadow-2xl">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono mb-1">
                                <Clock size={12} />
                                <span>INTERVAL</span>
                            </div>
                            <select 
                                value={intervalMs} 
                                onChange={(e) => setIntervalMs(Number(e.target.value))}
                                className="bg-slate-800 text-white text-xs rounded px-3 py-2 border border-slate-600 focus:outline-none focus:border-cyan-500"
                            >
                                <option value={1000}>1.0s (Fast)</option>
                                <option value={2000}>2.0s (Normal)</option>
                                <option value={3000}>3.0s (Slow)</option>
                                <option value={5000}>5.0s (Eco)</option>
                            </select>
                        </div>
                        
                        <div className="h-8 w-px bg-slate-700 mx-2"></div>

                        <button 
                            onClick={() => setIsLiveAnalysis(false)}
                            className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-5 py-3 rounded-xl border border-red-500/30 transition-all active:scale-95"
                        >
                            <div className="w-3 h-3 bg-red-400 rounded-sm"></div>
                            <span className="font-bold text-xs">STOP ANALYSIS</span>
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={handleCaptureClick}
                            className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all active:scale-95 shadow-lg shadow-black/50"
                            title="Capture Photo"
                        >
                            <div className="w-12 h-12 bg-white rounded-full"></div>
                        </button>

                        <button
                            onClick={() => setIsLiveAnalysis(true)}
                            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-cyan-900/50 transition-all active:scale-95 border border-cyan-400/30"
                            title="Start Live Analysis"
                        >
                            <Zap size={20} fill="currentColor"/>
                            <span>START LIVE</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
      );
  }

  // --- Mode: Static Image ---
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 relative group">
      {isAnalyzing && !isCameraMode && ( // Only show full loader if not in camera mode
        <div className="absolute inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
            <p className="text-blue-400 font-mono mt-4 text-sm animate-pulse">ANALYZING SCENE...</p>
        </div>
      )}

      {/* Toolbar */}
      <div className="absolute top-4 right-4 z-40 flex gap-2">
         <div className="flex bg-slate-900/90 backdrop-blur rounded-lg border border-slate-700 overflow-hidden shadow-lg">
            <button onClick={() => setScale(Math.max(0.5, scale - 0.25))} className="p-2 hover:bg-slate-800 text-slate-300"><ZoomOut size={18}/></button>
            <div className="px-2 py-2 text-xs font-mono text-slate-400 border-x border-slate-700 flex items-center">{Math.round(scale * 100)}%</div>
            <button onClick={() => setScale(Math.min(3, scale + 0.25))} className="p-2 hover:bg-slate-800 text-slate-300"><ZoomIn size={18}/></button>
            <button onClick={() => setScale(1)} className="p-2 hover:bg-slate-800 text-slate-300 border-l border-slate-700"><Minimize size={18}/></button>
         </div>
         <button 
            onClick={toggleCameraMode}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 rounded-lg shadow-lg"
            title="Switch to Camera"
        >
            <Camera size={20} />
        </button>
         <button 
          onClick={onClear}
          className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 border border-red-500/30 rounded-lg backdrop-blur transition-colors shadow-lg"
          title="Clear Image"
        >
          <X size={20} />
        </button>
      </div>

      {/* Image Area */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-hidden flex items-center justify-center p-4 relative bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-10"
      >
        <div 
            className="relative shadow-2xl shadow-black transition-transform duration-200"
            style={{ transform: `scale(${scale})` }}
        >
            <img
                src={image}
                alt="Workspace"
                className="max-w-full max-h-[85vh] rounded-lg border border-slate-700 block"
            />
            {renderBoxes()}
            {renderSkeletonOverlay()}
        </div>
      </div>
    </div>
  );
};