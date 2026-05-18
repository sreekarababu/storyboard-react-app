import { ChangeEvent, useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    google?: any;
  }
}

const ICON_MAP: Record<string, string> = {
  Film: 'fa-film',
  ImageIcon: 'fa-image',
  Download: 'fa-download',
  Settings: 'fa-gear',
  RefreshCw: 'fa-rotate',
  Wand2: 'fa-wand-magic-sparkles',
  Loader2: 'fa-spinner fa-spin',
  Camera: 'fa-camera',
  UserPlus: 'fa-user-plus',
  Upload: 'fa-upload',
  X: 'fa-xmark',
  Users: 'fa-users',
  Plus: 'fa-plus',
  Save: 'fa-floppy-disk',
  Undo2: 'fa-rotate-left',
  Trash2: 'fa-trash',
  FolderOpen: 'fa-folder-open',
  Cloud: 'fa-cloud',
  Images: 'fa-images',
  MapPin: 'fa-location-dot',
  File: 'fa-file-pdf',
  LayoutTemplate: 'fa-file-image',
  Eraser: 'fa-eraser',
};

const FRAMING_SHOTS = [
  'Extreme Wide Shot (EWS)',
  'Wide Shot (WS)',
  'Full Shot',
  'Medium Wide Shot',
  'Cowboy Shot',
  'Medium Shot (MS)',
  'Medium Close-Up (MCU)',
  'Close-Up (CU)',
  'Extreme Close-Up (ECU)',
  'Two Shot',
  'Three Shot',
  'Group Shot',
  'Insert Shot',
  'Cutaway Shot',
  'Over-The-Shoulder Shot (OTS)',
  'Point of View Shot (POV)',
];

const CAMERA_ANGLES = [
  'Eye-Level Shot',
  'Low Angle Shot',
  'High Angle Shot',
  "Bird’s Eye View",
  'Top Shot',
  'Dutch Angle',
  'Canted Angle',
  'Worm’s Eye View',
  'Shoulder Level Shot',
  'Hip Level Shot',
  'Knee Level Shot',
  'Ground Level Shot',
];

const CAMERA_MOVEMENTS = [
  'Static / None',
  'Pan Shot',
  'Tilt Shot',
  'Dolly Shot',
  'Tracking Shot',
  'Truck Shot',
  'Push-In Shot',
  'Pull-Out Shot',
  'Zoom In',
  'Zoom Out',
  'Crash Shot',
  'Arc Shot',
  'Crane Shot',
  'Jib Shot',
  'Steadicam Shot',
  'Handheld Shot',
  'Drone Shot',
  'Whip Pan',
  'Roll Shot',
  'Orbit Shot',
  'Slider Shot',
];

const SPECIALTY_SHOTS = [
  'None',
  'Hero Entry Shot',
  'Silhouette Shot',
  'Reflection Shot',
  'Mirror Shot',
  'Rack Focus Shot',
  'Split Diopter Shot',
  'Lens Flare Shot',
  'Slow Motion Shot',
  'Time-Lapse Shot',
  'Hyperlapse Shot',
  'Freeze Frame',
  'Bullet Time Shot',
  'Long Take',
  'One Shot',
  'Continuous Shot',
  '360 Degree Shot',
  'Hidden Cut Shot',
  'Macro Shot',
  'Deep Focus Shot',
  'Shallow Focus Shot',
];

const LIGHTING_STYLES = [
  'Cinematic Lighting',
  'Natural Daylight',
  'Soft Studio',
  'Silhouette',
  'Cyberpunk',
  'High Key',
  'Low Key',
  'Neon',
  'Golden Hour Lighting',
  'Harsh Sunlight',
  'Mood Lighting',
];

const TIME_OF_DAY = [
  'Day',
  'Night',
  'Golden Hour',
  'Morning',
  'Evening',
  'Twilight',
  'Midnight',
  'Dawn',
  'Dusk',
  'Unspecified',
];

const IMAGE_STYLES = [
  'Cinematic Realism',
  'Hyper Realistic',
  'Anime Style',
  'Graphic Novel',
  'Hollywood Film Look',
  'Indian Commercial Cinema',
  'Neo Noir',
  'Cyberpunk',
  'Vintage Film',
  'Black and White',
  'Watercolor Concept Art',
  '3D Pixar Style',
  'Dark Thriller',
  'Epic Fantasy',
  'Sci-Fi Concept Art',
  'Moody Drama',
];

const CINEMATIC_TONES = [
  'None / Default',
  'Neo-Noir / Cynical Urban Darkness',
  'Dreamlike / Surreal',
  'Hyper-Stylized Cool',
  'Whimsical / Storybook',
  'Slow Cinema / Meditative',
  'Existential / Philosophical',
  'Atmospheric Horror',
  'Grand Epic / Spectacle',
  'Mass Masala (Indian)',
  'Rustic Raw Realism (Indian)',
  'Urban Grit / Gangster Realism (Indian)',
  'Poetic Humanism (Indian)',
  'Romantic-Political Lyrical (Mani Ratnam Style)',
  'Spiritual / Philosophical Art Cinema',
  'Feel-Good Slice of Life',
  'Mythic / Devotional Grandeur',
];

const COLOR_PALETTES = [
  'None / Default',
  'Teal & Orange',
  'Desaturated Gray / Bleach Bypass',
  'Warm Golden Palette',
  'Cold Blue / Cyan Palette',
  'Neon Cyberpunk Palette',
  'Earthy Natural Palette',
  'High Saturation Pop Palette',
  'Green-Tinted Palette',
  'Monochrome / Limited Palette',
  'Pastel Palette',
  'Dark Contrast / Chiaroscuro',
  'Dusty Desert Palette',
  'Telugu/Tamil Mass Cinema',
  'Mani Ratnam Romantic Palette',
  'Malayalam Realist Palette',
];

const ARRI_LENSES = [
  'ARRI Signature Prime 12mm',
  'ARRI Signature Prime 18mm',
  'ARRI Signature Prime 21mm',
  'ARRI Signature Prime 35mm',
  'ARRI Signature Prime 47mm',
  'ARRI Signature Prime 75mm',
  'ARRI Signature Prime 125mm',
  'ARRI Master Prime 14mm',
  'ARRI Master Prime 27mm',
  'ARRI Master Prime 50mm',
  'ARRI Master Prime 100mm',
  'ARRI Master Prime 150mm',
  'ARRI Master Anamorphic 35mm',
  'ARRI Master Anamorphic 50mm',
  'ARRI Master Anamorphic 75mm',
  'ARRI Master Anamorphic 135mm',
];

type InlineImage = {
  url: string;
  data: string;
  mimeType: string;
};

type Shot = {
  id: number;
  order: number;
  type: string;
  duration: string;
  prompt: string;
  script_snippet: string;
  style: string;
  tone: string;
  palette: string;
  lens: string;
  cameraAngle: string;
  cameraMovement: string;
  specialtyShot: string;
  lighting: string;
  timeOfDay: string;
  locationId: number | null;
};

type Scene = {
  id: number;
  title: string;
  description: string;
  locationIds: number[];
  shots: Shot[];
  _extractedLocations?: string[];
};

type Character = {
  id: number;
  name: string;
  gender?: string;
  age?: string;
  description?: string;
  images?: InlineImage[];
};

type Location = {
  id: number;
  name: string;
  description: string;
  image?: InlineImage;
};

type ExtractedScene = {
  title: string;
  description: string;
  locations: { name: string; description: string }[];
  shots: Partial<Shot>[];
};

const extractScenesAndLocations = (text: string): ExtractedScene[] => {
  const sceneRegex = /^(INT(?:\. |\b)|EXT(?:\. |\b)|INT\/EXT(?:\. |\b)|EXT\/INT(?:\. |\b))/i;
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const scenes: { title: string; lines: string[] }[] = [];
  let currentScene: { title: string; lines: string[] } | null = null;

  lines.forEach((line) => {
    if (sceneRegex.test(line) || /^SCENE\s+\d+/i.test(line)) {
      if (currentScene) scenes.push(currentScene);
      currentScene = { title: line, lines: [] };
    } else if (currentScene) {
      currentScene.lines.push(line);
    } else {
      currentScene = { title: 'SCENE 1', lines: [line] };
    }
  });

  if (currentScene) scenes.push(currentScene);

  return scenes.map((scene) => {
    const locationMatch = scene.title.match(/(?:INT|EXT|INT\/EXT|EXT\/INT)\s+([^\-\n]+)/i);
    const locationName = locationMatch ? locationMatch[1].trim() : 'Unknown Location';
    const description = scene.lines.join(' ');
    return {
      title: scene.title,
      description: description || 'Scene description unavailable.',
      locations: [{ name: locationName, description: description || locationName }],
      shots: [
        {
          type: 'Wide Shot (WS)',
          duration: '5s',
          prompt: description || `A cinematic capture of ${scene.title}.`,
          script_snippet: scene.lines.slice(0, 2).join(' '),
          style: 'Cinematic Realism',
          tone: 'None / Default',
          palette: 'None / Default',
          lens: '35mm',
          cameraAngle: 'Eye-Level Shot',
          cameraMovement: 'Static / None',
          specialtyShot: 'None',
          lighting: 'Cinematic Lighting',
          timeOfDay: 'Day',
          locationId: null,
        },
      ],
    };
  });
};

type ImageMap = Record<string, string>;

type CollageMap = Record<number, string | string[]>;

const INITIAL_SCENES: Scene[] = [];

const Icon = ({ name, className }: { name: string; className?: string }) => {
  return <i className={`fa-solid ${ICON_MAP[name] || 'fa-circle'} ${className || ''}`}></i>;
};

const ShotOrderInput = ({ shot, sceneId, updateShotOrder }: { shot: Shot; sceneId: number; updateShotOrder: (sceneId: number, shotId: number, value: number) => void }) => {
  const [val, setVal] = useState<number>(shot.order ?? shot.id);

  useEffect(() => {
    setVal(shot.order ?? shot.id);
  }, [shot.order, shot.id]);

  const handleCommit = () => {
    updateShotOrder(sceneId, shot.id, val);
  };

  return (
    <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden px-1 cursor-text transition-colors focus-within:border-zinc-600" title="Edit to rearrange shot order">
      <span className="text-zinc-500 text-[10px] font-bold pl-2 pr-1">SHOT</span>
      <input
        type="number"
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        onBlur={handleCommit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
        className="w-12 bg-transparent text-zinc-300 py-1 text-xs font-bold focus:outline-none text-center"
        step="any"
      />
    </div>
  );
};

function App() {
  const [script, setScript] = useState('');
  const [parsedScenes, setParsedScenes] = useState<Scene[]>(INITIAL_SCENES);
  const parsedScenesRef = useRef<Scene[]>(INITIAL_SCENES);

  const [selectedScene, setSelectedScene] = useState<number | null>(null);
  const [aiStatus, setAiStatus] = useState('Ready');

  const [generatedImages, setGeneratedImages] = useState<ImageMap>({});
  const generatedImagesRef = useRef<ImageMap>({});

  const [generatedCollages, setGeneratedCollages] = useState<CollageMap>({});
  const [selectedStyle, setSelectedStyle] = useState('Cinematic Realism');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [selectedTone, setSelectedTone] = useState('None / Default');
  const [selectedPalette, setSelectedPalette] = useState('None / Default');

  const [generatingIds, setGeneratingIds] = useState<Set<string>>(new Set());
  const generatingIdsRef = useRef<Set<string>>(new Set());

  const [editPrompts, setEditPrompts] = useState<Record<string, string>>({});
  const [characters, setCharacters] = useState<Character[]>([]);
  const [newCharName, setNewCharName] = useState('');
  const [newCharGender, setNewCharGender] = useState('');
  const [newCharAge, setNewCharAge] = useState('');
  const [newCharDescription, setNewCharDescription] = useState('');
  const [newCharImage, setNewCharImage] = useState<InlineImage | null>(null);

  const [locations, setLocations] = useState<Location[]>([]);
  const [newLocationName, setNewLocationName] = useState('');
  const [newLocationImage, setNewLocationImage] = useState<InlineImage | null>(null);
  const [locationEditPrompts, setLocationEditPrompts] = useState<Record<number, string>>({});
  const [editingLocationId, setEditingLocationId] = useState<number | null>(null);

  const [history, setHistory] = useState<Scene[][]>([]);
  const [projectName, setProjectName] = useState('My Project');
  const [alertMessage, setAlertMessage] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [googleUser, setGoogleUser] = useState<{ name: string; email: string; picture?: string } | null>(null);
  const [googleCredential, setGoogleCredential] = useState<string | null>(null);
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    parsedScenesRef.current = parsedScenes;
  }, [parsedScenes]);

  useEffect(() => {
    generatedImagesRef.current = generatedImages;
  }, [generatedImages]);

  useEffect(() => {
    generatingIdsRef.current = generatingIds;
  }, [generatingIds]);

  const getGoogleGenHeaders = () => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (googleCredential) {
      headers.Authorization = `Bearer ${googleCredential}`;
    }
    return headers;
  };

  const getGoogleGenUrl = (endpoint: string) => {
    if (googleCredential) {
      return endpoint;
    }
    const key = import.meta.env.VITE_GOOGLE_API_KEY ?? '';
    return key ? `${endpoint}?key=${key}` : endpoint;
  };

  const getStoryGenerationUrl = () => {
    if (googleCredential || import.meta.env.VITE_GOOGLE_API_KEY) {
      return getGoogleGenUrl('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-preview:generateContent');
    }
    return 'https://api.openai.com/v1/chat/completions';
  };

  const getImageGenerationUrl = () => {
    if (googleCredential || import.meta.env.VITE_GOOGLE_API_KEY) {
      return getGoogleGenUrl('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent');
    }
    return 'https://api.openai.com/v1/images/generations';
  };

  const getTextGenerationHeaders = () => {
    if (googleCredential || import.meta.env.VITE_GOOGLE_API_KEY) {
      return getGoogleGenHeaders();
    }
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY ?? ''}`,
    };
  };

  const getImageGenerationHeaders = () => {
    if (googleCredential || import.meta.env.VITE_GOOGLE_API_KEY) {
      return getGoogleGenHeaders();
    }
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY ?? ''}`,
    };
  };

  const parseJwt = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
          .join(''),
      );
      return JSON.parse(jsonPayload);
    } catch (err) {
      return null;
    }
  };

  const handleGoogleCredentialResponse = (response: { credential: string }) => {
    const payload = parseJwt(response.credential);
    if (payload) {
      setGoogleUser({ name: payload.name || 'Google User', email: payload.email || 'unknown', picture: payload.picture });
      setGoogleCredential(response.credential);
      setAiStatus('Signed in with Google.');
    }
  };

  const handleGoogleLogout = () => {
    setGoogleUser(null);
    setGoogleCredential(null);
    if (window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect();
    }
    setAiStatus('Logged out from Google.');
  };

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';
    if (!clientId) return;

    const initializeGoogle = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleGoogleCredentialResponse,
        ux_mode: 'popup',
      });
      if (googleButtonRef.current) {
        window.google.accounts.id.renderButton(googleButtonRef.current, {
          theme: 'filled_black',
          size: 'large',
          type: 'standard',
          shape: 'pill',
          text: 'signin_with',
        });
      }
      window.google.accounts.id.prompt();
    };

    if (window.google?.accounts?.id) {
      initializeGoogle();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initializeGoogle;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const parseAIJson = (text: string) => {
    let cleanText = text.replace(/```(?:json)?\n?/gi, '').replace(/```/gi, '').trim();
    try {
      return JSON.parse(cleanText);
    } catch (err) {
      const firstBrace = cleanText.indexOf('{');
      const firstBracket = cleanText.indexOf('[');
      let startIdx = -1;
      let isArray = false;

      if (firstBrace !== -1 && firstBracket !== -1) {
        startIdx = Math.min(firstBrace, firstBracket);
        isArray = startIdx === firstBracket;
      } else if (firstBrace !== -1) {
        startIdx = firstBrace;
      } else if (firstBracket !== -1) {
        startIdx = firstBracket;
        isArray = true;
      }

      if (startIdx !== -1) {
        const openChar = isArray ? '[' : '{';
        const closeChar = isArray ? ']' : '}';
        let depth = 0;
        let inString = false;
        let escape = false;
        let endIdx = -1;

        for (let i = startIdx; i < cleanText.length; i += 1) {
          const char = cleanText[i];
          if (inString) {
            if (escape) escape = false;
            else if (char === '\\') escape = true;
            else if (char === '"') inString = false;
          } else {
            if (char === '"') inString = true;
            else if (char === openChar) depth += 1;
            else if (char === closeChar) {
              depth -= 1;
              if (depth === 0) {
                endIdx = i;
                break;
              }
            }
          }
        }

        if (endIdx !== -1) {
          const extracted = cleanText.substring(startIdx, endIdx + 1);
          return JSON.parse(extracted);
        }
      }
      throw err;
    }
  };

  const updateScenesWithHistory = (updater: ((prev: Scene[]) => Scene[]) | Scene[]) => {
    setParsedScenes((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      parsedScenesRef.current = next;
      setHistory((h) => [...h, prev].slice(-20));
      return next;
    });
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previousState = history[history.length - 1];
    setParsedScenes(previousState);
    parsedScenesRef.current = previousState;
    setHistory((prev) => prev.slice(0, -1));
    setAiStatus('Undo successful');
  };

  const handleReset = () => {
    setHistory((h) => [...h, parsedScenes]);
    setScript('');
    setParsedScenes([]);
    parsedScenesRef.current = [];
    setSelectedScene(null);
    setGeneratedImages({});
    generatedImagesRef.current = {};
    setGeneratedCollages({});
    setCharacters([]);
    setLocations([]);
    setProjectName('My Project');
    setAiStatus('Workspace reset to blank state');
  };

  const handleClearScript = () => {
    setScript('');
    setAiStatus('Script workspace cleared. Ready for new input.');
  };

  const handleExportProject = () => {
    try {
      const projectData = {
        parsedScenes,
        generatedImages,
        generatedCollages,
        characters,
        locations,
        script,
        selectedStyle,
        aspectRatio,
        selectedTone,
        selectedPalette,
        projectName,
      };
      const jsonStr = JSON.stringify(projectData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.style.display = 'none';
      anchor.href = url;
      anchor.download = `${projectName.replace(/[^a-z0-9]/gi, '_')}_backup.json`;
      document.body.appendChild(anchor);
      anchor.click();
      setTimeout(() => {
        anchor.remove();
        window.URL.revokeObjectURL(url);
      }, 100);
      setAiStatus('Project saved locally!');
    } catch (err) {
      setAiStatus('Failed to save project locally.');
    }
  };

  const handleImportProject = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.parsedScenes) {
          const migratedScenes = (data.parsedScenes as any[]).map((s) => ({
            ...s,
            locationIds: s.locationIds || (s.locationId ? [s.locationId] : []),
          })) as Scene[];
          setParsedScenes(migratedScenes);
          parsedScenesRef.current = migratedScenes;
        }
        if (data.generatedImages) {
          setGeneratedImages(data.generatedImages);
          generatedImagesRef.current = data.generatedImages;
        }
        if (data.generatedCollages) setGeneratedCollages(data.generatedCollages);
        if (data.characters) setCharacters(data.characters);
        if (data.locations) setLocations(data.locations);
        if (data.script) setScript(data.script);
        if (data.selectedStyle) setSelectedStyle(data.selectedStyle);
        if (data.aspectRatio) setAspectRatio(data.aspectRatio);
        if (data.selectedTone) setSelectedTone(data.selectedTone);
        if (data.selectedPalette) setSelectedPalette(data.selectedPalette);
        if (data.projectName) setProjectName(data.projectName);
        if (Array.isArray(data.parsedScenes) && data.parsedScenes.length > 0) {
          setSelectedScene(data.parsedScenes[0].id);
        }
        setAiStatus('Project imported successfully!');
      } catch (error) {
        setAiStatus('Failed to parse project file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const getCharactersForShot = (shot: Shot, allCharacters: Character[]) => {
    const safePrompt = shot.prompt || '';
    const snippetText = shot.script_snippet || '';
    return allCharacters.filter((char) => {
      if (!char.name) return false;
      const targetText = `${safePrompt} ${snippetText}`.toLowerCase();
      const nameParts = char.name.toLowerCase().split(/\s+/);
      return nameParts.some((part) => part.length > 2 && targetText.includes(part));
    });
  };

  const getCharactersForShotString = (shot: Shot, allCharacters: Character[]) => {
    const chars = getCharactersForShot(shot, allCharacters);
    return chars.length > 0 ? chars.map((c) => c.name).join(', ') : 'None identified';
  };

  const handleSaveToDrive = () => {
    setAiStatus('Drive API config required.');
    setTimeout(() => {
      setAlertMessage('To fully enable Save to Drive, configure a GOOGLE_CLIENT_ID in your source code.');
    }, 1500);
  };

  const extractTextFromPDF = async (file: File) => {
    const windowAny = window as any;
    if (!windowAny.pdfjsLib) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js';
        script.onload = () => {
          windowAny.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
          resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await windowAny.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i += 1) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      fullText += textContent.items.map((item: any) => item.str).join(' ') + '\n\n';
    }
    return fullText;
  };

  const handleScriptUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAiStatus(`Loading ${file.name}...`);
    try {
      let text = '';
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        text = await extractTextFromPDF(file);
      } else {
        text = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            const result = event.target?.result;
            resolve(typeof result === 'string' ? result : '');
          };
          reader.onerror = reject;
          reader.readAsText(file);
        });
      }
      setScript(text);
      setAiStatus(`Loaded script: ${file.name}.`);
    } catch (err) {
      console.error('Error loading file:', err);
      setAiStatus(`Failed to load ${file.name}`);
    }
    e.target.value = '';
  };

  const handleDownloadSingleImage = (dataUrl: string, filename: string) => {
    if (!dataUrl) return;
    fetch(dataUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        }, 100);
      })
      .catch((err) => {
        console.error('Download failed:', err);
        setAlertMessage('Failed to download image. Please try again.');
      });
  };

  const handleDownloadAllImages = async () => {
    if (Object.keys(generatedImages).length === 0) {
      setAiStatus('No images generated yet.');
      return;
    }
    setAiStatus('Packaging images into ZIP...');
    try {
      const windowAny = window as any;
      if (!windowAny.JSZip) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
      const zip = new windowAny.JSZip();
      let imageCount = 0;

      for (const loc of locations) {
        if (loc.image && loc.image.url) {
          const match = loc.image.url.match(/data:image\/(.*?);base64,(.*)/);
          if (match) {
            const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
            const data = match[2];
            const fileName = `Locations/${loc.name.replace(/[^a-z0-9]/gi, '_')}.${ext}`;
            zip.file(fileName, data, { base64: true });
            imageCount++;
          }
        }
      }

      for (const scene of parsedScenes) {
        const sortedShotsForZIP = [...scene.shots].sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
        for (const shot of sortedShotsForZIP) {
          const frameId = `${scene.id}-${shot.id}`;
          const base64Img = generatedImages[frameId];
          if (base64Img) {
            const match = base64Img.match(/data:image\/(.*?);base64,(.*)/);
            if (match) {
              const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
              const data = match[2];
              const fileName = `Scene_${scene.id}_Shot_${shot.order ?? shot.id}.${ext}`;
              zip.file(fileName, data, { base64: true });
              imageCount++;
            }
          }
        }
        const collages = generatedCollages[scene.id];
        if (collages) {
          const collageArray = Array.isArray(collages) ? collages : [collages];
          collageArray.forEach((collageImg, idx) => {
            const match = collageImg.match(/data:image\/(.*?);base64,(.*)/);
            if (match) {
              const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
              const data = match[2];
              const fileName = `Scene_${scene.id}_Collage_${idx + 1}.${ext}`;
              zip.file(fileName, data, { base64: true });
              imageCount++;
            }
          });
        }
      }
      if (imageCount === 0) {
        setAiStatus('No images found in the current scenes.');
        return;
      }
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${projectName.replace(/[^a-z0-9]/gi, '_')}_Images.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setAiStatus(`Successfully downloaded ${imageCount} images!`);
    } catch (err) {
      console.error('ZIP Generation failed:', err);
      setAiStatus('Failed to create ZIP file.');
    }
  };

  const handleExportPDF = async () => {
    await handleExportProductionBoards();
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const data = reader.result as string;
        setNewCharImage({ url: URL.createObjectURL(file), data: data.split(',')[1], mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLocationImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const data = reader.result as string;
        setNewLocationImage({ url: URL.createObjectURL(file), data: data.split(',')[1], mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCharacter = () => {
    const cleanName = newCharName.trim();
    if (!cleanName) return;
    setCharacters((prev) => {
      const existing = prev.find((c) => c.name.toLowerCase() === cleanName.toLowerCase());
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? {
                ...c,
                gender: newCharGender || c.gender,
                age: newCharAge || c.age,
                description: newCharDescription || c.description,
                images: newCharImage ? [...(c.images || []), newCharImage] : c.images,
              }
            : c,
        );
      }
      return [
        ...prev,
        {
          id: Date.now(),
          name: cleanName,
          gender: newCharGender,
          age: newCharAge,
          description: newCharDescription,
          images: newCharImage ? [newCharImage] : [],
        },
      ];
    });
    setNewCharName('');
    setNewCharGender('');
    setNewCharAge('');
    setNewCharDescription('');
    setNewCharImage(null);
  };

  const handleAddLocation = () => {
    const cleanName = newLocationName.trim();
    if (!cleanName) return;
    setLocations((prev) => {
      if (prev.some((l) => l.name.toLowerCase() === cleanName.toLowerCase())) return prev;
      return [...prev, { id: Date.now(), name: cleanName, description: '', image: newLocationImage || undefined }];
    });
    setNewLocationName('');
    setNewLocationImage(null);
  };

  const updateLocationDescription = (id: number, desc: string) => {
    setLocations((prev) => prev.map((loc) => (loc.id === id ? { ...loc, description: desc } : loc)));
  };

  const updateCharacterInfo = (id: number, field: keyof Character, value: string) => {
    setCharacters((prev) => prev.map((char) => (char.id === id ? { ...char, [field]: value } : char)));
  };

  const handleUpdateCharacterImage = (id: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const data = reader.result as string;
      setCharacters((prev) =>
        prev.map((char) =>
          char.id === id
            ? {
                ...char,
                images: [...(char.images || []), { url: URL.createObjectURL(file), data: data.split(',')[1], mimeType: file.type }],
              }
            : char,
        ),
      );
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveCharacterImage = (charId: number, imageIndex: number) => {
    setCharacters((prev) =>
      prev.map((char) =>
        char.id === charId
          ? {
              ...char,
              images: char.images?.filter((_, index) => index !== imageIndex) ?? [],
            }
          : char,
      ),
    );
  };

  const handleUpdateLocationImage = (id: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const data = reader.result as string;
      setLocations((prev) => prev.map((loc) => (loc.id === id ? { ...loc, image: { url: URL.createObjectURL(file), data: data.split(',')[1], mimeType: file.type } } : loc)));
    };
    reader.readAsDataURL(file);
  };

  const removeCharacter = (id: number) => setCharacters((prev) => prev.filter((char) => char.id !== id));
  const removeLocation = (id: number) => setLocations((prev) => prev.filter((loc) => loc.id !== id));

  const handleRemoveScene = (sceneId: number) => {
    updateScenesWithHistory((prev) => prev.filter((scene) => scene.id !== sceneId));
    if (selectedScene === sceneId) {
      const remaining = parsedScenesRef.current.filter((scene) => scene.id !== sceneId);
      setSelectedScene(remaining.length > 0 ? remaining[0].id : null);
    }
    setGeneratedImages((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        if (key.startsWith(`${sceneId}-`)) delete next[key];
      });
      return next;
    });
    setGeneratedCollages((prev) => {
      const next = { ...prev };
      delete next[sceneId];
      return next;
    });
    setAiStatus('Scene deleted.');
  };

  const updateShotOrder = (sceneId: number, shotId: number, value: number) => {
    updateScenesWithHistory((prev) =>
      prev.map((scene) =>
        scene.id !== sceneId
          ? scene
          : {
              ...scene,
              shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, order: value } : shot)),
            },
      ),
    );
  };

  const addNewScene = () => {
    const newId = parsedScenes.length > 0 ? Math.max(...parsedScenes.map((s) => s.id)) + 1 : 1;
    const newScene: Scene = {
      id: newId,
      title: `SCENE ${newId} - EXT. LOCATION - DAY`,
      description: 'Brief description...',
      locationIds: [],
      shots: [
        {
          id: 1,
          order: 1,
          type: 'Wide Shot (WS)',
          duration: '5s',
          prompt: 'Detailed prompt...',
          script_snippet: '',
          style: '',
          tone: '',
          palette: '',
          lens: '',
          cameraAngle: 'Eye-Level Shot',
          cameraMovement: 'Static / None',
          specialtyShot: 'None',
          lighting: 'Cinematic Lighting',
          timeOfDay: 'Day',
          locationId: null,
        },
      ],
    };
    updateScenesWithHistory((prev) => [...prev, newScene]);
    setSelectedScene(newId);
    setAiStatus('New manual scene added');
  };

  const addNewShot = (sceneId: number) => {
    updateScenesWithHistory((prev) =>
      prev.map((scene) => {
        if (scene.id !== sceneId) return scene;
        const newShotId = scene.shots.length > 0 ? Math.max(...scene.shots.map((shot) => shot.id)) + 1 : 1;
        const newOrder = scene.shots.length > 0 ? Math.max(...scene.shots.map((shot) => shot.order)) + 1 : 1;
        return {
          ...scene,
          shots: [
            ...scene.shots,
            {
              id: newShotId,
              order: newOrder,
              type: 'Medium Shot (MS)',
              duration: '3s',
              prompt: 'New shot...',
              script_snippet: '',
              style: '',
              tone: '',
              palette: '',
              lens: '',
              cameraAngle: 'Eye-Level Shot',
              cameraMovement: 'Static / None',
              specialtyShot: 'None',
              lighting: 'Cinematic Lighting',
              timeOfDay: 'Day',
              locationId: null,
            },
          ],
        };
      }),
    );
  };

  const removeShot = (sceneId: number, shotId: number) => {
    updateScenesWithHistory((prev) =>
      prev.map((scene) =>
        scene.id !== sceneId
          ? scene
          : {
              ...scene,
              shots: scene.shots.filter((shot) => shot.id !== shotId),
            },
      ),
    );
    const frameId = `${sceneId}-${shotId}`;
    setGeneratedImages((prev) => {
      const next = { ...prev };
      delete next[frameId];
      return next;
    });
    setEditPrompts((prev) => {
      const next = { ...prev };
      delete next[frameId];
      return next;
    });
  };

  const extractScenes = async (textToParse?: string) => {
    const sceneText = textToParse ?? script;
    if (!sceneText.trim()) {
      setAiStatus('Please paste a script first.');
      return;
    }
    setAiStatus('Extracting scenes...');

    const extracted = extractScenesAndLocations(sceneText);
    const newLocations: Location[] = [];
    const locationLookup: Record<string, number> = {};
    let nextLocationId = locations.length > 0 ? Math.max(...locations.map((loc) => loc.id)) + 1 : 1;

    locations.forEach((loc) => {
      locationLookup[loc.name.toLowerCase().trim()] = loc.id;
    });

    const updatedScenes = extracted.map((scene, sceneIndex) => {
      const locIds: number[] = [];
      const extractedLocationIds: string[] = [];

      scene.locations.forEach((loc) => {
        const key = loc.name.toLowerCase().trim();
        if (!locationLookup[key]) {
          locationLookup[key] = nextLocationId++;
          newLocations.push({
            id: locationLookup[key],
            name: loc.name,
            description: loc.description,
            image: undefined,
          });
        }
        locIds.push(locationLookup[key]);
        extractedLocationIds.push(loc.name);
      });

      return {
        id: sceneIndex + 1,
        title: scene.title,
        description: scene.description,
        locationIds: locIds,
        shots: scene.shots.map((shot, shotIndex) => ({
          id: shotIndex + 1,
          order: shotIndex + 1,
          type: shot.type || 'Wide Shot (WS)',
          duration: shot.duration || '5s',
          prompt: shot.prompt || '',
          script_snippet: shot.script_snippet || '',
          style: shot.style || '',
          tone: shot.tone || '',
          palette: shot.palette || '',
          lens: shot.lens || '',
          cameraAngle: shot.cameraAngle || 'Eye-Level Shot',
          cameraMovement: shot.cameraMovement || 'Static / None',
          specialtyShot: shot.specialtyShot || 'None',
          lighting: shot.lighting || 'Cinematic Lighting',
          timeOfDay: shot.timeOfDay || 'Day',
          locationId: shot.locationId ?? null,
        })),
        _extractedLocations: extractedLocationIds,
      };
    });

    setLocations((prev) => [...prev, ...newLocations]);
    setParsedScenes(updatedScenes);
    parsedScenesRef.current = updatedScenes;
    setSelectedScene(updatedScenes.length > 0 ? updatedScenes[0].id : null);
    setAiStatus('Script successfully parsed into scenes.');
  };

  const generateStoryboardShots = async (sceneId: number) => {
    const scene = parsedScenesRef.current.find((s) => s.id === sceneId);
    if (!scene) {
      setAiStatus('Scene not found.');
      return;
    }
    setAiStatus(`Creating storyboard shots for ${scene.title}...`);

    const existingLocations = scene.locationIds.map((locId) => locations.find((loc) => loc.id === locId));
    const locationSummary = existingLocations
      .filter(Boolean)
      .map((loc) => `${loc?.name}: ${loc?.description}`)
      .join('\n') || 'No location details provided.';

    const prompt = `Create 4 cinematic storyboard shots for the scene titled "${scene.title}". \
Scene description: ${scene.description} \
Locations: ${locationSummary} \n\nReturn JSON in the format: [{"type":"Wide Shot (WS)","duration":"5s","prompt":"...","script_snippet":"...","style":"...","tone":"...","palette":"...","lens":"...","cameraAngle":"...","cameraMovement":"...","specialtyShot":"...","lighting":"...","timeOfDay":"Day","locationId":null}]`;

    try {
      const url = getStoryGenerationUrl();
      let response;
      if (url.includes('api.openai.com')) {
        response = await fetch(url, {
          method: 'POST',
          headers: getTextGenerationHeaders(),
          body: JSON.stringify({ model: 'gpt-4.1-mini', messages: [{ role: 'user', content: prompt }] }),
        });
      } else {
        const payload = {
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['TEXT'] },
        };
        response = await fetch(url, {
          method: 'POST',
          headers: getTextGenerationHeaders(),
          body: JSON.stringify(payload),
        });
      }

      const data = await response.json();
      const text = data.choices?.[0]?.message?.content || data.output?.[0]?.content?.text || data.candidates?.[0]?.content?.parts?.find((p: any) => p.text)?.text || '';
      const parsedShots = JSON.parse(text);
      updateScenesWithHistory((prev) =>
        prev.map((s) => (s.id !== sceneId ? s : { ...s, shots: parsedShots.map((shot: any, idx: number) => ({ id: idx + 1, order: idx + 1, ...shot })) })),
      );
      setAiStatus('Storyboard shots generated.');
    } catch (err) {
      console.error('Storyboard generation failed:', err);
      setAiStatus('Failed to generate storyboard shots.');
    }
  };

  const handleAutomateAll = async () => {
    for (const scene of parsedScenesRef.current) {
      await generateStoryboardShots(scene.id);
      await generateAllSceneImages(scene.id);
    }
    setAiStatus('Automation complete.');
  };

  const generateAIImage = async (sceneId: number, shotId: number, shotData: Shot) => {
    const scene = parsedScenesRef.current.find((s) => s.id === sceneId);
    if (!scene) {
      setAiStatus('Scene not found.');
      return;
    }
    const frameId = `${sceneId}-${shotId}`;
    if (generatingIdsRef.current.has(frameId)) return;
    generatingIdsRef.current.add(frameId);
    setGeneratingIds(new Set(generatingIdsRef.current));

    try {
      setAiStatus(`Generating image for ${scene.title} / ${shotData.type}...`);

      const sceneLocations = locations.filter((loc) => scene.locationIds.includes(loc.id));
      const envText = sceneLocations.length > 0 ? sceneLocations.map((loc) => loc.description).join(' ') : 'No location details available.';

      const existingContinuityImage = sceneLocations.find((loc) => loc.image)?.image?.url;
      let continuityData: { text: string; inlineData?: { mimeType: string; data: string } }[] = [
        { text: 'Create a cinematic frame with the following details:' },
        { text: shotData.prompt || shotData.script_snippet || 'Generate a cinematic shot.' },
        { text: `Location details: ${envText}` },
      ];

      if (existingContinuityImage) {
        const match = existingContinuityImage.match(/data:(image\/.*?);base64,(.*)/);
        if (match) {
          continuityData.push({ text: 'SCENE CONTINUITY REFERENCE: Use the attached image for style and wardrobe continuity only. Do not reuse camera angle or action.', inlineData: { mimeType: match[1], data: match[2] } });
        }
      }

      const fullPrompt = `${shotData.prompt || shotData.script_snippet || ''}\nStyle: ${shotData.style || 'Cinematic'}\nTone: ${shotData.tone || 'Dramatic'}\nPalette: ${shotData.palette || 'Rich film tones'}\nLens: ${shotData.lens || '35mm'}\nCamera Angle: ${shotData.cameraAngle}\nMovement: ${shotData.cameraMovement}\nLighting: ${shotData.lighting}\nTime of Day: ${shotData.timeOfDay}`;

      const payload = {
        contents: [{ role: 'user', parts: continuityData.concat([{ text: fullPrompt }]) }],
        generationConfig: {
          responseModalities: ['IMAGE'],
          imageConfig: { aspectRatio: '16:9' },
        },
      };
      const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent';
      const apiUrl = getGoogleGenUrl(endpoint);
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: getGoogleGenHeaders(),
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const err = await response.json();
        console.error('Image Generation API Error:', err);
        throw new Error(err.error?.message || 'API error');
      }

      const result = await response.json();
      const part = result?.candidates?.[0]?.content?.parts?.find((p: any) => p.inlineData);
      if (part && part.inlineData) {
        const imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        generatedImagesRef.current[frameId] = imageUrl;
        setGeneratedImages((prev) => ({ ...prev, [frameId]: imageUrl }));
        setAiStatus(`Generated image for ${scene.title} successfully.`);
      } else {
        console.warn('API Response did not contain an image.', result);
        let errorMessage = 'No image returned by AI. Prompt might be too complex or blocked by safety filters.';
        if (result.promptFeedback?.blockReason) {
          errorMessage = `Blocked by safety filter: ${result.promptFeedback.blockReason}`;
        }
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      console.error('Image generation error:', error);
      setAiStatus(`Image generation failed: ${error.message || 'Check console.'}`);
    } finally {
      generatingIdsRef.current.delete(frameId);
      setGeneratingIds(new Set(generatingIdsRef.current));
    }
  };

  const generateAllSceneImages = async (sceneId: number) => {
    const scene = parsedScenesRef.current.find((s) => s.id === sceneId);
    if (!scene) return;
    setAiStatus(`Generating all images for ${scene.title}...`);
    for (const shot of scene.shots) {
      const frameId = `${sceneId}-${shot.id}`;
      if (!generatedImagesRef.current[frameId] && !generatingIdsRef.current.has(frameId)) {
        await generateAIImage(sceneId, shot.id, shot);
      }
    }
    setAiStatus(`Finished generating images for ${scene.title}`);
  };

  const generateCharacterPortrait = async (id: number, name: string, gender?: string, age?: string, description?: string) => {
    setAiStatus(`Generating portrait for ${name}...`);
    try {
      const prompt = `Create a cinematic character portrait for ${name}. Gender: ${gender || 'unknown'}. Age: ${age || 'unspecified'}. Description: ${description || 'No description provided.'}.`;
      const url = getImageGenerationUrl();
      const isGoogleRequest = !url.includes('api.openai.com');
      const body = isGoogleRequest
        ? {
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              responseModalities: ['IMAGE'],
              imageConfig: { aspectRatio: '1:1' },
            },
          }
        : { prompt, n: 1, size: '512x512' };
      const response = await fetch(url, {
        method: 'POST',
        headers: getImageGenerationHeaders(),
        body: JSON.stringify(body),
      });
      const data = await response.json();
      const isGoogleResponse = !getImageGenerationUrl().includes('api.openai.com');
      const imageUrl = isGoogleResponse
        ? data.candidates?.[0]?.content?.parts?.find((p: any) => p.inlineData)?.inlineData
          ? `data:${data.candidates[0].content.parts.find((p: any) => p.inlineData).inlineData.mimeType};base64,${data.candidates[0].content.parts.find((p: any) => p.inlineData).inlineData.data}`
          : null
        : data.data?.[0]?.b64_json
        ? `data:image/png;base64,${data.data[0].b64_json}`
        : null;
      if (imageUrl) {
        setCharacters((prev) => prev.map((char) => (char.id === id ? { ...char, images: [...(char.images || []), { url: imageUrl, data: imageUrl.split(',')[1], mimeType: imageUrl.split(':')[1].split(';')[0] }] } : char)));
        setAiStatus(`Portrait for ${name} generated.`);
      } else {
        throw new Error('No image data returned.');
      }
    } catch (err) {
      console.error('Character generation failed:', err);
      setAiStatus('Character portrait generation failed.');
    }
  };

  const generateLocationImage = async (id: number, name: string, description?: string) => {
    setAiStatus(`Generating location image for ${name}...`);
    try {
      const prompt = `Create a cinematic background image for location ${name}. Description: ${description || 'No description provided.'}.`;
      const url = getImageGenerationUrl();
      const isGoogleRequest = !url.includes('api.openai.com');
      const body = isGoogleRequest
        ? {
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              responseModalities: ['IMAGE'],
              imageConfig: { aspectRatio: '1:1' },
            },
          }
        : { prompt, n: 1, size: '1024x1024' };
      const response = await fetch(url, {
        method: 'POST',
        headers: getImageGenerationHeaders(),
        body: JSON.stringify(body),
      });
      const data = await response.json();
      const isGoogleResponse = !getImageGenerationUrl().includes('api.openai.com');
      const imageUrl = isGoogleResponse
        ? data.candidates?.[0]?.content?.parts?.find((p: any) => p.inlineData)
          ? `data:${data.candidates[0].content.parts.find((p: any) => p.inlineData).inlineData.mimeType};base64,${data.candidates[0].content.parts.find((p: any) => p.inlineData).inlineData.data}`
          : null
        : data.data?.[0]?.b64_json
        ? `data:image/png;base64,${data.data[0].b64_json}`
        : null;
      if (imageUrl) {
        setLocations((prev) => prev.map((loc) => (loc.id === id ? { ...loc, image: { url: imageUrl, data: imageUrl.split(',')[1], mimeType: imageUrl.split(':')[1].split(';')[0] } } : loc)));
        setAiStatus(`Location image for ${name} generated.`);
      } else {
        throw new Error('No image data returned.');
      }
    } catch (err) {
      console.error('Location image generation failed:', err);
      setAiStatus('Location image generation failed.');
    }
  };

  const editLocationImage = async (id: number) => {
    const location = locations.find((loc) => loc.id === id);
    if (!location) return;
    await generateLocationImage(id, location.name, location.description);
  };

  const editAIImage = async (sceneId: number, shotId: number) => {
    const scene = parsedScenesRef.current.find((s) => s.id === sceneId);
    if (!scene) return;
    const shot = scene.shots.find((s) => s.id === shotId);
    if (!shot) return;
    await generateAIImage(sceneId, shotId, shot);
  };

  const applyLensToImage = async (sceneId: number, shotId: number, newLens: string) => {
    updateShotLens(sceneId, shotId, newLens);
    await editAIImage(sceneId, shotId);
  };

  const generateCollages = async (sceneId: number) => {
    const scene = parsedScenesRef.current.find((s) => s.id === sceneId);
    if (!scene) return;
    setAiStatus(`Generating collages for ${scene.title}...`);
    const collagePromises = scene.shots.map(async (shot) => {
      const frameId = `${sceneId}-${shot.id}`;
      const existing = generatedImagesRef.current[frameId];
      if (!existing) return null;
      return existing;
    });
    const collageImages = (await Promise.all(collagePromises)).filter(Boolean) as string[];
    setGeneratedCollages((prev) => ({ ...prev, [sceneId]: collageImages }));
    setAiStatus(`Collages created for ${scene.title}.`);
  };

  const handleExportProductionBoards = async () => {
    const windowAny = window as any;
    if (!windowAny.jsPDF) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    const jsPDF = windowAny.jspdf.jsPDF;

    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    let y = 40;
    parsedScenes.forEach((scene, index) => {
      pdf.setFontSize(18);
      pdf.text(scene.title, 40, y);
      y += 28;
      pdf.setFontSize(12);
      pdf.text(scene.description, 40, y, { maxWidth: 700 });
      y += 45;
      scene.shots.forEach((shot) => {
        pdf.text(`Shot ${shot.order || shot.id}: ${shot.type} - ${shot.prompt}`, 40, y, { maxWidth: 700 });
        y += 20;
      });
      if (index < parsedScenes.length - 1) {
        pdf.addPage();
        y = 40;
      }
    });

    pdf.save(`${projectName.replace(/[^a-z0-9]/gi, '_')}_ProductionBoards.pdf`);
    setAiStatus('Production board PDF exported.');
  };

  const updateShotLens = (sceneId: number, shotId: number, newLens: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, lens: newLens } : shot)) })));
  const updateShotStyle = (sceneId: number, shotId: number, newStyle: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, style: newStyle } : shot)) })));
  const updateShotTone = (sceneId: number, shotId: number, newTone: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, tone: newTone } : shot)) })));
  const updateShotPalette = (sceneId: number, shotId: number, newPalette: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, palette: newPalette } : shot)) })));
  const updateShotType = (sceneId: number, shotId: number, newType: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, type: newType } : shot)) })));
  const updateShotAngle = (sceneId: number, shotId: number, newAngle: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, cameraAngle: newAngle } : shot)) })));
  const updateShotMovement = (sceneId: number, shotId: number, newMovement: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, cameraMovement: newMovement } : shot)) })));
  const updateShotSpecialty = (sceneId: number, shotId: number, newSpecialty: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, specialtyShot: newSpecialty } : shot)) })));
  const updateShotLighting = (sceneId: number, shotId: number, newLighting: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, lighting: newLighting } : shot)) })));
  const updateShotTimeOfDay = (sceneId: number, shotId: number, newTime: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, timeOfDay: newTime } : shot)) })));
  const updateShotPrompt = (sceneId: number, shotId: number, newPrompt: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, prompt: newPrompt } : shot)) })));
  const updateShotSnippet = (sceneId: number, shotId: number, newSnippet: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, script_snippet: newSnippet } : shot)) })));
  const updateShotLocation = (sceneId: number, shotId: number, newLocId: number | null) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id !== sceneId ? scene : { ...scene, shots: scene.shots.map((shot) => (shot.id === shotId ? { ...shot, locationId: newLocId } : shot)) })));
  const updateSceneDetails = (sceneId: number, field: keyof Scene, value: string) => updateScenesWithHistory((prev) => prev.map((scene) => (scene.id === sceneId ? { ...scene, [field]: value } : scene)));

  const selectedSceneData = selectedScene !== null ? parsedScenes.find((scene) => scene.id === selectedScene) : null;

  return (
    <div className="min-h-screen p-4 md:p-6 flex flex-col gap-6 max-w-[1600px] mx-auto relative">
      {alertMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 w-full max-w-lg text-left">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Notice</h2>
              <button onClick={() => setAlertMessage('')} className="text-zinc-400 hover:text-white">
                <Icon name="X" />
              </button>
            </div>
            <p className="text-zinc-300">{alertMessage}</p>
          </div>
        </div>
      )}

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">CINEBEES Storyboard</h1>
          <p className="text-zinc-400 mt-1">Converted to a React + Vite app scaffold.</p>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          {googleUser ? (
            <div className="inline-flex items-center gap-3 rounded-2xl border border-emerald-500 bg-emerald-900/20 px-4 py-2 text-sm">
              {googleUser.picture ? <img src={googleUser.picture} alt={googleUser.name} className="h-8 w-8 rounded-full" /> : null}
              <div className="text-left">
                <div className="font-semibold text-white">{googleUser.name}</div>
                <div className="text-[11px] text-zinc-300">{googleUser.email}</div>
              </div>
              <button onClick={handleGoogleLogout} className="rounded-xl bg-zinc-800 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-700">
                Logout
              </button>
            </div>
          ) : (
            <div ref={googleButtonRef} className="min-w-[180px]"></div>
          )}

          <button onClick={handleExportProject} className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-400">
            <Icon name="Save" /> Export Project
          </button>
          <label className="inline-flex items-center gap-2 rounded-xl bg-zinc-800 px-4 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-zinc-700">
            <Icon name="FolderOpen" /> Import
            <input type="file" accept="application/json" onChange={handleImportProject} className="hidden" />
          </label>
          <button onClick={handleReset} className="inline-flex items-center gap-2 rounded-xl bg-zinc-800 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700">
            <Icon name="RefreshCw" /> Reset
          </button>
        </div>
      </header>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div>
            <div className="text-zinc-400 uppercase tracking-[0.2em] text-[10px] mb-2">Project</div>
            <input value={projectName} onChange={(e) => setProjectName(e.target.value)} className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none" />
          </div>
          <div>
            <div className="text-zinc-400 uppercase tracking-[0.2em] text-[10px] mb-2">Style</div>
            <select value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)} className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none">
              {IMAGE_STYLES.map((style) => (
                <option key={style} value={style} className="bg-zinc-950 text-white">{style}</option>
              ))}
            </select>
          </div>
          <div>
            <div className="text-zinc-400 uppercase tracking-[0.2em] text-[10px] mb-2">Tone</div>
            <select value={selectedTone} onChange={(e) => setSelectedTone(e.target.value)} className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none">
              {CINEMATIC_TONES.map((tone) => (
                <option key={tone} value={tone} className="bg-zinc-950 text-white">{tone}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_0.7fr] gap-6">
        <section className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4 gap-3">
              <div>
                <h2 className="text-xl font-semibold">Script Workspace</h2>
                <p className="text-zinc-500 text-sm">Paste or upload your screenplay text here.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex items-center gap-2 rounded-xl bg-zinc-800 px-4 py-2 text-sm text-white hover:bg-zinc-700 cursor-pointer">
                  <Icon name="Upload" /> Upload Script
                  <input type="file" accept=".txt,.pdf,.docx" onChange={handleScriptUpload} className="hidden" />
                </label>
                <button onClick={handleClearScript} className="rounded-xl bg-zinc-800 px-4 py-2 text-sm text-white hover:bg-zinc-700">
                  <Icon name="Eraser" /> Clear
                </button>
              </div>
            </div>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              rows={14}
              className="w-full rounded-3xl border border-zinc-800 bg-zinc-950 p-4 text-sm text-white outline-none resize-none"
            />
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">Scenes</h2>
                <p className="text-zinc-500 text-sm">Manage your storyboard scenes and shot structure.</p>
              </div>
              <button onClick={addNewScene} className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-400">
                <Icon name="Plus" /> New Scene
              </button>
            </div>

            <div className="space-y-3">
              {parsedScenes.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-zinc-700 bg-zinc-950 p-6 text-zinc-400">No scenes yet. Add a new scene to begin.</div>
              ) : (
                parsedScenes.map((scene) => (
                  <div key={scene.id} className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4">
                    <button
                      onClick={() => setSelectedScene(scene.id)}
                      className="w-full text-left text-lg font-semibold text-white"
                    >
                      {scene.title}
                    </button>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
                      <span>{scene.shots.length} shot(s)</span>
                      <button onClick={() => handleRemoveScene(scene.id)} className="rounded-full bg-rose-600 px-3 py-1 text-white hover:bg-rose-500">
                        <Icon name="Trash2" /> Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button onClick={handleExportProject} className="rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-black hover:bg-sky-400">
              <Icon name="Save" /> Export Project JSON
            </button>
            <button onClick={handleUndo} className="rounded-3xl bg-zinc-800 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-700">
              <Icon name="Undo2" /> Undo
            </button>
          </div>

          {selectedSceneData ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Selected Scene</h2>
                  <p className="text-zinc-500 text-sm">Edit scene details and manage shots.</p>
                </div>
                <button onClick={() => addNewShot(selectedSceneData.id)} className="rounded-3xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-400">
                  <Icon name="Plus" /> Add Shot
                </button>
              </div>

              <div className="mt-4 grid gap-4">
                <input
                  value={selectedSceneData.title}
                  onChange={(e) => updateSceneDetails(selectedSceneData.id, 'title', e.target.value)}
                  className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none"
                />
                <textarea
                  value={selectedSceneData.description}
                  onChange={(e) => updateSceneDetails(selectedSceneData.id, 'description', e.target.value)}
                  rows={4}
                  className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none"
                />
              </div>

              <div className="mt-6 space-y-4">
                {selectedSceneData.shots.sort((a, b) => a.order - b.order).map((shot) => (
                  <div key={shot.id} className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <ShotOrderInput shot={shot} sceneId={selectedSceneData.id} updateShotOrder={updateShotOrder} />
                        <div>
                          <div className="text-lg font-semibold">{shot.type}</div>
                          <div className="text-sm text-zinc-500">{shot.duration}</div>
                        </div>
                      </div>
                      <button onClick={() => removeShot(selectedSceneData.id, shot.id)} className="rounded-full bg-rose-600 px-3 py-1 text-white hover:bg-rose-500">
                        <Icon name="Trash2" /> Delete Shot
                      </button>
                    </div>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <textarea
                        value={shot.prompt}
                        onChange={(e) => updateShotPrompt(selectedSceneData.id, shot.id, e.target.value)}
                        rows={3}
                        className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none"
                        placeholder="Shot prompt"
                      />
                      <textarea
                        value={shot.script_snippet}
                        onChange={(e) => updateShotSnippet(selectedSceneData.id, shot.id, e.target.value)}
                        rows={3}
                        className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none"
                        placeholder="Script snippet"
                      />
                    </div>
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <select value={shot.cameraAngle} onChange={(e) => updateShotAngle(selectedSceneData.id, shot.id, e.target.value)} className="rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none">
                        {CAMERA_ANGLES.map((angle) => (
                          <option key={angle} value={angle} className="bg-zinc-950 text-white">
                            {angle}
                          </option>
                        ))}
                      </select>
                      <select value={shot.cameraMovement} onChange={(e) => updateShotMovement(selectedSceneData.id, shot.id, e.target.value)} className="rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none">
                        {CAMERA_MOVEMENTS.map((movement) => (
                          <option key={movement} value={movement} className="bg-zinc-950 text-white">
                            {movement}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <aside className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-3">AI Tools</h2>
            <div className="space-y-3">
              <button onClick={() => extractScenes()} className="w-full rounded-3xl bg-sky-500 px-4 py-3 text-sm font-semibold text-black hover:bg-sky-400">
                <Icon name="Wand2" /> Extract Scenes
              </button>
              <button onClick={() => generateStoryboardShots(selectedScene ?? 0)} disabled={!selectedScene} className="w-full rounded-3xl bg-zinc-800 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50">
                <Icon name="Film" /> Generate Shots
              </button>
              <button onClick={() => generateAllSceneImages(selectedScene ?? 0)} disabled={!selectedScene} className="w-full rounded-3xl bg-zinc-800 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50">
                <Icon name="Images" /> Generate Images
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-3">Characters</h2>
            <div className="space-y-3">
              <input value={newCharName} onChange={(e) => setNewCharName(e.target.value)} placeholder="Name" className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none" />
              <input value={newCharGender} onChange={(e) => setNewCharGender(e.target.value)} placeholder="Gender" className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none" />
              <input value={newCharAge} onChange={(e) => setNewCharAge(e.target.value)} placeholder="Age" className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none" />
              <textarea value={newCharDescription} onChange={(e) => setNewCharDescription(e.target.value)} placeholder="Description" rows={3} className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none"></textarea>
              <label className="inline-flex w-full cursor-pointer items-center justify-between rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white hover:bg-zinc-900">
                <span>{newCharImage ? 'Character Image Loaded' : 'Upload Character Image'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              <button onClick={handleAddCharacter} className="w-full rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-black hover:bg-emerald-400">
                <Icon name="Plus" /> Add Character
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-3">Locations</h2>
            <div className="space-y-3">
              <input value={newLocationName} onChange={(e) => setNewLocationName(e.target.value)} placeholder="Location name" className="w-full rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none" />
              <label className="inline-flex w-full cursor-pointer items-center justify-between rounded-2xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white hover:bg-zinc-900">
                <span>{newLocationImage ? 'Location Image Loaded' : 'Upload Location Image'}</span>
                <input type="file" accept="image/*" onChange={handleLocationImageUpload} className="hidden" />
              </label>
              <button onClick={handleAddLocation} className="w-full rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-black hover:bg-emerald-400">
                <Icon name="Plus" /> Add Location
              </button>
            </div>
          </div>
        </aside>
      </div>

      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 text-sm text-zinc-300 shadow-lg">
        <p>
          <span className="font-semibold text-white">Status:</span> {aiStatus}
        </p>
      </div>
    </div>
  );
}

export default App;
