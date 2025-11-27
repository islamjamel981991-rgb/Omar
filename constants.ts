import { FeatureCategory, VisionFeature } from './types';

export const VISION_FEATURES: VisionFeature[] = [
  // --- DETECTION ---
  {
    id: 'obj-detect',
    title: 'Object Detection (YOLO)',
    description: 'Identify and locate generic objects with bounding boxes.',
    category: FeatureCategory.DETECTION,
    prompt: 'Detect all main objects in this image. Return a JSON array where each object has a "label" and "box_2d" (ymin, xmin, ymax, xmax).',
    icon: 'BoxSelect',
    outputMode: 'box_overlay'
  },
  {
    id: 'logo-detect',
    title: 'Brand & Logo Detection',
    description: 'Find commercial logos and brand marks.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify any brand logos in this image. Return JSON with label and bounding box.',
    icon: 'Tag',
    outputMode: 'box_overlay'
  },
  {
    id: 'landmark-detect',
    title: 'Landmark Recognition',
    description: 'Identify famous landmarks and locations.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify any famous landmarks. Provide name, location, and historical significance.',
    icon: 'MapPin',
    outputMode: 'text'
  },
  {
    id: 'animal-breed',
    title: 'Animal Breed Identifier',
    description: 'Identify animal species and specific breeds.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify the animal in this image. Specify the species and breed with high precision. Return JSON with label and box.',
    icon: 'Rabbit',
    outputMode: 'box_overlay'
  },
  {
    id: 'plant-id',
    title: 'Plant Identification',
    description: 'Identify plants, flowers, and trees.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify the plant or flower in this picture. Provide the common name and scientific name.',
    icon: 'Flower2',
    outputMode: 'text'
  },
  {
    id: 'car-model',
    title: 'Car Make & Model',
    description: 'Identify vehicle details.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify the make, model, and approximate year of the cars in this image.',
    icon: 'Car',
    outputMode: 'text'
  },
  {
    id: 'license-plate',
    title: 'License Plate Detector',
    description: 'Detect vehicle license plates.',
    category: FeatureCategory.DETECTION,
    prompt: 'Detect the location of vehicle license plates. Return as bounding boxes with label "License Plate".',
    icon: 'RectangleHorizontal',
    outputMode: 'box_overlay'
  },
  {
    id: 'traffic-sign',
    title: 'Traffic Sign Recognition',
    description: 'Identify road signs and meanings.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify all traffic signs in the image and explain their meaning.',
    icon: 'AlertOctagon',
    outputMode: 'text'
  },
  {
    id: 'weapon-detect',
    title: 'Weapon Detection',
    description: 'Detect firearms or knives (Safety Demo).',
    category: FeatureCategory.DETECTION,
    prompt: 'Detect any weapons (guns, knives) in the image for safety analysis. Return bounding boxes.',
    icon: 'ShieldAlert',
    outputMode: 'box_overlay'
  },
  {
    id: 'currency-detect',
    title: 'Currency Detector',
    description: 'Identify banknotes and coins.',
    category: FeatureCategory.DETECTION,
    prompt: 'Identify the currency notes or coins in the image. State the currency and value.',
    icon: 'Banknote',
    outputMode: 'text'
  },

  // --- PEOPLE & FACES ---
  {
    id: 'face-attributes',
    title: 'Face Attribute Analysis',
    description: 'Analyze facial features (age, emotion).',
    category: FeatureCategory.PEOPLE,
    prompt: 'Detect faces and analyze attributes: estimated age range, expression/emotion, accessories (glasses, hat). Do not identify specific individuals.',
    icon: 'Smile',
    outputMode: 'text'
  },
  {
    id: 'pose-est',
    title: 'Human Pose Estimation',
    description: 'Draw skeleton/keypoints on people (YOLOv8 Style).',
    category: FeatureCategory.PEOPLE,
    prompt: 'Detect the main person in the image. Identify key body joints (nose, shoulders, elbows, wrists, hips, knees, ankles) to draw a stick figure skeleton. Return JSON.',
    icon: 'Accessibility',
    outputMode: 'pose_estimation'
  },
  {
    id: 'face-mesh-geo',
    title: 'Face Mesh Geometry',
    description: 'Analyze facial landmarks and symmetry.',
    category: FeatureCategory.PEOPLE,
    prompt: 'Perform a geometric analysis of the face. Describe facial symmetry, jawline structure, eye placement, and golden ratio proportions. Do not identify the person.',
    icon: 'ScanFace',
    outputMode: 'text'
  },
  {
    id: 'crowd-count',
    title: 'Crowd Estimation',
    description: 'Estimate number of people.',
    category: FeatureCategory.PEOPLE,
    prompt: 'Estimate the number of people in this image. Describe the density and crowd activity.',
    icon: 'Users',
    outputMode: 'text'
  },
  {
    id: 'emotion-detect',
    title: 'Detailed Emotion',
    description: 'Detect micro-expressions and mood.',
    category: FeatureCategory.PEOPLE,
    prompt: 'Analyze the facial expressions to determine the emotional state (Joy, Surprise, Anger, etc.).',
    icon: 'Laugh',
    outputMode: 'text'
  },
  {
    id: 'celebrity-lookalike',
    title: 'Celebrity Lookalike',
    description: 'Which celebrity do they look like?',
    category: FeatureCategory.PEOPLE,
    prompt: 'Who is the celebrity lookalike for the person in this photo? Give a fun comparison.',
    icon: 'Star',
    outputMode: 'text'
  },

  // --- ANALYSIS ---
  {
    id: 'caption-img',
    title: 'Image Captioning',
    description: 'Generate a descriptive caption.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Write a detailed caption describing this image.',
    icon: 'Type',
    outputMode: 'text'
  },
  {
    id: 'visual-qa',
    title: 'Visual Q&A',
    description: 'Ask questions about the image context.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Describe the scene in detail and answer: What is the most interesting aspect of this image?',
    icon: 'HelpCircle',
    outputMode: 'text'
  },
  {
    id: 'sentiment',
    title: 'Sentiment Analysis',
    description: 'Analyze the emotional tone of the image.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Analyze the sentiment and emotional atmosphere of this image. Is it positive, negative, or neutral? Why?',
    icon: 'Heart',
    outputMode: 'text'
  },
  {
    id: 'color-palette',
    title: 'Color Palette Generator',
    description: 'Extract dominant colors.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Extract the top 5 dominant colors from this image. Return them as a JSON list of hex codes and color names.',
    icon: 'Palette',
    outputMode: 'text'
  },
  {
    id: 'lighting-analysis',
    title: 'Lighting Analysis',
    description: 'Analyze lighting sources and quality.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Analyze the lighting in this photograph. Identify the light sources, direction, and quality (soft/hard).',
    icon: 'Sun',
    outputMode: 'text'
  },
    {
    id: 'composition',
    title: 'Composition Analysis',
    description: 'Critique the photographic composition.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Analyze the composition of this image (rule of thirds, leading lines, framing). Give a photography critique.',
    icon: 'Crop',
    outputMode: 'text'
  },
  {
    id: 'weather-est',
    title: 'Weather Estimator',
    description: 'Estimate weather conditions from scene.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Based on the sky, lighting, and shadows, estimate the weather conditions, time of day, and potential temperature.',
    icon: 'CloudRain',
    outputMode: 'text'
  },
  {
    id: 'room-style',
    title: 'Interior Design Style',
    description: 'Identify the interior design aesthetic.',
    category: FeatureCategory.ANALYSIS,
    prompt: 'Analyze the interior design style of this room (e.g., Minimalist, Industrial, Bohemian). Suggest improvements.',
    icon: 'Sofa',
    outputMode: 'text'
  },

  // --- TEXT ---
  {
    id: 'ocr-extract',
    title: 'Extract Text (OCR)',
    description: 'Read all visible text in the image.',
    category: FeatureCategory.TEXT,
    prompt: 'Transcribe all text visible in this image exactly as it appears.',
    icon: 'FileText',
    outputMode: 'text'
  },
  {
    id: 'handwriting',
    title: 'Handwriting Recognition',
    description: 'Decipher handwritten notes.',
    category: FeatureCategory.TEXT,
    prompt: 'Decipher the handwriting in this image. Transcribe it to digital text.',
    icon: 'PenTool',
    outputMode: 'text'
  },
  {
    id: 'translate-text',
    title: 'Visual Translation',
    description: 'Translate text found in the image.',
    category: FeatureCategory.TEXT,
    prompt: 'Identify any text in the image, detect the language, and provide an English translation.',
    icon: 'Languages',
    outputMode: 'text'
  },
  {
    id: 'math-solver',
    title: 'Math Problem Solver',
    description: 'Solve math equations shown in the image.',
    category: FeatureCategory.TEXT,
    prompt: 'Solve the math problem shown in this image. Show step-by-step working.',
    icon: 'Calculator',
    outputMode: 'text'
  },
  {
    id: 'receipt-parse',
    title: 'Receipt Parser',
    description: 'Extract items and totals from receipts.',
    category: FeatureCategory.TEXT,
    prompt: 'Parse this receipt. List items, prices, tax, and total amount in a structured format.',
    icon: 'Receipt',
    outputMode: 'text'
  },
  {
    id: 'book-info',
    title: 'Book Identification',
    description: 'Get info from book covers.',
    category: FeatureCategory.TEXT,
    prompt: 'Identify the book from this cover. Provide title, author, and a brief summary.',
    icon: 'Book',
    outputMode: 'text'
  },
  {
    id: 'document-scan',
    title: 'Document Digitizer',
    description: 'Turn a photo of a doc into clean text.',
    category: FeatureCategory.TEXT,
    prompt: 'Convert this document image into a clean, markdown-formatted text document.',
    icon: 'FileDigit',
    outputMode: 'text'
  },
  {
    id: 'business-card',
    title: 'Business Card Reader',
    description: 'Extract contact info to VCard format.',
    category: FeatureCategory.TEXT,
    prompt: 'Extract the name, phone number, email, and address from this business card.',
    icon: 'Contact',
    outputMode: 'text'
  },
  {
    id: 'sign-translate',
    title: 'Street Sign Translator',
    description: 'Read and translate street signs.',
    category: FeatureCategory.TEXT,
    prompt: 'Identify the street sign. If it is in a foreign language, translate it. Explain its meaning.',
    icon: 'Map',
    outputMode: 'text'
  },

  // --- TECHNICAL ---
  {
    id: 'auto-drive',
    title: 'Autonomous Driving (Tesla Vision)',
    description: 'Analyze road scenes for self-driving context.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Analyze this view as an autonomous driving system. Identify lanes, drivable areas, traffic lights (and their states), signs, vehicles, and pedestrians. Assess potential collision risks.',
    icon: 'CarFront',
    outputMode: 'text'
  },
  {
    id: 'depth-est',
    title: 'Depth Estimation (Depth Anything)',
    description: 'Analyze 3D depth and distance layers.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Perform a monocular depth estimation analysis. Describe the scene in layers: foreground, middle ground, and background. Estimate relative distances of key objects.',
    icon: 'Layers',
    outputMode: 'text'
  },
  {
    id: 'code-gen',
    title: 'Screenshot to Code',
    description: 'Convert UI screenshot to React/HTML.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Analyze this UI screenshot and write the React/Tailwind code to replicate it.',
    icon: 'Code',
    outputMode: 'text'
  },
  {
    id: 'chart-data',
    title: 'Chart to Data',
    description: 'Extract data points from graphs.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Analyze this chart/graph. Extract the underlying data points into a table format and explain the trend.',
    icon: 'BarChart',
    outputMode: 'text'
  },
  {
    id: 'diagram-explain',
    title: 'Diagram Explainer',
    description: 'Explain technical diagrams.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Explain the technical diagram or flowchart in this image in simple terms.',
    icon: 'Share2',
    outputMode: 'text'
  },
  {
    id: 'database-schema',
    title: 'ERD to SQL',
    description: 'Convert ER Diagrams to SQL.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Convert this Entity Relationship Diagram (ERD) into SQL CREATE TABLE statements.',
    icon: 'Database',
    outputMode: 'text'
  },
  {
    id: 'debug-error',
    title: 'Screen Error Debugger',
    description: 'Analyze error screenshots.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Read the error message in this screenshot and suggest 3 possible solutions.',
    icon: 'Bug',
    outputMode: 'text'
  },
  {
    id: 'circuit-board',
    title: 'PCB Inspection',
    description: 'Identify components on a circuit board.',
    category: FeatureCategory.TECHNICAL,
    prompt: 'Identify the electronic components (resistors, capacitors, chips) on this circuit board.',
    icon: 'Cpu',
    outputMode: 'text'
  },

  // --- SAFETY & SECURITY ---
  {
    id: 'deepfake-detect',
    title: 'Deepfake & AI Detector',
    description: 'Detect AI generation artifacts.',
    category: FeatureCategory.SAFETY,
    prompt: 'Analyze this image for signs of AI manipulation or generation (e.g., GANs, Diffusion models). Check for inconsistent shadows, weird hands, pupil asymmetry, and artifacting. Provide a "Real vs AI" confidence score.',
    icon: 'Bot',
    outputMode: 'text'
  },
  {
    id: 'safety-check',
    title: 'Content Safety',
    description: 'Check for NSFW or unsafe content.',
    category: FeatureCategory.SAFETY,
    prompt: 'Analyze this image for safety. Does it contain violence, adult content, or hazardous situations? Explain briefly.',
    icon: 'ShieldAlert',
    outputMode: 'text'
  },
  {
    id: 'ppe-detect',
    title: 'PPE Detector',
    description: 'Detect helmets, vests, masks.',
    category: FeatureCategory.SAFETY,
    prompt: 'Identify personal protective equipment (PPE) such as hard hats, safety vests, and goggles. Return boxes with labels.',
    icon: 'HardHat',
    outputMode: 'box_overlay'
  },
  {
    id: 'hazard-detect',
    title: 'Hazard Identification',
    description: 'Spot trip hazards, spills, fire risks.',
    category: FeatureCategory.SAFETY,
    prompt: 'Identify potential safety hazards in this scene (e.g. wet floors, exposed wiring, blocked exits, fire risks).',
    icon: 'TriangleAlert',
    outputMode: 'text'
  },
  {
    id: 'surveillance',
    title: 'Activity Log',
    description: 'Describe actions for logs.',
    category: FeatureCategory.SAFETY,
    prompt: 'Write a surveillance log entry describing the actions and movements of people/objects in this frame.',
    icon: 'Cctv',
    outputMode: 'text'
  },
  {
    id: 'fire-detect',
    title: 'Fire & Smoke Detection',
    description: 'Detect signs of fire or smoke.',
    category: FeatureCategory.SAFETY,
    prompt: 'Detect any visual signs of fire, smoke, or burning. Immediate hazard assessment.',
    icon: 'Flame',
    outputMode: 'text'
  },

  // --- MEDICAL & SCIENCE ---
  {
    id: 'medical-note',
    title: 'Medical Scan (Demo)',
    description: 'Analyze X-ray/MRI features.',
    category: FeatureCategory.MEDICAL,
    prompt: 'Acting as a medical student, describe the anatomical features visible in this scan. DISCLAIMER: Not for medical diagnosis.',
    icon: 'Stethoscope',
    outputMode: 'text'
  },
  {
    id: 'plant-disease',
    title: 'Plant Disease DX',
    description: 'Diagnose plant health issues.',
    category: FeatureCategory.MEDICAL,
    prompt: 'Examine the leaves and stems. Identify any signs of disease, nutrient deficiency, or pests.',
    icon: 'Sprout',
    outputMode: 'text'
  },
  {
    id: 'insect-id',
    title: 'Insect Identifier',
    description: 'Identify bug species.',
    category: FeatureCategory.MEDICAL,
    prompt: 'Identify the insect or arachnid in this image. Is it venomous or harmless?',
    icon: 'BugPlay',
    outputMode: 'text'
  },
  {
    id: 'skin-concern',
    title: 'Dermatology (Demo)',
    description: 'Analyze skin conditions (Demo).',
    category: FeatureCategory.MEDICAL,
    prompt: 'Describe the visual characteristics of the skin condition shown. DISCLAIMER: Consult a doctor.',
    icon: 'Activity',
    outputMode: 'text'
  },

  // --- INDUSTRY ---
  {
    id: 'food-cal',
    title: 'Calorie Estimator',
    description: 'Estimate calories in food.',
    category: FeatureCategory.INDUSTRY,
    prompt: 'Identify the food items on the plate and estimate the total calorie count and macronutrients.',
    icon: 'Utensils',
    outputMode: 'text'
  },
  {
    id: 'real-estate',
    title: 'Real Estate Desc.',
    description: 'Generate property descriptions.',
    category: FeatureCategory.INDUSTRY,
    prompt: 'Write a real estate listing description based on this room/property image.',
    icon: 'Home',
    outputMode: 'text'
  },
  {
    id: 'inventory',
    title: 'Inventory Count',
    description: 'Count visible items on shelves.',
    category: FeatureCategory.INDUSTRY,
    prompt: 'Count the number of distinct items visible on the shelves/display. Group by type if possible.',
    icon: 'ClipboardList',
    outputMode: 'text'
  },
  {
    id: 'defect-detect',
    title: 'Product Defect',
    description: 'Find scratches or dents.',
    category: FeatureCategory.INDUSTRY,
    prompt: 'Inspect this product for visual defects like scratches, dents, or misalignments.',
    icon: 'ScanLine',
    outputMode: 'text'
  },
  {
    id: 'recycling',
    title: 'Recycling Sorter',
    description: 'Identify material type.',
    category: FeatureCategory.INDUSTRY,
    prompt: 'Identify the material of the object (plastic, glass, paper, metal) and how to recycle it.',
    icon: 'Recycle',
    outputMode: 'text'
  },
  {
    id: 'crop-health',
    title: 'Crop Health',
    description: 'Analyze agricultural crops.',
    category: FeatureCategory.INDUSTRY,
    prompt: 'Analyze the health of the crops in this field. Look for signs of drought, pests, or disease.',
    icon: 'Wheat',
    outputMode: 'text'
  },

  // --- FASHION & STYLE ---
  {
    id: 'fashion-analysis',
    title: 'Outfit Analyzer',
    description: 'Analyze clothing items and style.',
    category: FeatureCategory.FASHION,
    prompt: 'Analyze the outfit worn by the person(s). Identify clothing items, style (casual, formal), and color coordination.',
    icon: 'Shirt',
    outputMode: 'text'
  },
  {
    id: 'makeup-style',
    title: 'Makeup Analyzer',
    description: 'Analyze makeup style and technique.',
    category: FeatureCategory.FASHION,
    prompt: 'Analyze the makeup style in this portrait. Describe the techniques used (e.g. smokey eye, contouring).',
    icon: 'Brush',
    outputMode: 'text'
  },
  {
    id: 'sneaker-id',
    title: 'Sneaker Identifier',
    description: 'Identify sneaker model and brand.',
    category: FeatureCategory.FASHION,
    prompt: 'Identify the brand, model, and colorway of the sneakers in this image.',
    icon: 'Footprints',
    outputMode: 'text'
  },
  {
    id: 'beard-style',
    title: 'Beard & Hair',
    description: 'Analyze grooming style.',
    category: FeatureCategory.FASHION,
    prompt: 'Describe the hairstyle and beard style of the person.',
    icon: 'Scissors',
    outputMode: 'text'
  },

  // --- FITNESS ---
  {
    id: 'yoga-pose',
    title: 'Yoga Pose Corrector',
    description: 'Analyze yoga form.',
    category: FeatureCategory.FITNESS,
    prompt: 'Identify the yoga pose. Check the form and alignment. Suggest corrections if necessary.',
    icon: 'Activity',
    outputMode: 'text'
  },
  {
    id: 'gym-form',
    title: 'Gym Form Check',
    description: 'Analyze weightlifting form.',
    category: FeatureCategory.FITNESS,
    prompt: 'Analyze the weightlifting form in this image. Is the posture correct? What should be improved?',
    icon: 'Dumbbell',
    outputMode: 'text'
  },

  // --- CREATIVE ---
  {
    id: 'prompt-reverse',
    title: 'Prompt Reverse (Midjourney)',
    description: 'Generate the AI prompt for this image.',
    category: FeatureCategory.CREATIVE,
    prompt: 'Reverse engineer a high-fidelity text prompt that would generate this image in Midjourney v6. Include details on subject, lighting, camera gear, style, and aspect ratio.',
    icon: 'Wand2',
    outputMode: 'text'
  },
  {
    id: 'story-gen',
    title: 'Visual Storyteller',
    description: 'Write a story based on the image.',
    category: FeatureCategory.CREATIVE,
    prompt: 'Write a short creative story inspired by this image.',
    icon: 'Feather',
    outputMode: 'text'
  },
  {
    id: 'poem-gen',
    title: 'Image to Poem',
    description: 'Compose a poem about the scene.',
    category: FeatureCategory.CREATIVE,
    prompt: 'Write a poem that captures the mood and details of this image.',
    icon: 'Music',
    outputMode: 'text'
  },
  {
    id: 'social-post',
    title: 'Social Media Post',
    description: 'Generate viral captions and hashtags.',
    category: FeatureCategory.CREATIVE,
    prompt: 'Create 3 engaging social media posts (Instagram/Twitter) for this image, including hashtags.',
    icon: 'Hash',
    outputMode: 'text'
  },
  {
    id: 'song-recommend',
    title: 'Song Recommendation',
    description: 'Suggest music that fits the vibe.',
    category: FeatureCategory.CREATIVE,
    prompt: 'Recommend 3 songs that match the vibe and aesthetic of this image. Explain why.',
    icon: 'Headphones',
    outputMode: 'text'
  },
  {
    id: 'tattoo-design',
    title: 'Tattoo Concept',
    description: 'Analyze or suggest tattoo ideas.',
    category: FeatureCategory.CREATIVE,
    prompt: 'If this is a tattoo, analyze the style. If not, suggest a tattoo design inspired by this image.',
    icon: 'Pen',
    outputMode: 'text'
  },

  // --- FUN ---
  {
    id: 'movie-guesser',
    title: 'Movie Scene Guesser',
    description: 'Guess the movie from the scene.',
    category: FeatureCategory.FUN,
    prompt: 'If this is a movie scene, guess which movie it is from. If not, which movie does it resemble?',
    icon: 'Film',
    outputMode: 'text'
  },
  {
    id: 'meme-gen',
    title: 'Meme Generator',
    description: 'Create a funny caption.',
    category: FeatureCategory.FUN,
    prompt: 'Generate 3 funny, internet-style meme captions for this image.',
    icon: 'SmilePlus',
    outputMode: 'text'
  },
  {
    id: 'roast-my-pic',
    title: 'Roast My Pic',
    description: 'Funny critique of the image.',
    category: FeatureCategory.FUN,
    prompt: 'Give a lighthearted, funny "roast" of this image.',
    icon: 'Flame',
    outputMode: 'text'
  },
  {
    id: 'dream-interpret',
    title: 'Dream Interpreter',
    description: 'Interpret the image as a dream.',
    category: FeatureCategory.FUN,
    prompt: 'Pretend this image is a scene from a dream. Interpret its psychological meaning.',
    icon: 'Moon',
    outputMode: 'text'
  }
];