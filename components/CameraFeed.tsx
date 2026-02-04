import React, { useEffect, useRef, useState } from 'react';

interface CameraFeedProps {
  onCapture: (imageData: string) => void;
  isActive: boolean;
}

export const CameraFeed: React.FC<CameraFeedProps> = ({ onCapture, isActive }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        if (!isActive) {
          if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
          }
          return;
        }

        const newStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment', // Use back camera on mobile
            width: { ideal: 1920 },
            height: { ideal: 1080 }
          },
          audio: false
        });

        if (videoRef.current) {
          videoRef.current.srcObject = newStream;
          setStream(newStream);
        }
      } catch (err) {
        console.error("Camera access denied:", err);
        setError("Camera access is required for AR features. Please enable permissions.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Match canvas size to video size
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onCapture(dataUrl);
      }
    }
  };

  // Expose capture function to parent via a custom event or ref if needed, 
  // but for now we can just use a hidden button trigger or passed prop reference if structure allowed.
  // Instead, we will listen for a specific event or forward the ref.
  // To keep it simple in this architecture, we'll attach the capture handler to a global event listener
  // or use a context. However, for simplicity:
  
  useEffect(() => {
    const handleTrigger = () => captureFrame();
    window.addEventListener('trigger-capture', handleTrigger);
    return () => window.removeEventListener('trigger-capture', handleTrigger);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white p-6 text-center z-0">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-black z-0 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />
      <canvas ref={canvasRef} className="hidden" />
      {/* Overlay darkening for better text readability if needed */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
};
