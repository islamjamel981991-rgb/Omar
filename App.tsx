import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ImageWorkspace } from './components/ImageWorkspace';
import { FeaturePanel } from './components/FeaturePanel';
import { FeatureCategory, VisionFeature, BoundingBox } from './types';
import { analyzeImage } from './services/geminiService';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<FeatureCategory>(FeatureCategory.DETECTION);
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  
  // Analysis State
  const [isLoading, setIsLoading] = useState(false);
  const [resultText, setResultText] = useState<string | null>(null);
  const [boundingBoxes, setBoundingBoxes] = useState<BoundingBox[]>([]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleImageUpload = (base64: string) => {
    setImage(base64);
    // Reset previous results
    setResultText(null);
    setBoundingBoxes([]);
    // Do not reset selected feature if we are in live loop mode conceptually, but for upload we might
    // keep feature selected to analyze immediately if we wanted.
  };

  const handleClear = () => {
    setImage(null);
    setResultText(null);
    setBoundingBoxes([]);
    setSelectedFeatureId(null);
  };

  // Helper to find current feature object
  const getCurrentFeature = () => {
      // Need to flatten categories to find by ID, or just pass feature object
      // This is a simple lookup since we don't have a flat map in App state easily accessible without import
      // We will rely on selectedFeatureId being consistent with what we select in panel
      return null; 
  };

  const performAnalysis = async (imgBase64: string, featureId: string, featuresList: VisionFeature[]) => {
      const feature = featuresList.find(f => f.id === featureId);
      if (!feature) return;

      setIsLoading(true);
      
      try {
        const { text, boxes } = await analyzeImage(imgBase64, feature.prompt, feature.outputMode);
        setResultText(text);
        setBoundingBoxes(boxes);
      } catch (error) {
        console.error("Analysis failed", error);
        // Only set error text if it's a manual action, not silent live loop
        // but here we share state.
      } finally {
        setIsLoading(false);
      }
  };

  const handleSelectFeature = async (feature: VisionFeature) => {
    // Back button logic
    if (!feature.id) {
        setResultText(null);
        setBoundingBoxes([]);
        setSelectedFeatureId(null);
        return;
    }

    if (!image) {
      alert("Please upload an image or start the camera.");
      return;
    }

    setSelectedFeatureId(feature.id);
    // Directly analyze
    performAnalysis(image, feature.id, [feature]);
  };

  const handleAutoAnalyze = async (base64Frame: string) => {
      // Logic for live analysis
      // We need to know which feature is currently "active" or default to Object Detection
      if (isLoading) return; // Drop frame if busy
      
      // Default to object detection if nothing selected
      let featureIdToUse = selectedFeatureId || 'obj-detect';
      
      // We need to fetch the feature object.
      // Importing VISION_FEATURES here would be better, but we can pass it or fetch it.
      // For this implementation, let's assume we import it or pass it. 
      // To keep App clean, we will assume we can find it.
      const { VISION_FEATURES } = await import('./constants');
      const feature = VISION_FEATURES.find(f => f.id === featureIdToUse);

      if (feature) {
          performAnalysis(base64Frame, feature.id, VISION_FEATURES);
      }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden text-slate-100 font-sans selection:bg-cyan-500/30">
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={toggleSidebar}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setResultText(null); 
            setSelectedFeatureId(null);
        }}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center p-4 bg-slate-900 border-b border-slate-700">
          <button onClick={toggleSidebar} className="p-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            <Menu size={24} />
          </button>
          <span className="ml-3 font-semibold text-lg text-slate-100 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Omar Vision</span>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden p-0 lg:p-4 gap-4">
          
          <div className="flex-1 min-h-0 flex flex-col">
             <ImageWorkspace 
                image={image} 
                onImageUpload={handleImageUpload} 
                onClear={handleClear}
                boxes={boundingBoxes}
                isAnalyzing={isLoading}
                onAutoAnalyze={handleAutoAnalyze}
             />
          </div>

          <div className={`
             fixed inset-y-0 right-0 z-30 w-80 lg:w-96 transform transition-transform duration-300 lg:static lg:transform-none bg-slate-900 lg:bg-transparent
             ${image || isLoading ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
          `}>
             <FeaturePanel 
                selectedCategory={selectedCategory}
                selectedFeatureId={selectedFeatureId}
                onSelectFeature={handleSelectFeature}
                isLoading={isLoading}
                result={resultText}
             />
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;