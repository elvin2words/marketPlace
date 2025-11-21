import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ProductWithVendor } from "@shared/schema";

interface ARViewerProps {
  product: ProductWithVendor;
  isOpen: boolean;
  onClose: () => void;
}

export default function ARViewer({ product, isOpen, onClose }: ARViewerProps) {
  const [isARSupported, setIsARSupported] = useState(false);
  const [isARActive, setIsARActive] = useState(false);
  const [arError, setArError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    // Check for AR support
    const checkARSupport = () => {
      if ('xr' in navigator) {
        // @ts-ignore
        navigator.xr?.isSessionSupported('immersive-ar').then((supported: boolean) => {
          setIsARSupported(supported);
        }).catch(() => {
          setIsARSupported(false);
        });
      } else {
        // Fallback to camera-based AR for broader device support
        setIsARSupported(navigator.mediaDevices && 'getUserMedia' in navigator.mediaDevices);
      }
    };

    checkARSupport();
  }, []);

  const startARSession = async () => {
    try {
      setArError(null);
      
      // Try WebXR first
      if ('xr' in navigator) {
        try {
          // @ts-ignore
          const session = await navigator.xr.requestSession('immersive-ar', {
            requiredFeatures: ['hit-test', 'dom-overlay'],
            domOverlay: { root: document.body }
          });
          
          setIsARActive(true);
          initializeWebXR(session);
          return;
        } catch (xrError) {
          console.log('WebXR not available, falling back to camera AR');
        }
      }

      // Fallback to camera-based AR
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Use back camera
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });

      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
      
      setIsARActive(true);
      initializeCameraAR();
      
    } catch (error) {
      console.error('AR Error:', error);
      setArError('AR is not available on this device. Please try on a compatible device.');
    }
  };

  const initializeWebXR = (session: any) => {
    // WebXR implementation for advanced AR devices
    console.log('WebXR AR session started');
    
    // Create 3D scene with the product
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Render 3D product model overlay
        ctx.fillStyle = 'rgba(0, 100, 200, 0.8)';
        ctx.fillRect(100, 100, 200, 200);
        ctx.fillStyle = 'white';
        ctx.font = '16px Arial';
        ctx.fillText(product.name, 110, 130);
        ctx.fillText(`$${product.price}`, 110, 150);
      }
    }
  };

  const initializeCameraAR = () => {
    // Camera-based AR implementation
    console.log('Camera AR session started');
    
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      const updateAROverlay = () => {
        if (ctx && video.videoWidth > 0) {
          // Set canvas size to match video
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          // Draw camera feed
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // Add AR overlays
          ctx.save();
          
          // Virtual product placement
          const centerX = canvas.width / 2;
          const centerY = canvas.height / 2;
          
          // Draw product placeholder
          ctx.fillStyle = 'rgba(74, 144, 226, 0.8)';
          ctx.strokeStyle = '#4A90E2';
          ctx.lineWidth = 3;
          
          const boxWidth = 200;
          const boxHeight = 200;
          const boxX = centerX - boxWidth / 2;
          const boxY = centerY - boxHeight / 2;
          
          // 3D-style box
          ctx.fillRect(boxX, boxY, boxWidth, boxHeight);
          ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);
          
          // Add depth lines for 3D effect
          ctx.beginPath();
          ctx.moveTo(boxX, boxY);
          ctx.lineTo(boxX - 20, boxY - 20);
          ctx.moveTo(boxX + boxWidth, boxY);
          ctx.lineTo(boxX + boxWidth - 20, boxY - 20);
          ctx.moveTo(boxX, boxY + boxHeight);
          ctx.lineTo(boxX - 20, boxY + boxHeight - 20);
          ctx.moveTo(boxX + boxWidth, boxY + boxHeight);
          ctx.lineTo(boxX + boxWidth - 20, boxY + boxHeight - 20);
          ctx.stroke();
          
          // Product info overlay
          ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
          ctx.fillRect(boxX, boxY + boxHeight + 10, boxWidth, 60);
          
          ctx.fillStyle = 'white';
          ctx.font = 'bold 16px Arial';
          ctx.fillText(product.name, boxX + 10, boxY + boxHeight + 30);
          ctx.font = '14px Arial';
          ctx.fillText(`Price: $${product.price}`, boxX + 10, boxY + boxHeight + 50);
          
          // Interaction hints
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.font = '12px Arial';
          ctx.fillText('Tap to place product', centerX - 60, centerY - 120);
          
          ctx.restore();
        }
        
        if (isARActive) {
          requestAnimationFrame(updateAROverlay);
        }
      };
      
      video.addEventListener('loadedmetadata', updateAROverlay);
      updateAROverlay();
    }
  };

  const stopARSession = () => {
    setIsARActive(false);
    
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const handlePlaceProduct = () => {
    // Simulate product placement
    alert(`${product.name} placed in your space! This would integrate with your cart.`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl bg-white dark:bg-gray-900 shadow-2xl">
        <CardContent className="p-0">
          <div className="relative">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  AR Product Viewer
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  See {product.name} in your space
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={onClose}>
                <i className="fas fa-times"></i>
              </Button>
            </div>

            {/* AR Content */}
            <div className="relative bg-gray-100 dark:bg-gray-800">
              {!isARActive ? (
                // AR Start Screen
                <div className="aspect-video flex flex-col items-center justify-center p-8 text-center">
                  <div className="mb-6">
                    <i className="fas fa-cube text-6xl text-primary-600 mb-4"></i>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Experience {product.name} in AR
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-md">
                      Use augmented reality to see how this product looks in your space before buying
                    </p>
                  </div>

                  {arError ? (
                    <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 mb-4">
                      <p className="text-red-800 dark:text-red-200">{arError}</p>
                    </div>
                  ) : null}

                  <div className="space-y-4">
                    <Button 
                      onClick={startARSession}
                      disabled={!isARSupported}
                      className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-3"
                    >
                      <i className="fas fa-camera mr-2"></i>
                      {isARSupported ? 'Start AR Experience' : 'AR Not Supported'}
                    </Button>

                    {isARSupported && (
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>• Allow camera access when prompted</p>
                        <p>• Point your camera at a flat surface</p>
                        <p>• Tap to place the product</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                // AR Active View
                <div className="aspect-video relative">
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    playsInline
                    muted
                  />
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                    onClick={handlePlaceProduct}
                  />
                  
                  {/* AR Controls */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
                    <Button
                      onClick={handlePlaceProduct}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <i className="fas fa-plus mr-2"></i>
                      Place Product
                    </Button>
                    <Button
                      onClick={stopARSession}
                      variant="outline"
                      className="bg-white bg-opacity-90"
                    >
                      <i className="fas fa-stop mr-2"></i>
                      Stop AR
                    </Button>
                  </div>

                  {/* Product Info Overlay */}
                  <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg max-w-xs">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={product.imageUrl || "https://via.placeholder.com/60x60"} 
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {product.name}
                        </h4>
                        <p className="text-primary-600 font-bold">${product.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {isARSupported ? (
                    <span className="flex items-center">
                      <i className="fas fa-check-circle text-green-500 mr-2"></i>
                      AR Ready
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <i className="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>
                      AR Not Available
                    </span>
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <Button variant="outline">
                    <i className="fas fa-share mr-2"></i>
                    Share AR
                  </Button>
                  <Button className="bg-primary-600 hover:bg-primary-700">
                    <i className="fas fa-shopping-cart mr-2"></i>
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}