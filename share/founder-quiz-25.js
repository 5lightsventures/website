// 5Lights Ventures – Founder Quiz ("The 9 minute quiz"), as live at 5lightsventures.com/quiz.html (copied 2026-12-19).
// 25 questions in ONE continuous sequence (no sections), in the exact order shown on the site ("Question 1 of 25" ...).
// Each answer is [text, light]; lights: secret, model, market, team, resources. Answer order is shuffled on screen.
// People may pick up to 2 answers per question (MAX_ANSWERS).
// Scoring: count picks per Light. Cut-offs assume 1 pick per question, so scale a count by 25 / total picks.
// Ties: the Light picked more often on questions marked tiebreak:true ranks higher.
// LIGHTS = result profiles (same as lights.js); MORE = extra profile text (high/low/partner); ORDER = Light order.
window.FOUNDER_QUIZ = {
 "MAX_ANSWERS": 2,
 "ORDER": [
  "secret",
  "model",
  "market",
  "team",
  "resources"
 ],
 "QUESTIONS": [
  {
   "n": 1,
   "q": "You read about a fast-growing industry. What catches your attention first?",
   "a": [
    [
     "The problem everyone in it is still working around.",
     "secret"
    ],
    [
     "Where the money in it is really made.",
     "model"
    ],
    [
     "Which customers are switching, and why.",
     "market"
    ],
    [
     "The people and companies doing the most interesting work.",
     "team"
    ],
    [
     "Who is funding it and what technology it runs on.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 2,
   "q": "A plan you believed in isn’t working. What do you question first?",
   "a": [
    [
     "Whether we understood the problem correctly.",
     "secret"
    ],
    [
     "Whether the way we charge and deliver makes sense.",
     "model"
    ],
    [
     "Whether we chose the right customers and message.",
     "market"
    ],
    [
     "Whether the right people are in the right roles.",
     "team"
    ],
    [
     "Whether we gave it enough money, time and tools.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 3,
   "q": "Which compliment would mean the most to you?",
   "a": [
    [
     "“You saw it before anyone else.”",
     "secret"
    ],
    [
     "“You made it work financially.”",
     "model"
    ],
    [
     "“Customers love what you built.”",
     "market"
    ],
    [
     "“You’re the best leader I’ve worked for.”",
     "team"
    ],
    [
     "“You made it happen with almost nothing.”",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 4,
   "q": "Which part of building something gives you the most energy?",
   "a": [
    [
     "The early stage of discovery.",
     "secret"
    ],
    [
     "Designing how it all fits together.",
     "model"
    ],
    [
     "Launching and seeing customers respond.",
     "market"
    ],
    [
     "Watching people grow into their roles.",
     "team"
    ],
    [
     "Securing what we need to grow.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 5,
   "q": "When you visit somewhere new, what do you tend to notice?",
   "a": [
    [
     "Problems the locals have stopped seeing.",
     "secret"
    ],
    [
     "How local businesses price things and make a living.",
     "model"
    ],
    [
     "What people buy, and where and how they buy it.",
     "market"
    ],
    [
     "How people work together and treat each other.",
     "team"
    ],
    [
     "What is scarce, what is plentiful and who controls it.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 6,
   "q": "In a group project, which role do you naturally take?",
   "a": [
    [
     "The one who reframes the problem.",
     "secret"
    ],
    [
     "The one who builds the plan and structure.",
     "model"
    ],
    [
     "The one who presents and persuades.",
     "market"
    ],
    [
     "The one who keeps everyone aligned and motivated.",
     "team"
    ],
    [
     "The one who finds what the group is missing.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 7,
   "q": "A deadline is about to slip. You…",
   "a": [
    [
     "Look for a smarter way to solve it, not just a faster one.",
     "secret"
    ],
    [
     "Cut the scope to what matters most.",
     "model"
    ],
    [
     "Talk to the customer and reset expectations.",
     "market"
    ],
    [
     "Rally the team and remove what is blocking them.",
     "team"
    ],
    [
     "Bring in extra people, tools or outside help.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 8,
   "q": "Which sentence describes your best work?",
   "a": [
    [
     "I find the question worth answering.",
     "secret"
    ],
    [
     "I design the system that answers it.",
     "model"
    ],
    [
     "I bring the answer to the people who need it.",
     "market"
    ],
    [
     "I bring together the people who make it happen.",
     "team"
    ],
    [
     "I secure what it takes to get it done.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 9,
   "q": "Before a big decision, whose input do you look for first?",
   "a": [
    [
     "My own, after time alone with the problem.",
     "secret"
    ],
    [
     "Someone who can test the numbers.",
     "model"
    ],
    [
     "Customers, or the people who sell to them.",
     "market"
    ],
    [
     "The people who will carry it out.",
     "team"
    ],
    [
     "An advisor, investor or expert in my network.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 10,
   "q": "A colleague is struggling. Your instinct is to…",
   "a": [
    [
     "Help them see the problem differently.",
     "secret"
    ],
    [
     "Help them break the work into a clear process.",
     "model"
    ],
    [
     "Remind them who the work is for and why it matters.",
     "market"
    ],
    [
     "Listen, encourage them and find them support.",
     "team"
    ],
    [
     "Get them the tools, budget or help they need.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 11,
   "q": "Which kind of accomplishment are you proudest of?",
   "a": [
    [
     "Solving a problem in a way no one expected.",
     "secret"
    ],
    [
     "Turning something unprofitable into something that paid.",
     "model"
    ],
    [
     "Winning a customer, audience or deal others couldn’t.",
     "market"
    ],
    [
     "Building or leading a group that did great work.",
     "team"
    ],
    [
     "Pulling together money, people or tools from scratch.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 12,
   "q": "Which kind of opportunity excites you most?",
   "a": [
    [
     "Something nobody has tried before.",
     "secret"
    ],
    [
     "An old business that could be run a much better way.",
     "model"
    ],
    [
     "A group of customers everyone else ignores.",
     "market"
    ],
    [
     "A chance to build something with people you admire.",
     "team"
    ],
    [
     "An underused asset, network or technology waiting to be put to work.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 13,
   "q": "Which kind of information do you trust most?",
   "a": [
    [
     "Patterns I notice that others dismiss.",
     "secret"
    ],
    [
     "A clear analysis of costs, prices and margins.",
     "model"
    ],
    [
     "What customers actually do, not just what they say.",
     "market"
    ],
    [
     "The judgment of people I have worked with closely.",
     "team"
    ],
    [
     "Advice from experts who have done it before.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 14,
   "q": "An important customer complains loudly. Your first thought?",
   "a": [
    [
     "This may point to a deeper problem we missed.",
     "secret"
    ],
    [
     "What will fixing this cost, and who pays for it?",
     "model"
    ],
    [
     "Win them back and protect our reputation.",
     "market"
    ],
    [
     "Who on the team can own this and fix it?",
     "team"
    ],
    [
     "Who is the expert or partner who can solve it fast?",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 15,
   "q": "5 years from now, what would make you proudest?",
   "a": [
    [
     "Having created something truly new.",
     "secret"
    ],
    [
     "Having built a business that grows profitably.",
     "model"
    ],
    [
     "Having thousands of loyal customers.",
     "market"
    ],
    [
     "Having developed leaders who go on to do great things.",
     "team"
    ],
    [
     "Having built the capital and network that power many ventures.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 16,
   "q": "You must choose between two good opportunities. What tips the balance?",
   "a": [
    [
     "The one built on the more original insight.",
     "secret"
    ],
    [
     "The one with the clearer path to profit.",
     "model"
    ],
    [
     "The one customers are already asking for.",
     "market"
    ],
    [
     "The one with people I trust to deliver it.",
     "team"
    ],
    [
     "The one we can actually fund and equip.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 17,
   "q": "When you meet someone impressive, what goes through your mind?",
   "a": [
    [
     "What do they understand that I don’t?",
     "secret"
    ],
    [
     "How could their experience strengthen a business plan?",
     "model"
    ],
    [
     "Who could they help us reach?",
     "market"
    ],
    [
     "Would they be great to work alongside?",
     "team"
    ],
    [
     "What could they open up for us?",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 18,
   "q": "After a major setback, what helps you recover?",
   "a": [
    [
     "Finding the lesson that changes how I see things.",
     "secret"
    ],
    [
     "Rebuilding the plan step by step.",
     "model"
    ],
    [
     "Getting back in front of customers.",
     "market"
    ],
    [
     "The people around me.",
     "team"
    ],
    [
     "Knowing exactly who I can call for help.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 19,
   "q": "A friend shows you a product they love. You find yourself asking…",
   "a": [
    [
     "What did the inventor see before anyone else?",
     "secret"
    ],
    [
     "How do they make money on each one?",
     "model"
    ],
    [
     "How did you first hear about it?",
     "market"
    ],
    [
     "Who is behind it, and how did they get started?",
     "team"
    ],
    [
     "What did it take to build and launch it?",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 20,
   "q": "Which risk are you most willing to take?",
   "a": [
    [
     "Betting on an idea others think is wrong.",
     "secret"
    ],
    [
     "Changing how a business makes its money.",
     "model"
    ],
    [
     "Entering a market before it is proven.",
     "market"
    ],
    [
     "Giving a big role to someone untested.",
     "team"
    ],
    [
     "Committing capital or assets ahead of certainty.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 21,
   "q": "Cash will be tight for the next 3 months. You…",
   "a": [
    [
     "Look for a simpler version of the idea that still delivers.",
     "secret"
    ],
    [
     "Rework pricing and cut whatever doesn’t pay for itself.",
     "model"
    ],
    [
     "Push hard on sales to bring in revenue.",
     "market"
    ],
    [
     "Level with the team and decide together.",
     "team"
    ],
    [
     "Find bridge funding, trade deals or partners.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 22,
   "q": "If you wrote a book for founders, it would be about…",
   "a": [
    [
     "How to find an idea worth building.",
     "secret"
    ],
    [
     "How to design a business that scales.",
     "model"
    ],
    [
     "How to win and keep customers.",
     "market"
    ],
    [
     "How to build a team and culture that lasts.",
     "team"
    ],
    [
     "How to raise capital and build strategic partnerships.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 23,
   "q": "Which statement about new ideas sounds most like you?",
   "a": [
    [
     "The best ideas look strange at first.",
     "secret"
    ],
    [
     "An idea only matters if the numbers can work.",
     "model"
    ],
    [
     "An idea only matters if customers want it now.",
     "market"
    ],
    [
     "An idea is only as good as the people behind it.",
     "team"
    ],
    [
     "An idea needs the right backing to become real.",
     "resources"
    ]
   ],
   "tiebreak": false
  },
  {
   "n": 24,
   "q": "What do people most often thank you for?",
   "a": [
    [
     "A fresh way of looking at things.",
     "secret"
    ],
    [
     "Making a messy situation logical and workable.",
     "model"
    ],
    [
     "Connecting them with customers or an audience.",
     "market"
    ],
    [
     "Believing in them and helping them grow.",
     "team"
    ],
    [
     "An introduction or resource they needed.",
     "resources"
    ]
   ],
   "tiebreak": true
  },
  {
   "n": 25,
   "q": "A competitor copies your product. You…",
   "a": [
    [
     "Move on to the next insight they haven’t seen.",
     "secret"
    ],
    [
     "Compete with a cost or business model they can’t match.",
     "model"
    ],
    [
     "Deepen customer loyalty and reach new customers first.",
     "market"
    ],
    [
     "Rely on a team they can’t copy.",
     "team"
    ],
    [
     "Lock in the partners and supply they would need.",
     "resources"
    ]
   ],
   "tiebreak": true
  }
 ],
 "LIGHTS": {
  "secret": {
   "name": "Secret",
   "who": "The Visionary",
   "tag": "You see what others miss, and you trust it before anyone else does.",
   "strengths": [
    "Spotting the insight hidden in plain sight",
    "Conviction when the room has doubts",
    "Turning a hunch into a mission"
   ],
   "blind": "An idea is not yet a business. Pair your insight with a partner who obsesses over the model and the numbers.",
   "tip": "Write your secret in one sentence. If a stranger can repeat it back, you are ready to build on it.",
   "grow": "Sharpen your insight: write down what you know about your market that most people don’t, and test it with 5 conversations."
  },
  "model": {
   "name": "Model",
   "who": "The Architect",
   "tag": "You design the engine: how value is created, delivered and paid for, and how it scales.",
   "strengths": [
    "Making the economics work",
    "Designing systems that run without you",
    "Finding the lever others overlook"
   ],
   "blind": "A perfect model can wait too long for perfect data. Get in front of customers early and let them break it.",
   "tip": "Ask who benefits most from your product, and whether they could be the one who pays.",
   "grow": "Strengthen your model: map who pays, who benefits and what each sale costs you, then find the one number that would change everything."
  },
  "market": {
   "name": "Market",
   "who": "The Rainmaker",
   "tag": "You know who the customer is, how to reach them and when the moment is right.",
   "strengths": [
    "Reading customers and timing",
    "Building channels and partnerships",
    "Telling a story people want to buy"
   ],
   "blind": "Demand can outrun delivery. Make sure operations and the team can keep the promises you make.",
   "tip": "Map the one channel that could bring you customers by the thousands, not one at a time.",
   "grow": "Strengthen your market light: talk to 10 target customers this month and learn exactly how they buy today."
  },
  "team": {
   "name": "Team",
   "who": "The Captain",
   "tag": "You build the people who build the company, and they would follow you anywhere.",
   "strengths": [
    "Recruiting and keeping great people",
    "Creating a culture that executes",
    "Earning trust through hard times"
   ],
   "blind": "Protecting harmony can delay hard calls. Great teams also need clear decisions and accountability.",
   "tip": "Name the one hire who would change your next 12 months, and start that conversation this week.",
   "grow": "Strengthen your team light: identify the role you most need filled and the person who could fill it, then start the conversation."
  },
  "resources": {
   "name": "Resources",
   "who": "The Builder",
   "tag": "You make something out of nothing: capital, tools, networks and expertise appear when you need them.",
   "strengths": [
    "Resourcefulness under pressure",
    "Raising and stretching capital",
    "Opening doors through your network"
   ],
   "blind": "Having what you need is not the same as knowing where to aim it. Keep the vision and the customer at the center.",
   "tip": "List your 5 most valuable relationships and the one ask that would help each of them, and you, the most.",
   "grow": "Strengthen your resources: list what you need in the next 6 months (people, tools, capital) and who could help you get each one."
  }
 },
 "MORE": {
  "secret": {
   "focus": "innovation, discovery and finding the opportunity others miss",
   "partner": "brings original insight: they question assumptions, spot unmet problems and keep the venture distinctive.",
   "high": "You look for the overlooked problem and trust insights that others dismiss.",
   "mid": "You value fresh thinking, but you don’t always lead with it.",
   "low": "You tend to build on proven ideas rather than hunt for new ones."
  },
  "model": {
   "focus": "business models, economics, strategy and scale",
   "partner": "brings commercial design: pricing, unit economics, strategy and a plan that scales.",
   "high": "You think in systems and numbers, and you want to know how the venture pays and grows.",
   "mid": "You check the economics when it matters, without letting them lead every choice.",
   "low": "You tend to start with the idea or the people and work out the numbers later."
  },
  "market": {
   "focus": "customers, marketing, sales and distribution",
   "partner": "brings the customer: they know who buys, why, and how to reach them at scale.",
   "high": "You start with the customer and you are energized by selling and getting traction.",
   "mid": "You listen to customers, though you don’t always put selling first.",
   "low": "You tend to focus on building the thing before you focus on who will buy it."
  },
  "team": {
   "focus": "leadership, talent, organization and culture",
   "partner": "brings people leadership: they recruit, develop and keep a team that executes.",
   "high": "You lead through people, and you measure success by how well others grow and perform.",
   "mid": "You care about people and culture while keeping an eye on the work itself.",
   "low": "You tend to rely on your own effort more than on building others around you."
  },
  "resources": {
   "focus": "capital, technology, expertise and strategic relationships",
   "partner": "brings resources: capital, technology, expertise and the relationships that open doors.",
   "high": "You make things happen by finding the money, tools, experts and partners a venture needs.",
   "mid": "You can mobilize resources when needed, though it isn’t always your first move.",
   "low": "You tend to work with what you have rather than go out and secure more."
  }
 }
};
