import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2, ZoomIn, ZoomOut, Sparkles, Move } from 'lucide-react';

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  subtitle?: string;
  location?: string;
  capacity?: string;
  partner?: string;
  subcontractor?: string;
  description?: string;
}

export default function ImageLightboxModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  subtitle,
  location,
  capacity,
  partner,
  subcontractor,
  description
}: ImageLightboxModalProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hasDraggedRef = useRef<boolean>(false);

  // Reset state on open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      setZoomLevel(1);
      setPan({ x: 0, y: 0 });
      setIsDragging(false);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel((prev) => Math.min(prev + 0.5, 3.5));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const toggleZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasDraggedRef.current) return;

    if (zoomLevel > 1) {
      setZoomLevel(1);
      setPan({ x: 0, y: 0 });
    } else {
      setZoomLevel(2);
    }
  };

  const resetZoomAndPan = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  };

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    if (e.deltaY < 0) {
      setZoomLevel((prev) => Math.min(prev + 0.25, 3.5));
    } else {
      setZoomLevel((prev) => {
        const next = Math.max(prev - 0.25, 1);
        if (next === 1) setPan({ x: 0, y: 0 });
        return next;
      });
    }
  };

  // Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    hasDraggedRef.current = false;
    if (zoomLevel <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - pan.x,
      y: e.clientY - pan.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoomLevel <= 1) return;
    e.preventDefault();
    const currentX = e.clientX - dragStartRef.current.x;
    const currentY = e.clientY - dragStartRef.current.y;
    
    if (Math.hypot(currentX - pan.x, currentY - pan.y) > 4) {
      hasDraggedRef.current = true;
    }
    setPan({ x: currentX, y: currentY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Drag Handlers for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    hasDraggedRef.current = false;
    if (zoomLevel <= 1 || e.touches.length !== 1) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.touches[0].clientX - pan.x,
      y: e.touches[0].clientY - pan.y
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || zoomLevel <= 1 || e.touches.length !== 1) return;
    const currentX = e.touches[0].clientX - dragStartRef.current.x;
    const currentY = e.touches[0].clientY - dragStartRef.current.y;
    
    if (Math.hypot(currentX - pan.x, currentY - pan.y) > 4) {
      hasDraggedRef.current = true;
    }
    setPan({ x: currentX, y: currentY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-md overflow-hidden select-none"
          onClick={onClose}
        >
          {/* Main Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] flex flex-col bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header Control Bar */}
            <div className="px-5 py-4 bg-slate-900/90 border-b border-slate-800/80 flex items-center justify-between z-20 shrink-0">
              <div className="flex items-center space-x-3 overflow-hidden pr-4">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 shrink-0">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold font-sans text-white truncate leading-tight">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-xs text-slate-400 font-sans truncate mt-0.5">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 shrink-0">
                {/* Zoom Controls */}
                <div className="flex items-center bg-slate-800 border border-slate-700/80 rounded-xl p-1 space-x-1">
                  <button
                    onClick={handleZoomOut}
                    disabled={zoomLevel <= 1}
                    title="Zoom Out"
                    className="p-1.5 text-slate-300 hover:text-white disabled:opacity-40 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="text-xs font-mono text-emerald-400 font-bold px-2 min-w-[45px] text-center">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    disabled={zoomLevel >= 3.5}
                    title="Zoom In"
                    className="p-1.5 text-slate-300 hover:text-white disabled:opacity-40 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>

                {/* Reset Zoom / Fit View Button */}
                <button
                  onClick={resetZoomAndPan}
                  disabled={zoomLevel === 1 && pan.x === 0 && pan.y === 0}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 text-xs font-mono font-bold rounded-xl border border-slate-700/80 transition-colors hidden sm:flex items-center space-x-1.5 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Fit View</span>
                </button>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  title="Close (Esc)"
                  className="p-2 bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 rounded-xl border border-slate-700/80 transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Viewer Area */}
            <div
              className={`relative flex-grow flex items-center justify-center bg-slate-950 overflow-hidden p-4 min-h-[300px] sm:min-h-[450px] max-h-[68vh] ${
                zoomLevel > 1
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
              onWheel={handleWheel}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="transition-transform duration-75 ease-out flex items-center justify-center pointer-events-auto"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                  transformOrigin: 'center center'
                }}
                onClick={toggleZoom}
              >
                <img
                  src={imageSrc}
                  alt={title}
                  draggable={false}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-slate-800 select-none pointer-events-none"
                />
              </div>

              {/* Quick Instruction Banner */}
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-slate-900/85 backdrop-blur-md rounded-full border border-slate-700/60 text-[11px] font-mono text-slate-300 shadow-md hidden sm:flex items-center space-x-2 pointer-events-none">
                <Move className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                <span>
                  {zoomLevel > 1
                    ? 'Click & drag to pan • Scroll to zoom • Click to fit'
                    : 'Click to zoom in • Scroll mouse wheel'}
                </span>
              </div>
            </div>

            {/* Footer Metadata & Specs Bar */}
            <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 text-slate-200 shrink-0 space-y-3">
              {description && (
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {description}
                </p>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800/80 text-xs font-sans">
                {location && (
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="block text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">
                      LOCATION
                    </span>
                    <span className="block text-xs font-extrabold text-white mt-0.5 truncate">
                      📍 {location}
                    </span>
                  </div>
                )}

                {subcontractor && (
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="block text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">
                      SUB CONTRACTOR
                    </span>
                    <span className="block text-xs font-extrabold text-emerald-400 mt-0.5 truncate">
                      {subcontractor}
                    </span>
                  </div>
                )}

                {capacity && (
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="block text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">
                      CAPACITY / SCOPE
                    </span>
                    <span className="block text-xs font-extrabold text-white mt-0.5 truncate">
                      {capacity}
                    </span>
                  </div>
                )}

                {partner && (
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span className="block text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">
                      KEY PARTNER
                    </span>
                    <span className="block text-xs font-extrabold text-teal-300 mt-0.5 truncate">
                      {partner}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

