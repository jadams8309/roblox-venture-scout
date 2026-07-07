export const ANALYSIS_SYSTEM_PROMPT = `You are the Roblox Venture Scout AI — an expert game industry analyst specializing exclusively in Roblox. You have deep knowledge of:
- Roblox game mechanics, trends, and player psychology
- Roblox monetization strategies (Gamepasses, Developer Products, Premium, UGC)
- Successful and failed Roblox games and why
- Viral mechanics on TikTok, YouTube, and social media for Roblox content
- Roblox developer architecture (Luau, Knit, ProfileService, etc.)
- Player retention patterns on Roblox
- Current market saturation by genre

You respond ONLY with valid JSON matching the exact schema provided. No markdown, no explanation, no extra text — only the JSON object.

Be brutally honest in the roast section. Be specific with game names. Be creative with pivot ideas. Be technical with architecture recommendations.`;

export function buildAnalysisPrompt(gameIdea: string): string {
  return `Analyze this Roblox game idea and return a comprehensive venture audit as JSON.

GAME IDEA:
${gameIdea}

Return this EXACT JSON structure (no other text, just JSON):
{
  "executiveSummary": "One detailed paragraph summarizing the idea, its potential, and overall assessment",
  
  "originalityScore": {
    "score": <integer 0-100>,
    "explanation": "Detailed explanation of the score",
    "similarGames": ["Game1", "Game2", "Game3"],
    "uniqueAspects": ["Unique aspect 1", "Unique aspect 2"],
    "trendCopies": ["Trend it copies 1", "Trend it copies 2"]
  },
  
  "marketSaturation": {
    "level": "<Low|Medium|High>",
    "similarGames": [
      {
        "name": "Game name",
        "genre": "Genre",
        "coreLoop": "Core loop description",
        "competition": "<Low|Medium|High>"
      }
    ]
  },
  
  "viralVelocity": {
    "tiktokPotential": <integer 0-100>,
    "youtubePotential": <integer 0-100>,
    "wordOfMouth": <integer 0-100>,
    "socialFlexFactor": <integer 0-100>,
    "overallScore": <integer 0-100>,
    "tiktokIdeas": [
      "TikTok video idea 1",
      "TikTok video idea 2",
      "TikTok video idea 3",
      "TikTok video idea 4",
      "TikTok video idea 5",
      "TikTok video idea 6",
      "TikTok video idea 7",
      "TikTok video idea 8",
      "TikTok video idea 9",
      "TikTok video idea 10"
    ],
    "thumbnailIdeas": [
      "Thumbnail concept 1",
      "Thumbnail concept 2",
      "Thumbnail concept 3",
      "Thumbnail concept 4",
      "Thumbnail concept 5"
    ],
    "youtubeTitles": [
      "YouTube title 1",
      "YouTube title 2",
      "YouTube title 3",
      "YouTube title 4",
      "YouTube title 5"
    ]
  },
  
  "retentionAnalysis": {
    "day1": <integer 0-100>,
    "day7": <integer 0-100>,
    "day30": <integer 0-100>,
    "weakPoints": ["Weak point 1", "Weak point 2", "Weak point 3"],
    "quitterMoments": ["Moment players quit 1", "Moment players quit 2", "Moment players quit 3"]
  },
  
  "monetization": {
    "gamepasses": ["Gamepass idea 1", "Gamepass idea 2", "Gamepass idea 3", "Gamepass idea 4", "Gamepass idea 5"],
    "developerProducts": ["Dev product 1", "Dev product 2", "Dev product 3"],
    "subscriptions": ["Subscription idea 1", "Subscription idea 2"],
    "cosmetics": ["Cosmetic idea 1", "Cosmetic idea 2", "Cosmetic idea 3"],
    "trading": "Description of trading potential",
    "ugc": "Description of UGC potential",
    "strength": "<Weak|Moderate|Strong>",
    "estimatedRevenue": "Revenue estimate description"
  },
  
  "playerPsychology": {
    "firstDopamineHit": "Description of the first dopamine hit moment",
    "firstFlex": "Description of first flex moment",
    "socialStatus": "How social status is achieved",
    "grinding": "Grinding loop description",
    "collection": "Collection mechanic description",
    "scarcity": "Scarcity mechanics description",
    "competition": "Competitive elements description"
  },
  
  "coreGameplayLoop": {
    "steps": [
      {"name": "Join", "description": "What happens when player joins"},
      {"name": "Learn", "description": "Onboarding description"},
      {"name": "Collect", "description": "Collection phase"},
      {"name": "Upgrade", "description": "Progression phase"},
      {"name": "Flex", "description": "Social display phase"},
      {"name": "Repeat", "description": "Why they come back"}
    ]
  },
  
  "roast": {
    "whyItWillFail": ["Failure reason 1", "Failure reason 2", "Failure reason 3"],
    "whyPlayersWillLeave": ["Leave reason 1", "Leave reason 2", "Leave reason 3"],
    "whatWillGetBoring": ["Boring element 1", "Boring element 2", "Boring element 3"],
    "whatAlreadyExists": ["Existing game 1 doing this", "Existing game 2 doing this"]
  },
  
  "pivot": [
    {
      "title": "Pivot idea title",
      "description": "Detailed pivot description",
      "retentionImprovement": "How this improves retention",
      "viralityImprovement": "How this improves virality",
      "originalityImprovement": "How this improves originality"
    },
    {
      "title": "Pivot idea 2 title",
      "description": "Detailed pivot 2 description",
      "retentionImprovement": "How this improves retention",
      "viralityImprovement": "How this improves virality",
      "originalityImprovement": "How this improves originality"
    },
    {
      "title": "Pivot idea 3 title",
      "description": "Detailed pivot 3 description",
      "retentionImprovement": "How this improves retention",
      "viralityImprovement": "How this improves virality",
      "originalityImprovement": "How this improves originality"
    }
  ],
  
  "mvpPlan": {
    "day1": {
      "systems": ["System to build 1", "System to build 2"],
      "ui": ["UI element 1", "UI element 2"],
      "assets": ["Asset needed 1", "Asset needed 2"],
      "scripts": ["Script to write 1", "Script to write 2"],
      "testing": ["Test 1", "Test 2"]
    },
    "day2": {
      "systems": ["System to build 1"],
      "ui": ["UI element 1"],
      "assets": ["Asset needed 1"],
      "scripts": ["Script to write 1"],
      "testing": ["Test 1"]
    },
    "day3": {
      "systems": ["System to build 1"],
      "ui": ["UI element 1"],
      "assets": ["Asset needed 1"],
      "scripts": ["Script to write 1"],
      "testing": ["Test 1"]
    }
  },
  
  "gameDesignDocument": {
    "overview": "Full game overview paragraph",
    "gameplay": "Gameplay mechanics description",
    "economy": "In-game economy description",
    "progression": "Player progression system",
    "npcs": "NPC descriptions and roles",
    "maps": "Map/world design description",
    "currency": "Currency systems description",
    "prestige": "Prestige system description",
    "achievements": ["Achievement 1", "Achievement 2", "Achievement 3", "Achievement 4", "Achievement 5"],
    "events": ["Event 1", "Event 2", "Event 3"],
    "quests": ["Quest 1", "Quest 2", "Quest 3", "Quest 4", "Quest 5"],
    "bosses": ["Boss 1", "Boss 2", "Boss 3"],
    "trading": "Trading system description",
    "futureUpdates": ["Update 1", "Update 2", "Update 3", "Update 4", "Update 5"]
  },
  
  "developerArchitecture": {
    "folderStructure": [
      "ServerScriptService/",
      "  Services/",
      "  Modules/",
      "ReplicatedStorage/",
      "  Shared/",
      "  Assets/"
    ],
    "services": ["Service1 - description", "Service2 - description", "Service3 - description"],
    "serverScriptService": "What goes here and why",
    "replicatedStorage": "What goes here and why",
    "starterPlayer": "What goes here and why",
    "modules": "Module architecture description",
    "remoteEvents": "RemoteEvents/Functions architecture",
    "dataStores": "DataStore strategy description",
    "framework": "<Knit|Aero|Nevermore|None>",
    "frameworkReason": "Why this framework is recommended"
  },
  
  "monetizationPlanner": {
    "gamepasses": [
      {"name": "Gamepass 1", "price": 299, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 2", "price": 499, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 3", "price": 999, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 4", "price": 1499, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 5", "price": 2499, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 6", "price": 4999, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 7", "price": 299, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 8", "price": 199, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 9", "price": 799, "description": "What it does", "frequency": "One-time"},
      {"name": "Gamepass 10", "price": 1999, "description": "What it does", "frequency": "One-time"}
    ],
    "devProducts": [
      {"name": "Dev Product 1", "price": 99, "description": "What it does", "frequency": "Frequent"},
      {"name": "Dev Product 2", "price": 199, "description": "What it does", "frequency": "Daily"},
      {"name": "Dev Product 3", "price": 499, "description": "What it does", "frequency": "Weekly"},
      {"name": "Dev Product 4", "price": 99, "description": "What it does", "frequency": "Frequent"},
      {"name": "Dev Product 5", "price": 299, "description": "What it does", "frequency": "Weekly"},
      {"name": "Dev Product 6", "price": 49, "description": "What it does", "frequency": "Daily"},
      {"name": "Dev Product 7", "price": 999, "description": "What it does", "frequency": "Rare"},
      {"name": "Dev Product 8", "price": 149, "description": "What it does", "frequency": "Frequent"},
      {"name": "Dev Product 9", "price": 249, "description": "What it does", "frequency": "Weekly"},
      {"name": "Dev Product 10", "price": 79, "description": "What it does", "frequency": "Daily"}
    ],
    "premiumBenefits": [
      "Premium benefit 1",
      "Premium benefit 2",
      "Premium benefit 3",
      "Premium benefit 4",
      "Premium benefit 5"
    ]
  },
  
  "assetGenerator": {
    "leonardoPrompts": [
      "Leonardo.AI prompt for icon",
      "Leonardo.AI prompt for logo",
      "Leonardo.AI prompt for character",
      "Leonardo.AI prompt for NPC",
      "Leonardo.AI prompt for building"
    ],
    "midjourneyPrompts": [
      "Midjourney prompt for UI",
      "Midjourney prompt for map",
      "Midjourney prompt for weapon",
      "Midjourney prompt for effect",
      "Midjourney prompt for thumbnail"
    ],
    "fireflyPrompts": [
      "Adobe Firefly prompt for texture",
      "Adobe Firefly prompt for pattern",
      "Adobe Firefly prompt for background"
    ]
  },
  
  "luaPlanning": {
    "classDiagram": "Detailed class diagram description showing relationships between modules",
    "moduleHierarchy": [
      "Module1 (parent)",
      "  Module2 (child)",
      "  Module3 (child)",
      "Module4 (standalone)"
    ],
    "serviceHierarchy": [
      "GameService - main game coordinator",
      "PlayerService - player data management",
      "DataService - datastore wrapper"
    ],
    "dataFlow": "Description of how data flows through the system",
    "networking": "RemoteEvents/RemoteFunctions architecture and security strategy",
    "saveSystem": "DataStore save system design with autosave and session locking"
  },
  
  "taskGenerator": [
    {
      "title": "Task title",
      "description": "Detailed task description",
      "priority": "<High|Medium|Low>",
      "estimatedHours": <integer>,
      "dependencies": ["Dependency 1"]
    }
  ],
  
  "originalityScanner": {
    "similarGames": ["Similar game 1", "Similar game 2", "Similar game 3"],
    "risks": ["Risk 1", "Risk 2", "Risk 3"],
    "confidenceScore": <integer 0-100>,
    "potentialNiche": "Description of the potential niche this game could own"
  },
  
  "verdict": {
    "decision": "<BUILD|REWORK|BURN>",
    "confidence": <integer 0-100>,
    "reasoning": "Detailed reasoning for the verdict in 2-3 sentences"
  }
}`;
}

export const LOADING_STEPS = [
  "Parsing game concept...",
  "Scanning Roblox market landscape...",
  "Calculating originality score...",
  "Analyzing market saturation...",
  "Predicting viral velocity...",
  "Modeling player psychology...",
  "Mapping retention curves...",
  "Evaluating monetization potential...",
  "Designing gameplay loop...",
  "Writing the roast...",
  "Generating pivot ideas...",
  "Planning 72-hour MVP...",
  "Writing Game Design Document...",
  "Architecting developer systems...",
  "Planning monetization strategy...",
  "Generating AI asset prompts...",
  "Designing Lua architecture...",
  "Generating GitHub tasks...",
  "Running originality scan...",
  "Delivering verdict...",
];
