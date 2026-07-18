
export const STOPWORDS = new Set(
  `a about above after again against all am an and any are aren't as at be because been before
  being below between both but by can't cannot could couldn't did didn't do does doesn't doing
  don't down during each few for from further had hadn't has hasn't have haven't having he he'd
  he'll he's her here here's hers herself him himself his how how's i i'd i'll i'm i've if in into
  is isn't it it's its itself let's me more most mustn't my myself no nor not of off on once only
  or other ought our ours ourselves out over own same shan't she she'd she'll she's should
  shouldn't so some such than that that's the their theirs them themselves then there there's
  these they they'd they'll they're they've this those through to too under until up very was
  wasn't we we'd we'll we're we've were weren't what what's when when's where where's which while
  who who's whom why why's with won't would wouldn't you you'd you'll you're you've your yours
  yourself yourselves will also using use used etc within across per role team work years
  experience`
    .split(/\s+/)
    .filter(Boolean)
);

export const SKILL_BANK = [
  "javascript","typescript","python","java","c++","c#","go","rust","swift","kotlin","ruby","php",
  "html","css","sql","nosql","react","angular","vue","node.js","express","next.js","django","flask",
  "spring boot","rest api","graphql","microservices","docker","kubernetes","aws","azure","gcp",
  "terraform","ci/cd","devops","git","github","gitlab","linux","bash","jira","confluence","agile",
  "scrum","kanban","tensorflow","pytorch","machine learning","deep learning","data science",
  "data analysis","data visualization","tableau","power bi","excel","powerpoint","sql server",
  "mongodb","postgresql","mysql","redis","testing","automation","selenium","qa","figma","sketch",
  "photoshop","illustrator","adobe creative suite","ux research","wireframing","prototyping",
  "user testing","ui design","product design","project management","program management",
  "stakeholder management","cross-functional","budget management","forecasting","financial modeling",
  "accounting","gaap","auditing","risk management","compliance","supply chain","logistics",
  "inventory management","procurement","salesforce","hubspot","crm","erp","seo","sem",
  "content strategy","copywriting","email marketing","social media marketing","google analytics",
  "a/b testing","market research","brand strategy","public relations","negotiation",
  "business development","account management","client relations","customer service","sales",
  "recruiting","onboarding","payroll","training and development","performance management",
  "curriculum development","public speaking","technical writing","research","editing",
  "leadership","communication","teamwork","problem solving","critical thinking","time management",
  "mentoring","six sigma","lean manufacturing","quality assurance","clinical research",
  "patient care","pharmacology","laboratory techniques","statistics","forecasting",
];

export const ACTION_VERBS = new Set(
  `led managed built created designed developed launched implemented increased decreased reduced
  improved optimized streamlined automated spearheaded orchestrated negotiated delivered achieved
  generated drove scaled architected mentored coordinated executed established transformed
  accelerated pioneered restructured resolved analyzed forecasted presented trained supervised
  collaborated authored deployed migrated engineered facilitated championed initiated devised
  overhauled expanded`.split(/\s+/)
);

export const WEAK_PHRASES = [
  "responsible for",
  "duties included",
  "worked on",
  "helped with",
  "in charge of",
  "assisted with",
  "tasked with",
  "involved in",
  "participated in",
];

export const SECTION_HEADERS = [
  "summary",
  "objective",
  "experience",
  "work experience",
  "employment",
  "education",
  "skills",
  "projects",
  "certifications",
  "awards",
  "publications",
  "volunteer",
  "languages",
  "references",
];
