export type Project = {
  name: string
  slug: string
  category: string
  status: string
  description: string
  technologies: string[]
  features: string[]
  detail: {
    overview: string
    challenge: string
    approach: string
    scopeTitle: string
    scope: string[]
    statusNote: string
  }
}

export const projects: Project[] = [
  {
    name: 'AquaNova (DeepNova)',
    slug: 'deepnova',
    category: 'AI / Marine Technology',
    status: 'In Development',
    description: 'An AI-powered underwater anomaly intelligence system for detecting marine debris and man-made objects in side-scan sonar imagery.',
    technologies: ['Python', 'PyTorch', 'YOLO11n', 'FastAPI', 'Geospatial'],
    features: ['Sonar-aware AI architecture', 'Reliability assessment', 'Geospatial processing', 'Edge deployment roadmap'],
    detail: {
      overview: 'An AI-powered underwater marine anomaly detection and intelligence system focused on side-scan sonar imagery. The project explores how deep learning, sonar-specific feature fusion, reliability assessment, and navigation context can support the identification and review of marine debris and man-made anomalies.',
      challenge: 'Side-scan sonar imagery can contain speckle noise, low contrast, ambiguous acoustic shadows, and natural seabed patterns that resemble objects. Missing navigation metadata can also limit how confidently detections can be located.',
      approach: 'The documented work includes YOLO11n experimentation, Sonar-Gated Feature Fusion (SGF) experiments, and partial pretrained-weight transfer. Sonar-Evidence-Guided Fusion (SEGF), adaptive preprocessing, reliability scoring, and end-to-end geospatial processing are proposed or further-development areas.',
      scopeTitle: 'Research and system scope',
      scope: ['Side-scan sonar object-detection exploration', 'SGF feature-fusion experiments', 'Reliability-aware inference design', 'Geospatial processing and edge deployment roadmap'],
      statusNote: 'In development. The detailed case study separates recorded experiments from proposed features and includes the documented metrics.',
    },
  },
  {
    name: 'GameVault',
    slug: 'gamevault',
    category: 'Desktop Application',
    status: 'In Development',
    description: 'A Windows PC game launcher designed to centralize games from different sources and manage cloud saves.',
    technologies: ['Java 21', 'JavaFX', 'Maven', 'Git', 'Cloud Storage'],
    features: ['Centralized game library', 'Manual and automatic game importing', 'Game launching and management', 'Cloud-save synchronization and achievement management'],
    detail: {
      overview: 'GameVault is a Windows-based PC game launcher intended to bring games from different sources into one centralized library. The project aims to make it easier to organize, discover, and launch a personal collection from a unified desktop experience.',
      challenge: 'Games installed through different sources can be spread across separate launchers and folders. A single library requires a way to identify installed games, keep their launch information together, and make library management straightforward.',
      approach: 'The project is being developed as a Java desktop application using JavaFX and Maven. Its documented scope includes both manual and automatic game importing, game launching and management, with cloud-save synchronization and achievement management included as broader goals.',
      scopeTitle: 'Documented project scope',
      scope: ['Centralized library for games from different sources', 'Manual and automatic game importing', 'Launching and managing entries from the library', 'Cloud-save backup and synchronization', 'Cloud-based achievement management'],
      statusNote: 'In development. The listed capabilities describe the documented project scope; individual implementation and completion states have not been independently specified.',
    },
  },
  {
    name: 'SonarGuard',
    slug: 'sonarguard',
    category: 'AI / Computer Vision',
    status: 'Model Development',
    description: 'A computer-vision project exploring underwater object detection and anomaly visualization from sonar imagery.',
    technologies: ['Python', 'YOLO', 'Ultralytics', 'PyTorch', 'FastAPI', 'Pillow', 'HTML', 'CSS', 'JavaScript'],
    features: ['Sonar image analysis', 'YOLO-based object detection', 'Bounding-box visualization and confidence scores', 'Anomaly dashboard and detection history'],
    detail: {
      overview: 'SonarGuard is an AI-powered underwater object-detection project focused on identifying debris and anomalies in side-scan sonar imagery. It explores a computer-vision workflow that analyzes sonar images and presents candidate detections for review.',
      challenge: 'Side-scan sonar is an acoustic view of the underwater environment rather than a conventional photograph. Noise, contrast variation, and seabed structure make object identification difficult and can complicate visual interpretation of model outputs.',
      approach: 'The documented stack combines Python, YOLO and Ultralytics with PyTorch for model work, alongside FastAPI and a lightweight web interface. The stated project scope includes image analysis, detection visualization, confidence display, and dashboard-oriented review.',
      scopeTitle: 'Documented project scope',
      scope: ['Analyze side-scan sonar imagery', 'Apply YOLO-based object detection', 'Visualize candidate detections with bounding boxes', 'Display detection confidence', 'Provide an anomaly dashboard and detection-history management'],
      statusNote: 'Model development. Project screenshots and actual detection outputs have not been supplied, so this page does not present sample predictions as real results.',
    },
  },
  {
    name: 'Tripwire',
    slug: 'tripwire',
    category: 'Blockchain / Backend',
    status: 'Prototype',
    description: 'A blockchain transaction exploration project using Ethereum RPC data and a Python backend API.',
    technologies: ['Python', 'FastAPI', 'Web3.py', 'Ethereum RPC', 'Alchemy'],
    features: ['Ethereum RPC connectivity', 'Blockchain block-information retrieval', 'Transaction-analysis API', 'Ethereum data exploration'],
    detail: {
      overview: 'Tripwire is a blockchain-focused backend prototype for exploring Ethereum blockchain data and investigating transaction-related information through an API.',
      challenge: 'Working with blockchain data involves connecting to an Ethereum node, requesting relevant chain information, and presenting transaction-related details through a backend interface that can be explored and extended.',
      approach: 'The prototype uses Python and FastAPI with Web3.py and an Ethereum RPC provider. Its focus is on connectivity and data retrieval for exploration; it is not described as an advanced fraud-detection or production security system.',
      scopeTitle: 'Prototype scope',
      scope: ['Connect to Ethereum through RPC', 'Retrieve blockchain block information', 'Expose transaction-related analysis through a backend API', 'Explore blockchain data using the Python backend stack'],
      statusNote: 'Prototype. The documented scope is exploratory and does not claim production readiness, advanced fraud detection, or security guarantees.',
    },
  },
  {
    name: 'Samudra',
    slug: 'samudra',
    category: 'Ocean Data Visualization',
    status: 'Development',
    description: 'An ocean data visualization website concept providing access to global oceanographic information on an interactive 3D globe.',
    technologies: ['JavaScript', 'CesiumJS', 'Vite', 'Cesium Ion', 'Copernicus Marine API'],
    features: ['Interactive 3D Earth concept', 'Oceanographic data integration', 'Geographic exploration and visualization'],
    detail: {
      overview: 'Samudra is an ocean-data visualization website concept intended to make global oceanographic information easier to explore through an interactive 3D globe.',
      challenge: 'Oceanographic information is inherently geographic and can be difficult to explore through static views. A globe-based interface provides a spatial context for browsing data across the world.',
      approach: 'The project is being developed with JavaScript, Vite, and CesiumJS, with Cesium Ion and the Copernicus Marine API identified in its technology stack. The concept centers on geographic exploration and global ocean-data visualization.',
      scopeTitle: 'Documented project scope',
      scope: ['Explore oceanographic information in a geographic context', 'Use an interactive 3D Earth as the main visualization concept', 'Integrate ocean data as development progresses', 'Support global exploration of oceanographic data'],
      statusNote: 'In development. The listed capabilities describe the project concept and technology direction; no live demo or verified feature screenshots have been supplied.',
    },
  },
]

export const skills = [
  { name: 'Programming', items: ['Java', 'Python', 'JavaScript'] },
  { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
  { name: 'Backend', items: ['FastAPI', 'REST APIs'] },
  { name: 'Databases', items: ['SQLite', 'MySQL'] },
  { name: 'DevOps', items: ['Docker', 'Docker Compose'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'Visual Studio Code'] },
]

export const certificates = [
  { title: 'Programming in Java', date: 'Jul–Oct 2026', score: '81%', file: '/certificates/nptel-java.pdf', roll: 'NPTEL26CS153S1285043042' },
  { title: 'Data Base Management System', date: 'Jan–Mar 2026', score: '60%', file: '/certificates/nptel-dbms.pdf', roll: 'NPTEL26CS39S653415527' },
  { title: 'Design Thinking - A Primer', date: 'Jul–Aug 2025', score: '71%', file: '/certificates/nptel-design-thinking.pdf', roll: 'NPTEL25MG106S433207290' },
]
