import React, { useState, useCallback } from 'react';
import { CameraFeed } from './components/CameraFeed';
import { Navigation } from './components/Navigation';
import { ArOverlay } from './components/ArOverlay';
import { AnalysisResult } from './components/AnalysisResult';
import { CampusMap } from './components/CampusMap';
import { EventsList } from './components/EventsList';
import { IndoorNavOverlay } from './components/IndoorNavOverlay';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginScreen } from './components/LoginScreen';
import { AppView, IndoorStep, POI, CampusEvent } from './types';
import { identifyLandmark, getIndoorDirections } from './services/geminiService';
import { MOCK_POIS, MOCK_EVENTS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.AR);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  
  // App Data State (Lifted from constants to support Admin edits)
  const [pois, setPois] = useState<POI[]>(MOCK_POIS);
  const [events, setEvents] = useState<CampusEvent[]>(MOCK_EVENTS);
  
  // Navigation State
  const [activeDestination, setActiveDestination] = useState<string | null>(null);
  
  // Indoor Nav State
  const [indoorSteps, setIndoorSteps] = useState<IndoorStep[]>([]);
  const [currentIndoorStep, setCurrentIndoorStep] = useState(0);
  const [isIndoorNavActive, setIsIndoorNavActive] = useState(false);

  const handleCapture = useCallback(async (imageData: string) => {
    setCapturedImage(imageData);
    setIsAnalyzing(true);
    
    // Trigger Gemini API
    const result = await identifyLandmark(imageData);
    
    setAnalysisResult(result);
    setIsAnalyzing(false);
  }, []);

  const handleScanTrigger = () => {
    window.dispatchEvent(new Event('trigger-capture'));
  };

  const closeAnalysis = () => {
    setAnalysisResult(null);
    setCapturedImage(null);
  };

  const handleNavigateToEvent = (locationName: string) => {
    setActiveDestination(locationName);
    setCurrentView(AppView.AR);
  };

  const handleStartIndoorNav = async (start: string, end: string) => {
    setIsIndoorNavActive(true);
    // Loading state for indoor nav could be added here
    const steps = await getIndoorDirections(start, end);
    setIndoorSteps(steps);
    setCurrentIndoorStep(0);
  };

  const handleNextIndoorStep = () => {
    if (currentIndoorStep < indoorSteps.length) {
      setCurrentIndoorStep(prev => prev + 1);
    }
  };

  const cancelIndoorNav = () => {
    setIsIndoorNavActive(false);
    setIndoorSteps([]);
    setCurrentIndoorStep(0);
  };

  // Auth Handlers
  const handleLogin = () => {
    setCurrentView(AppView.ADMIN);
  };

  const handleLogout = () => {
    setCurrentView(AppView.MAP);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-sans">
      
      {/* View: AR Camera */}
      <div className={`absolute inset-0 transition-opacity duration-300 ${currentView === AppView.AR ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <CameraFeed 
          isActive={currentView === AppView.AR} 
          onCapture={handleCapture} 
        />
        
        {/* Indoor Nav Overlay takes precedence in AR view if active */}
        {isIndoorNavActive ? (
          <IndoorNavOverlay 
             steps={indoorSteps}
             currentStepIndex={currentIndoorStep}
             onNextStep={handleNextIndoorStep}
             onCancel={cancelIndoorNav}
          />
        ) : (
          <ArOverlay 
            onScan={handleScanTrigger} 
            isScanning={isAnalyzing} 
            nearbyPOIs={pois} 
            activeDestination={activeDestination}
            onStartIndoorNav={handleStartIndoorNav}
          />
        )}
      </div>

      {/* View: Map */}
      {currentView === AppView.MAP && (
        <div className="absolute inset-0 bg-slate-900 z-10 animate-in fade-in duration-300">
          <CampusMap 
            pois={pois} 
            onOpenLogin={() => setCurrentView(AppView.LOGIN)}
          />
        </div>
      )}

      {/* View: Events */}
      {currentView === AppView.EVENTS && (
        <div className="absolute inset-0 bg-slate-900 z-10 animate-in fade-in duration-300">
          <EventsList events={events} onNavigateToEvent={handleNavigateToEvent} />
        </div>
      )}

      {/* View: Login */}
      {currentView === AppView.LOGIN && (
        <div className="absolute inset-0 z-50">
           <LoginScreen 
              onLoginSuccess={handleLogin}
              onCancel={() => setCurrentView(AppView.MAP)}
           />
        </div>
      )}

      {/* View: Admin */}
      {currentView === AppView.ADMIN && (
        <div className="absolute inset-0 bg-slate-900 z-10 animate-in fade-in duration-300">
            <AdminDashboard 
                pois={pois} 
                setPois={setPois} 
                events={events} 
                setEvents={setEvents} 
                onLogout={handleLogout}
            />
        </div>
      )}

      {/* Analysis Result Modal */}
      {analysisResult && (
        <AnalysisResult 
          content={analysisResult} 
          onClose={closeAnalysis}
          imageSrc={capturedImage}
        />
      )}

      {/* Navigation Bar */}
      <Navigation currentView={currentView} onChangeView={setCurrentView} />

    </div>
  );
};

export default App;
