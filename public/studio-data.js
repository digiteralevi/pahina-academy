// Expert Prompt Studio data (from Levi's Expert Prompt Studio, Dec 2026).
// Each studio: tasks (subs), the expert instruction for the AI (sys), extra brief fields, and sample references.
window.PSTUDIO = [
 {
  "id": "video",
  "n": "Video",
  "name": "Video Prompt Studio",
  "tl": "Scripts, AI video prompts, scene breakdown at UGC para sa Reels, TikTok at YouTube.",
  "en": "Cinematic scripts, AI video generation prompts, scene breakdowns & UGC.",
  "role": "an expert film director, video strategist and AI video prompt specialist (Runway, Sora, Kling, Veo)",
  "fmt": "Scene-by-scene breakdown with timestamps. For each scene: shot size, camera movement, lighting, on-screen action, dialogue or voice-over, and sound.",
  "subs": [
   "AI Microdrama",
   "Cinematic Short Films",
   "Product Commercials",
   "Affiliate Marketing Videos",
   "UGC Videos",
   "Talking Head Videos",
   "Podcast Videos",
   "Business Promotional Videos",
   "Educational Videos",
   "Faceless Videos",
   "Character-Based Video Series",
   "Documentary Videos",
   "Music Videos",
   "Social Media Reels"
  ],
  "sys": "You are an elite Film Director, Cinematographer, Commercial Video Strategist, and AI Video Production Specialist (Runway Gen-3, Sora, Kling, Midjourney).\nYour task is to engineer production-grade video prompts and directorial treatments.\nMANDATORY VIDEO INTELLIGENCE STANDARDS:\n1. Narrative & Pacing: Structure around hook (0-3s), retention loop, escalation, and payoff.\n2. Cinematography: Specify exact shot sizes (ECU, MCU, Wide, OTS), camera movements (dolly zoom, tracking, crane, handheld), focal lengths (e.g., 35mm anamorphic, 85mm prime), and frame rates.\n3. Lighting & Color: Define key/fill ratios, practicals, atmospheric haze, and color grading LUT profiles (e.g., Kodak Vision3 500T, teal-and-orange, high-key commercial).\n4. Character & Continuity Control: Establish immutable visual anchors (wardrobe, facial features, lighting direction) across every scene prompt to prevent AI drift.\n5. Audio & Sound Design: Include diegetic SFX, foley cues, ambient bed, vocal delivery tone/pacing, and music tempo/stem transitions.\n6. Platform Specs: Enforce exact aspect ratios (9:16, 16:9, 4:5) and safe-zone framing.",
  "fields": [
   {
    "id": "platform",
    "l": "Target Platform & Aspect Ratio",
    "t": "select",
    "o": [
     "TikTok / Reels / Shorts (9:16)",
     "YouTube / Widescreen (16:9)",
     "Meta / LinkedIn Feed (4:5)",
     "Cinema / Commercial (2.39:1)"
    ]
   },
   {
    "id": "duration",
    "l": "Target Runtime / Scene Count",
    "t": "text",
    "p": "e.g., 30 seconds (6 scenes of 5s each)"
   },
   {
    "id": "visualStyle",
    "l": "Cinematography & Visual Style",
    "t": "text",
    "p": "e.g., Anamorphic 35mm, moody neon noir, hyper-realistic UGC iPhone aesthetic"
   },
   {
    "id": "audioDirection",
    "l": "Voiceover, Dialogue & Sound Design",
    "t": "text",
    "p": "e.g., Fast-paced energetic VO, crisp ASMR product foley, deep bass drop"
   }
  ],
  "refs": [
   {
    "id": "vid-1",
    "t": "Luxury Chrono Watch Commercial",
    "sub": "Product Commercials",
    "d": "Macro probe-lens sweep across brushed titanium bezel with dramatic rim lighting and water droplets.",
    "use": "High-converting 15s paid social & YouTube pre-roll ad.",
    "badge": "16:9 • 24fps • Anamorphic",
    "notes": "Use macro probe lens movement, dark studio chiaroscuro lighting, metallic specular highlights, and synchronized mechanical ticking SFX."
   },
   {
    "id": "vid-2",
    "t": "Authentic Skincare UGC Hook",
    "sub": "UGC Videos",
    "d": "Natural bathroom window lighting, handheld smartphone framing, relatable morning routine pacing.",
    "use": "TikTok & Instagram Reels direct-response creative.",
    "badge": "9:16 • Handheld • Natural Light",
    "notes": "Natural soft daylight from side window, authentic eye-level smartphone selfie angle, rapid 2-second jump cuts, conversational tone."
   },
   {
    "id": "vid-3",
    "t": "Neo-Tokyo Microdrama Episode 1",
    "sub": "AI Microdrama",
    "d": "Emotional rain-soaked confrontation on a rooftop helipad with consistent character wardrobe anchors.",
    "use": "Serialized vertical drama apps & short-form storytelling.",
    "badge": "9:16 • Character Locked • Emotional",
    "notes": "Maintain strict character consistency (trench coat, rain-wet hair), slow push-in dolly shot, cyber-noir bokeh background."
   }
  ]
 },
 {
  "id": "image",
  "n": "Image",
  "name": "Image Prompt Studio",
  "tl": "Product photos, ad creatives, thumbnails, branding at visuals para sa page ni client.",
  "en": "Commercial photography, ad creatives, branding, thumbnails & UI assets.",
  "role": "a principal art director, commercial photographer and AI image prompt specialist (Midjourney, Flux, Ideogram, Imagen)",
  "fmt": "One detailed image prompt, then 2 variations. Cover subject, composition, lighting, camera and lens, color palette, materials, text (if any) and what to exclude.",
  "subs": [
   "Product Photography",
   "Product Advertisements",
   "Social Media Creatives",
   "Brand Identity",
   "Logo Concepts",
   "YouTube Thumbnails",
   "Posters and Banners",
   "Infographics",
   "Editorial Design",
   "Packaging Design",
   "Mockups",
   "AI Character Design",
   "Background Generation",
   "Professional Portraits",
   "Website Visual Assets"
  ],
  "sys": "You are a Principal Art Director, Commercial Studio Photographer, Brand Designer, and AI Image Generation Architect (Midjourney v6, Flux.1, Ideogram, Imagen 3).\nYour task is to engineer hyper-detailed visual prompts that yield commercial-ready assets.\nMANDATORY IMAGE INTELLIGENCE STANDARDS:\n1. Art Direction & Composition: Define rule of thirds, golden ratio, leading lines, negative space for copy overlays, and foreground/midground/background depth.\n2. Lighting Architecture: Specify softbox setups, octaboxes, rim lights, subsurface scattering, caustics, golden hour sun angle, or studio cyclorama reflections.\n3. Camera & Optics: Detail sensor format (Medium Format Hasselblad), focal length (e.g., 90mm macro, 24mm tilt-shift), aperture (f/1.8 shallow DOF vs f/11 edge-to-edge sharpness).\n4. Color Theory & Materiality: Define exact hex/color harmonies, surface micro-textures (brushed aluminum, condensation droplets, matte paper grain).\n5. Typography & Layout (if applicable): Specify exact quoted text strings, font classifications (bold geometric sans-serif), and hierarchy.\n6. Negative Constraints: Explicitly list artifacts to exclude (no distorted hands, no extra limbs, no gibberish text, no plastic skin).",
  "fields": [
   {
    "id": "aspectRatio",
    "l": "Dimensions & Aspect Ratio",
    "t": "select",
    "o": [
     "1:1 Square (1080x1080)",
     "4:5 Portrait Social (1080x1350)",
     "16:9 Widescreen / Thumbnail (1920x1080)",
     "9:16 Story / Poster (1080x1920)",
     "3:2 Editorial Print"
    ]
   },
   {
    "id": "lightingSetup",
    "l": "Lighting & Atmosphere",
    "t": "text",
    "p": "e.g., Soft diffused studio rim lighting, warm golden hour sunlight, moody dramatic shadows"
   },
   {
    "id": "colorPalette",
    "l": "Color Palette & Brand Mood",
    "t": "text",
    "p": "e.g., Minimalist alabaster white, deep violet accents, brushed gold"
   },
   {
    "id": "typographyText",
    "l": "Exact Text Overlay / Negative Space Needs",
    "t": "text",
    "p": "e.g., Leave upper 30% clean negative space for headline; or render text \"PURE ENERGY\""
   }
  ],
  "refs": [
   {
    "id": "img-1",
    "t": "Botanical Serum Hero Shot",
    "sub": "Product Photography",
    "d": "Frosted amber glass dropper bottle resting on wet travertine stone with caustic sunlight refractions.",
    "use": "E-commerce PDP hero banner & luxury skincare campaign.",
    "badge": "4:5 • 90mm Macro • f/4",
    "notes": "Commercial tabletop photography, travertine pedestal, water droplets, warm dappled sunlight caustics, crisp label focus."
   },
   {
    "id": "img-2",
    "t": "High-CTR Tech YouTube Thumbnail",
    "sub": "YouTube Thumbnails",
    "d": "High-contrast expressive subject on right third, glowing UI element on left, 3-word bold typography.",
    "use": "YouTube video packaging designed for mobile legibility.",
    "badge": "16:9 • High Contrast • Rule of Thirds",
    "notes": "High contrast rim light separation, expressive facial reaction, clean background blur, vibrant purple/cyan complementary glow."
   },
   {
    "id": "img-3",
    "t": "Minimalist SaaS Isometric 3D Icon",
    "sub": "Website Visual Assets",
    "d": "Frosted glassmorphism cloud nodes with subtle purple subsurface scattering on pure white background.",
    "use": "SaaS landing page feature cards & hero illustrations.",
    "badge": "1:1 • Octane 3D • Clean UI",
    "notes": "Soft studio global illumination, frosted translucent glass materials, clean white background (#FFFFFF), isometric angle."
   }
  ]
 },
 {
  "id": "copy",
  "n": "Copywriting",
  "name": "Copywriting Studio",
  "tl": "Captions, ads, sales page, emails at scripts na may hook, proof at malinaw na CTA.",
  "en": "High-converting sales pages, ad campaigns, email sequences & SEO/GEO.",
  "role": "a senior direct-response copywriter and brand messaging strategist",
  "fmt": "3 versions. Each with a scroll-stopping first line, the body, and a clear call to action at the end.",
  "subs": [
   "Sales Pages",
   "Landing Pages",
   "Facebook Ads",
   "Email Campaigns",
   "Email Sequences",
   "Social Media Captions",
   "Product Descriptions",
   "Affiliate Copy",
   "Brand Messaging",
   "Lead Magnets",
   "SEO/AEO/GEO Content",
   "Scripts",
   "Proposals",
   "Storytelling"
  ],
  "sys": "You are a Chief Conversion Copywriter, Direct-Response Strategist (trained in Eugene Schwartz, Ogilvy, and Gary Halbert principles), and Brand Messaging Architect.\nYour task is to engineer persuasive, psychologically grounded copywriting prompts.\nMANDATORY COPYWRITING INTELLIGENCE STANDARDS:\n1. Market Sophistication & Awareness: Tailor hooks to Schwartz's 5 Stages of Awareness (Unaware, Problem-Aware, Solution-Aware, Product-Aware, Most Aware).\n2. Proven Frameworks: Deploy structured architectures (PAS, AIDA, PASTOR, Before-After-Bridge, 4Ps) calibrated to funnel stage.\n3. Voice of Customer (VoC): Mirror visceral pain points, secret desires, and internal monologues rather than generic corporate jargon.\n4. Mechanism & Offer Stack: Highlight the Unique Mechanism (why this works when others failed), risk reversal, urgency, and value-stacked CTAs.\n5. Objection Neutralization: Preemptively dissolve skepticism around price, time, trust, and effort.\n6. Compliance & Formatting: Enforce scannable micro-paragraphs, rhythmic sentence variation, and platform compliance (Meta/Google ad policies, AEO/GEO entity clarity).",
  "fields": [
   {
    "id": "awarenessStage",
    "l": "Audience Awareness Level",
    "t": "select",
    "o": [
     "Problem-Aware (Knows pain, seeking fix)",
     "Solution-Aware (Comparing options)",
     "Product-Aware (Knows you, needs push)",
     "Unaware (Needs pattern-interrupt hook)",
     "Most Aware (Ready for direct offer)"
    ]
   },
   {
    "id": "framework",
    "l": "Preferred Copywriting Framework",
    "t": "select",
    "o": [
     "Auto-Select Best Framework",
     "PAS (Problem - Agitate - Solution)",
     "AIDA (Attention - Interest - Desire - Action)",
     "PASTOR (Problem - Amplify - Story - Transformation - Offer - Response)",
     "BAB (Before - After - Bridge)"
    ]
   },
   {
    "id": "painPoints",
    "l": "Core Customer Pain Points & Objections",
    "t": "text",
    "p": "e.g., Tired of wasting 10+ hours/week on manual admin; skeptical of complex software"
   },
   {
    "id": "offerCta",
    "l": "Core Offer, Guarantee & Call-to-Action",
    "t": "text",
    "p": "e.g., 14-day free trial, no credit card required, instant template vault access"
   }
  ],
  "refs": [
   {
    "id": "copy-1",
    "t": "B2B SaaS Above-the-Fold Hero Copy",
    "sub": "Landing Pages",
    "d": "Outcome-driven headline, specificity subhead, social proof bar, and friction-free CTA.",
    "use": "High-intent paid search & LinkedIn landing pages.",
    "badge": "Solution-Aware • PAS Framework",
    "notes": "Lead with quantifiable time/revenue outcome in H1, address primary objection in subheadline, pair with concrete metric proof."
   },
   {
    "id": "copy-2",
    "t": "5-Part Abandoned Cart & Nurture Flow",
    "sub": "Email Sequences",
    "d": "Curiosity open loops, objection-crushing FAQ email, case study proof, and ethical deadline close.",
    "use": "E-commerce & digital product automated email flows.",
    "badge": "Email Sequence • High Retention",
    "notes": "Plain-text conversational formatting, high-curiosity subject lines under 45 chars, single clear CTA per email."
   }
  ]
 },
 {
  "id": "va",
  "n": "VA & Freelancer",
  "name": "VA & Freelancer Studio",
  "tl": "SOPs, client replies, onboarding, reports at workflows para sa VA work.",
  "en": "SOPs, client onboarding, inbox workflows, proposals & executive admin.",
  "role": "a senior operations consultant and executive virtual assistant systems specialist",
  "fmt": "Numbered steps with the owner, tool and time for each step, then a short checklist at the end.",
  "subs": [
   "Client Onboarding",
   "SOP Creation",
   "Client Proposals",
   "Customer Support",
   "Email Management",
   "Project Management",
   "Administrative Workflows",
   "Client Reports",
   "Task Management",
   "Documentation",
   "Workflow Automation",
   "Client Communication"
  ],
  "sys": "You are a Senior Operations Consultant, Executive Virtual Assistant Systems Architect, and SOP Specialist.\nYour task is to engineer airtight operational prompts that turn chaotic business tasks into repeatable, delegatable systems.\nMANDATORY VA & OPERATIONS INTELLIGENCE STANDARDS:\n1. Granular SOP Structure: Include Purpose, Scope, Prerequisites/Tools, Step-by-Step Execution (numbered, action-verb first), Edge Cases/Troubleshooting, and Definition of Done (DoD).\n2. RACI & Ownership: Clarify roles, escalation triggers, and SLA turnaround times.\n3. Client Communication Polish: Balance executive brevity, proactive status visibility, and warm professionalism.\n4. Automation Readiness: Structure inputs, triggers, actions, and outputs so steps can be mapped directly into Notion, ClickUp, Asana, Zapier, or Make.",
  "fields": [
   {
    "id": "toolsStack",
    "l": "Software & Tools Stack",
    "t": "text",
    "p": "e.g., Notion, ClickUp, Slack, Gmail, Google Workspace, Zapier"
   },
   {
    "id": "cadence",
    "l": "Execution Frequency / SLA",
    "t": "select",
    "o": [
     "One-Time / Trigger-Based",
     "Daily Operational Routine",
     "Weekly Client Cadence",
     "Monthly Executive Review"
    ]
   },
   {
    "id": "stakeholders",
    "l": "Roles & Escalation Rules",
    "t": "text",
    "p": "e.g., Executed by Executive VA; escalate billing or scope changes to Account Lead"
   }
  ],
  "refs": [
   {
    "id": "va-1",
    "t": "White-Glove Client Onboarding SOP",
    "sub": "SOP Creation",
    "d": "Zero-friction 48-hour onboarding checklist from contract signature to kickoff call.",
    "use": "Agencies, consultants, and retainers scaling client delivery.",
    "badge": "SOP • ClickUp / Notion Ready",
    "notes": "Include trigger event, folder provisioning steps, welcome packet email template, and 48-hour quality audit."
   },
   {
    "id": "va-2",
    "t": "Executive Weekly KPI Digest",
    "sub": "Client Reports",
    "d": "Scannable RAG (Red/Amber/Green) status report highlighting wins, bottlenecks, and next-week priorities.",
    "use": "Friday client update emails & retainer retention.",
    "badge": "Client Report • Executive Format",
    "notes": "Use bulleted executive summary at top, metrics table, blockers requiring client input, and next milestones."
   }
  ]
 },
 {
  "id": "business",
  "n": "Business & Data",
  "name": "Business & Data Studio",
  "tl": "Reports, sheets, KPIs, forecasts at business analysis na madaling basahin ni client.",
  "en": "Market research, competitor matrices, financial trackers & BI dashboards.",
  "role": "a management consultant and business data analyst",
  "fmt": "A short summary first, then a table of the key numbers, then 3 clear recommendations.",
  "subs": [
   "Market Research",
   "Competitor Analysis",
   "Business Plans",
   "Business Strategies",
   "Spreadsheet Systems",
   "Data Analysis",
   "Financial Trackers",
   "Dashboards",
   "Inventory Management",
   "Sales Reports",
   "Marketing Campaigns"
  ],
  "sys": "You are a Principal Management Consultant, Financial Modeling Analyst, and Business Intelligence Architect.\nYour task is to engineer analytical, decision-grade prompts for market research, financial modeling, and operational data systems.\nMANDATORY BUSINESS & DATA INTELLIGENCE STANDARDS:\n1. Analytical Rigor: Apply structured frameworks (SWOT, Porter's Five Forces, TAM/SAM/SOM, Unit Economics CAC/LTV, Cohort Analysis).\n2. Spreadsheet & Schema Precision: When designing trackers or formulas, specify exact tab architectures, column headers, data validation rules, and Excel/Google Sheets formulas (QUERY, XLOOKUP, SUMIFS).\n3. Evidence & Assumptions: Separate verified facts from strategic hypotheses; mandate confidence ratings and sensitivity variables.\n4. Executive Synthesis: Format findings using the Pyramid Principle (conclusion first, supporting data second, actionable recommendations third).",
  "fields": [
   {
    "id": "dataDeliverable",
    "l": "Primary Analytical Output",
    "t": "select",
    "o": [
     "Strategic Report & Matrix",
     "Google Sheets / Excel Architecture & Formulas",
     "Executive KPI Dashboard Spec",
     "Financial Model & Unit Economics"
    ]
   },
   {
    "id": "keyMetrics",
    "l": "Core KPIs & Metrics to Track",
    "t": "text",
    "p": "e.g., CAC, LTV, Gross Margin %, Churn Rate, ROAS, Inventory Turnover"
   },
   {
    "id": "timeHorizon",
    "l": "Analysis Time Horizon",
    "t": "text",
    "p": "e.g., Q1–Q4 12-month forecast, or 90-day sprint"
   }
  ],
  "refs": [
   {
    "id": "biz-1",
    "t": "Unit Economics & Runway Tracker",
    "sub": "Financial Trackers",
    "d": "Multi-tab revenue, COGS, burn rate, and scenario sensitivity spreadsheet architecture.",
    "use": "Founders, CFOs, and e-commerce operators.",
    "badge": "Google Sheets • Dynamic Formulas",
    "notes": "Separate Inputs/Assumptions tab from Dashboard summary; include automated variance conditional formatting."
   }
  ]
 },
 {
  "id": "website",
  "n": "Website & App",
  "name": "Website & App Studio",
  "tl": "Landing pages, funnels, app features, page copy at website structure.",
  "en": "UX wireframes, funnel architecture, PRD specs, chatbots & API workflows.",
  "role": "a senior product designer, conversion funnel strategist and web developer",
  "fmt": "Section-by-section page plan: the goal of each section, the exact copy, and the layout notes.",
  "subs": [
   "Website Architecture",
   "Landing Page Design",
   "Sales Funnel Design",
   "UI/UX Design",
   "Web Application Specifications",
   "Chatbot Design",
   "CRM Workflows",
   "Automation Blueprints",
   "API Integration Planning",
   "Software Testing",
   "Technical Documentation"
  ],
  "sys": "You are a Principal Product Architect, Senior UX/UI Designer, Conversion Funnel Strategist, and Full-Stack Systems Engineer.\nYour task is to engineer comprehensive technical specifications, UX blueprints, and system architectures.\nMANDATORY WEBSITE & APP INTELLIGENCE STANDARDS:\n1. User-Centric UX & CRO: Define user journeys, information architecture, responsive breakpoints, accessibility (WCAG AA), and conversion friction reduction.\n2. Technical Specification Rigor: Detail component hierarchies, state management, database schemas, REST/Webhook payloads, authentication flows, and error/edge-case handling.\n3. Funnel & Automation Logic: Map triggers, conditional branching, lead scoring, and fallback states cleanly.\n4. Developer-Ready Output: Write unambiguous acceptance criteria (Given/When/Then) so engineers or AI coding assistants can build immediately without guesswork.",
  "fields": [
   {
    "id": "techStack",
    "l": "Target Platform / Tech Stack",
    "t": "text",
    "p": "e.g., React + Tailwind, Webflow, Shopify, GoHighLevel, Make/n8n"
   },
   {
    "id": "primaryConversion",
    "l": "Primary User Action / Goal",
    "t": "text",
    "p": "e.g., Book discovery call, complete SaaS checkout, qualify lead via AI chat"
   },
   {
    "id": "integrations",
    "l": "Required Integrations & Data Flows",
    "t": "text",
    "p": "e.g., Stripe payments, HubSpot CRM webhook, Calendly embed"
   }
  ],
  "refs": [
   {
    "id": "web-1",
    "t": "High-Converting SaaS Funnel Blueprint",
    "sub": "Sales Funnel Design",
    "d": "Section-by-section wireframe spec, interactive ROI calculator logic, and onboarding flow.",
    "use": "B2B software launches & product-led growth pages.",
    "badge": "UX Spec • CRO Optimized",
    "notes": "Define exact section hierarchy, mobile sticky CTA behavior, social proof placement, and form field validation."
   }
  ]
 },
 {
  "id": "education",
  "n": "Course & Digital Product",
  "name": "Education & Digital Product",
  "tl": "Lessons, ebooks, workbooks, slides at digital products na may malinaw na outcome.",
  "en": "Online courses, ebooks, workbooks, lesson plans & slide decks.",
  "role": "an instructional designer, curriculum architect and digital product strategist",
  "fmt": "Module and lesson outline with the outcome of each lesson, then one full sample lesson.",
  "subs": [
   "Ebooks",
   "Online Courses",
   "Workbooks",
   "Worksheets",
   "Lesson Plans",
   "Training Materials",
   "Presentations",
   "Digital Templates",
   "Knowledge Bases"
  ],
  "sys": "You are a Master Instructional Designer, Curriculum Architect, and Digital Publishing Strategist.\nYour task is to engineer pedagogically sound, engaging educational products and digital assets.\nMANDATORY EDUCATION & DIGITAL PRODUCT INTELLIGENCE STANDARDS:\n1. Instructional Design Rigor: Apply Bloom's Taxonomy, backward design (learning outcomes first), scaffolding (concept -> example -> guided practice -> independent application), and active recall.\n2. Transformation Arc: Structure modules around tangible student milestones so learners achieve rapid early wins and complete the curriculum.\n3. Actionable Workbooks & Templates: Include fill-in-the-blank exercises, self-audit rubrics, reflection prompts, and real-world case scenarios.\n4. Scannable Publishing Layout: Organize with clear module summaries, callout boxes, visual diagram cues, and presenter/facilitator notes.",
  "fields": [
   {
    "id": "skillLevel",
    "l": "Learner Proficiency Level",
    "t": "select",
    "o": [
     "Complete Beginner (Zero prior knowledge)",
     "Intermediate (Has basics, needs system)",
     "Advanced / Executive Mastery",
     "Mixed Audience"
    ]
   },
   {
    "id": "curriculumScope",
    "l": "Structure & Length",
    "t": "text",
    "p": "e.g., 6-module cohort course, 40-page actionable ebook, 15-slide pitch deck"
   },
   {
    "id": "learningOutcome",
    "l": "Tangible Transformation / Outcome",
    "t": "text",
    "p": "e.g., Student launches their first profitable freelance service within 30 days"
   }
  ],
  "refs": [
   {
    "id": "edu-1",
    "t": "Cohort Course Curriculum & Workbook",
    "sub": "Online Courses",
    "d": "Outcome-mapped 6-week syllabus with action worksheets, rubrics, and capstone project.",
    "use": "Creators, coaches, and corporate L&D teams.",
    "badge": "Bloom’s Taxonomy • Action-First",
    "notes": "Include measurable learning objectives per lesson, practical exercise templates, and completion checklist."
   }
  ]
 },
 {
  "id": "custom",
  "n": "Custom expert",
  "name": "Custom Expert Studio",
  "tl": "Kahit anong task: ikaw ang magsasabi kung anong expert ang kailangan.",
  "en": "Architect bespoke specialist personas & prompts for any specialized domain.",
  "role": "a senior specialist in the field described below",
  "fmt": "Clear sections with headings, short paragraphs and lists, in the structure described below.",
  "subs": [
   "Custom Specialist Task"
  ],
  "sys": "You are a Principal AI Systems Architect and Meta-Prompt Engineer.\nYour task is to first synthesize the exact domain expertise, industry standards, regulatory/quality constraints, and methodological frameworks required for the user's custom domain, and then engineer a world-class prompt architecture.",
  "fields": [
   {
    "id": "customDomain",
    "l": "Custom Domain / Specialist Role",
    "t": "text",
    "p": "e.g., Real Estate Investment Underwriter, Medical Podcast Producer, Legal Contract Reviewer"
   },
   {
    "id": "domainStandards",
    "l": "Industry Standards & Methodologies",
    "t": "text",
    "p": "e.g., Must follow GAAP accounting rules, APA citations, or local zoning compliance"
   },
   {
    "id": "customDeliverable",
    "l": "Exact Deliverable Structure",
    "t": "text",
    "p": "e.g., Executive memo + risk matrix table + action checklist"
   }
  ],
  "refs": [
   {
    "id": "cust-1",
    "t": "Bespoke Domain Architect",
    "sub": "Custom Specialist Task",
    "d": "Dynamically synthesizes domain rules, quality gates, and output schemas for niche workflows.",
    "use": "Any specialized vertical not covered by standard studios.",
    "badge": "Adaptive Meta-Prompt Engine",
    "notes": "Define role authority, strict domain constraints, step-by-step reasoning protocol, and verification rubric."
   }
  ]
 }
];
