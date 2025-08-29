/**
 * Alert Window Component
 * 
 * A reusable alert window with consistent sizing and styling.
 * Used for bites, serious bites, and task completion alerts.
 */

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { playSound } from "../utils/playSound";

interface AlertWindowProps {
  isVisible: boolean;
  onClose: () => void;
  icon: React.ReactNode;
  title: string;
  message: string;
  buttonText?: string;
  autoHide?: boolean;
  autoHideDelay?: number;
}

export default function AlertWindow({ 
  isVisible, 
  onClose, 
  icon, 
  title, 
  message, 
  buttonText = "Stäng",
  autoHide = false,
  autoHideDelay = 6000
}: AlertWindowProps) {
  
  // Auto-hide functionality
  useEffect(() => {
    if (isVisible && autoHide) {
      const timer = setTimeout(() => {
        onClose();
      }, autoHideDelay);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoHide, autoHideDelay, onClose]);

  if (!isVisible) return null;

  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 w-96 mx-4 text-center shadow-2xl border-2 border-red-200">
        {/* Icon */}
        <div className="text-6xl mb-4 flex items-center justify-center h-24">
          {icon}
        </div>
        
        {/* Title */}
        <h3 className="text-2xl font-bold text-red-600 mb-3">
          {title}
        </h3>
        
        {/* Message */}
        <p className="text-gray-700 mb-6 text-lg leading-relaxed">
          {message}
        </p>
        
        {/* Close Button */}
                            <button
                      onClick={() => {
                        playSound("./mouse-click.mp3", 0.5);
                        onClose();
                      }}
                      className="px-6 py-3 rounded-4xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-xs xs:text-lg font-medium bg-red-500 text-white hover:bg-red-600"
                    >
                      {buttonText}
                    </button>
      </div>
    </div>,
    document.body
  );
}
