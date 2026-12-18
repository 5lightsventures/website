// 5Lights Ventures – Founder Aptitude Quiz ("The 9 minute quiz"), the quiz live at 5lightsventures.com/quiz.html.
// 25 questions in 5 parts. Each answer is [text, light]; lights are secret, model, market, team, resources.
// Up to 2 answers allowed per question; answer order is shuffled on screen. Copied from quiz.html on 2026-12-18.
window.APTITUDE_QUIZ = (function(){
const LIGHTS = {
  secret:   {name:'Secret',    who:'The Visionary', tag:'You see what others miss, and you trust it before anyone else does.',
    strengths:['Spotting the insight hidden in plain sight','Conviction when the room has doubts','Turning a hunch into a mission'],
    blind:'An idea is not yet a business. Pair your insight with a partner who obsesses over the model and the numbers.',
    tip:'Write your secret in one sentence. If a stranger can repeat it back, you are ready to build on it.',
    grow:'Sharpen your insight: write down what you know about your market that most people don’t, and test it with 5 conversations.'},
  model:    {name:'Model',     who:'The Architect', tag:'You design the engine: how value is created, delivered and paid for, and how it scales.',
    strengths:['Making the economics work','Designing systems that run without you','Finding the lever others overlook'],
    blind:'A perfect model can wait too long for perfect data. Get in front of customers early and let them break it.',
    tip:'Ask who benefits most from your product, and whether they could be the one who pays.',
    grow:'Strengthen your model: map who pays, who benefits and what each sale costs you, then find the one number that would change everything.'},
  market:   {name:'Market',    who:'The Rainmaker', tag:'You know who the customer is, how to reach them and when the moment is right.',
    strengths:['Reading customers and timing','Building channels and partnerships','Telling a story people want to buy'],
    blind:'Demand can outrun delivery. Make sure operations and the team can keep the promises you make.',
    tip:'Map the one channel that could bring you customers by the thousands, not one at a time.',
    grow:'Strengthen your market light: talk to 10 target customers this month and learn exactly how they buy today.'},
  team:     {name:'Team',      who:'The Captain',   tag:'You build the people who build the company, and they would follow you anywhere.',
    strengths:['Recruiting and keeping great people','Creating a culture that executes','Earning trust through hard times'],
    blind:'Protecting harmony can delay hard calls. Great teams also need clear decisions and accountability.',
    tip:'Name the one hire who would change your next 12 months, and start that conversation this week.',
    grow:'Strengthen your team light: identify the role you most need filled and the person who could fill it, then start the conversation.'},
  resources:{name:'Resources', who:'The Builder',   tag:'You make something out of nothing: capital, tools, networks and expertise appear when you need them.',
    strengths:['Resourcefulness under pressure','Raising and stretching capital','Opening doors through your network'],
    blind:'Having what you need is not the same as knowing where to aim it. Keep the vision and the customer at the center.',
    tip:'List your 5 most valuable relationships and the one ask that would help each of them, and you, the most.',
    grow:'Strengthen your resources: list what you need in the next 6 months (people, tools, capital) and who could help you get each one.'}
};

const ORDER = ['secret','model','market','team','resources'];
const ART = {
 sunrise:'<rect width="780" height="300" fill="#153D35"/><circle cx="600" cy="112" r="104" fill="#FFDD6E" opacity="0.09"/><circle cx="600" cy="112" r="90" fill="#FFDD6E" opacity="0.15"/><circle cx="600" cy="112" r="76" fill="#FFDD6E" opacity="0.24"/><circle cx="600" cy="112" r="62" fill="#FFDD6E" opacity="0.4"/><circle cx="600" cy="112" r="48" fill="#FFDD6E" opacity="1"/><text x="600" y="120" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="22" fill="#153D35">5Lights</text><rect y="220" width="780" height="80" fill="#1A4A40"/><rect x="140" y="170" width="300" height="14" rx="4" fill="#E7CB8C"/><rect x="160" y="184" width="10" height="70" fill="#E7CB8C"/><rect x="410" y="184" width="10" height="70" fill="#E7CB8C"/><rect x="190" y="118" width="110" height="52" rx="6" fill="#E4E9E2"/><rect x="300" y="160" width="40" height="10" fill="#E4E9E2"/><path d="M360 150 h40 v20 h-40z" fill="#F6F2E6"/><path d="M400 154 q14 6 0 12" stroke="#F6F2E6" stroke-width="4" fill="none"/><path d="M372 140 q6-10 0-18 M386 140 q6-10 0-18" stroke="#E4E9E2" stroke-width="3" fill="none" stroke-linecap="round"/>',
 chess:'<rect width="780" height="300" fill="#153D35"/><g opacity=".25" fill="#E4E9E2"><rect x="190" y="230" width="400" height="20"/></g><path d="M300 230 h80 l-8-30 h-64z M318 200 q-10-60 30-90 q30 10 22 40 l-20 10 q30 10 22 40z" fill="#F6E3A8"/><g fill="#C3CEC6"><path d="M440 230 h70 l-6-24 h-58z"/><rect x="458" y="150" width="34" height="56" rx="6"/><circle cx="475" cy="138" r="18"/></g><g fill="#C3CEC6" opacity=".6"><path d="M540 230 h50 l-5-18 h-40z"/><rect x="553" y="175" width="24" height="37" rx="5"/><circle cx="565" cy="166" r="12"/></g>',
 fork:'<rect width="780" height="300" fill="#153D35"/><path d="M390 300 L390 190 L250 70 M390 190 L530 70" stroke="#E7CB8C" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M390 300 L390 190 L250 70 M390 190 L530 70" stroke="#153D35" stroke-width="3" stroke-dasharray="12 14" fill="none"/><rect x="384" y="110" width="12" height="80" fill="#E4E9E2"/><path d="M396 118 h70 l14 12 l-14 12 h-70z" fill="#F6E3A8"/><path d="M384 150 h-70 l-14 12 l14 12 h70z" fill="#E4E9E2"/><text x="610" y="90" font-family="Georgia,serif" font-size="70" fill="#F6E3A8" opacity=".85">?</text>',
 pitch:'<rect width="780" height="300" fill="#153D35"/><rect x="200" y="40" width="380" height="200" rx="8" fill="#F6F2E6"/><rect x="230" y="190" width="40" height="30" fill="#C3CEC6"/><rect x="290" y="160" width="40" height="60" fill="#C3CEC6"/><rect x="350" y="120" width="40" height="100" fill="#B38B49"/><rect x="410" y="80" width="40" height="140" fill="#E7CB8C"/><path d="M240 170 L310 140 L370 100 L470 60" stroke="#153D35" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="470" cy="60" r="8" fill="#153D35"/><rect x="380" y="240" width="20" height="40" fill="#E4E9E2"/><circle cx="640" cy="140" r="18" fill="#E4E9E2"/><path d="M640 160 v60 M620 190 l-20-40" stroke="#E4E9E2" stroke-width="10" stroke-linecap="round"/>',
 clock:'<rect width="780" height="300" fill="#153D35"/><circle cx="390" cy="150" r="100" fill="#F6F2E6"/><circle cx="390" cy="150" r="100" fill="none" stroke="#E7CB8C" stroke-width="10"/><g stroke="#153D35" stroke-width="4" stroke-linecap="round"><path d="M390 62 v14 M390 224 v14 M302 150 h14 M464 150 h14"/></g><path d="M390 150 V92" stroke="#153D35" stroke-width="7" stroke-linecap="round"/><path d="M390 150 L428 200" stroke="#B38B49" stroke-width="9" stroke-linecap="round"/><circle cx="390" cy="150" r="8" fill="#153D35"/><g fill="#F6E3A8"><path d="M560 70 l10 28 l28 10 l-28 10 l-10 28 l-10-28 l-28-10 l28-10z"/><path d="M210 190 l7 18 l18 7 l-18 7 l-7 18 l-7-18 l-18-7 l18-7z"/></g><text x="390" y="285" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="#E7CB8C">FRIDAY</text>',
 shelf:'<rect width="780" height="300" fill="#153D35"/><rect x="180" y="40" width="420" height="230" rx="6" fill="#1A4A40"/><rect x="180" y="140" width="420" height="10" fill="#E7CB8C"/><rect x="180" y="260" width="420" height="10" fill="#E7CB8C"/><g><rect x="200" y="70" width="26" height="70" fill="#F6E3A8"/><rect x="230" y="60" width="22" height="80" fill="#E4E9E2"/><rect x="256" y="80" width="30" height="60" fill="#B38B49"/><rect x="292" y="66" width="20" height="74" fill="#C3CEC6"/><rect x="330" y="96" width="80" height="44" rx="4" fill="#F6F2E6"/><path d="M340 128 l18-14 l16 8 l26-18" stroke="#153D35" stroke-width="4" fill="none"/><rect x="430" y="70" width="60" height="70" rx="4" fill="#E4E9E2"/><circle cx="450" cy="98" r="9" fill="#153D35"/><circle cx="472" cy="98" r="9" fill="#153D35"/><path d="M440 128 q20-16 40 0" stroke="#153D35" stroke-width="6" fill="none"/></g><g><rect x="210" y="196" width="60" height="64" rx="4" fill="#F6E3A8"/><rect x="220" y="206" width="40" height="6" fill="#7E6230"/><rect x="220" y="218" width="30" height="6" fill="#7E6230"/><rect x="290" y="180" width="24" height="80" fill="#C3CEC6"/><rect x="318" y="170" width="28" height="90" fill="#E7CB8C"/><path d="M400 250 l30-60 l12 6 l-30 60z" fill="#E4E9E2"/><circle cx="520" cy="230" r="28" fill="#B38B49"/><circle cx="520" cy="230" r="10" fill="#1A4A40"/></g>',
 badge:'<rect width="780" height="300" fill="#153D35"/><path d="M370 20 h40 v60 h-40z" fill="#C3CEC6"/><rect x="250" y="70" width="280" height="190" rx="16" fill="#F6F2E6"/><rect x="250" y="70" width="280" height="56" rx="16" fill="#E7CB8C"/><rect x="250" y="110" width="280" height="16" fill="#E7CB8C"/><text x="390" y="106" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="22" fill="#1C2B27">HELLO, I AM</text><text x="390" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#153D35">the founder who…</text><path d="M300 225 h180" stroke="#C3CEC6" stroke-width="4" stroke-dasharray="6 8"/>',
 night:'<rect width="780" height="300" fill="#102D28"/><circle cx="560" cy="90" r="50" fill="#F6E3A8"/><circle cx="582" cy="76" r="46" fill="#102D28"/><g fill="#E4E9E2"><circle cx="150" cy="60" r="3"/><circle cx="260" cy="110" r="2"/><circle cx="420" cy="50" r="3"/><circle cx="680" cy="170" r="2"/><circle cx="90" cy="160" r="2"/><circle cx="350" cy="30" r="2"/></g><rect y="230" width="780" height="70" fill="#0C2420"/><rect x="250" y="150" width="280" height="80" rx="10" fill="#153D35"/><rect x="270" y="130" width="240" height="40" rx="18" fill="#E4E9E2"/><rect x="320" y="120" width="70" height="30" rx="12" fill="#F6F2E6"/><text x="560" y="210" font-family="Georgia,serif" font-size="34" fill="#E7CB8C">z z z ?</text>'
};


// Extra profile text for each Light
const MORE = {
  secret:   {focus:'innovation, discovery and finding the opportunity others miss',
    partner:'brings original insight: they question assumptions, spot unmet problems and keep the venture distinctive.',
    high:'You look for the overlooked problem and trust insights that others dismiss.',
    mid:'You value fresh thinking, but you don’t always lead with it.',
    low:'You tend to build on proven ideas rather than hunt for new ones.'},
  model:    {focus:'business models, economics, strategy and scale',
    partner:'brings commercial design: pricing, unit economics, strategy and a plan that scales.',
    high:'You think in systems and numbers, and you want to know how the venture pays and grows.',
    mid:'You check the economics when it matters, without letting them lead every choice.',
    low:'You tend to start with the idea or the people and work out the numbers later.'},
  market:   {focus:'customers, marketing, sales and distribution',
    partner:'brings the customer: they know who buys, why, and how to reach them at scale.',
    high:'You start with the customer and you are energized by selling and getting traction.',
    mid:'You listen to customers, though you don’t always put selling first.',
    low:'You tend to focus on building the thing before you focus on who will buy it.'},
  team:     {focus:'leadership, talent, organization and culture',
    partner:'brings people leadership: they recruit, develop and keep a team that executes.',
    high:'You lead through people, and you measure success by how well others grow and perform.',
    mid:'You care about people and culture while keeping an eye on the work itself.',
    low:'You tend to rely on your own effort more than on building others around you.'},
  resources:{focus:'capital, technology, expertise and strategic relationships',
    partner:'brings resources: capital, technology, expertise and the relationships that open doors.',
    high:'You make things happen by finding the money, tools, experts and partners a venture needs.',
    mid:'You can mobilize resources when needed, though it isn’t always your first move.',
    low:'You tend to work with what you have rather than go out and secure more.'}
};

const PARTS = [
  {name:'How you see opportunities', art:'sunrise'},
  {name:'How you make decisions', art:'fork'},
  {name:'How you work with people', art:'badge'},
  {name:'How you handle pressure', art:'clock'},
  {name:'What drives you', art:'pitch'}
];
const ARTS = ['sunrise','chess','fork','pitch','clock','shelf','badge','night'];

// 25 questions, 5 per part. Each answer: [text, light]. Order is shuffled on screen.
const Q = [
 // Part 1: opportunities
 ['You read about a fast-growing industry. What catches your attention first?',[
  ['The problem everyone in it is still working around.','secret'],['Where the money in it is really made.','model'],['Which customers are switching, and why.','market'],['The people and companies doing the most interesting work.','team'],['Who is funding it and what technology it runs on.','resources']]],
 ['A friend shows you a product they love. You find yourself asking…',[
  ['What did the inventor see before anyone else?','secret'],['How do they make money on each one?','model'],['How did you first hear about it?','market'],['Who is behind it, and how did they get started?','team'],['What did it take to build and launch it?','resources']]],
 ['Which kind of opportunity excites you most?',[
  ['Something nobody has tried before.','secret'],['An old business that could be run a much better way.','model'],['A group of customers everyone else ignores.','market'],['A chance to build something with people you admire.','team'],['An underused asset, network or technology waiting to be put to work.','resources']]],
 ['When you visit somewhere new, what do you tend to notice?',[
  ['Problems the locals have stopped seeing.','secret'],['How local businesses price things and make a living.','model'],['What people buy, and where and how they buy it.','market'],['How people work together and treat each other.','team'],['What is scarce, what is plentiful and who controls it.','resources']]],
 ['Which statement about new ideas sounds most like you?',[
  ['The best ideas look strange at first.','secret'],['An idea only matters if the numbers can work.','model'],['An idea only matters if customers want it now.','market'],['An idea is only as good as the people behind it.','team'],['An idea needs the right backing to become real.','resources']]],
 // Part 2: decisions
 ['You must choose between two good opportunities. What tips the balance?',[
  ['The one built on the more original insight.','secret'],['The one with the clearer path to profit.','model'],['The one customers are already asking for.','market'],['The one with people I trust to deliver it.','team'],['The one we can actually fund and equip.','resources']]],
 ['Before a big decision, whose input do you look for first?',[
  ['My own, after time alone with the problem.','secret'],['Someone who can test the numbers.','model'],['Customers, or the people who sell to them.','market'],['The people who will carry it out.','team'],['An advisor, investor or expert in my network.','resources']]],
 ['A plan you believed in isn’t working. What do you question first?',[
  ['Whether we understood the problem correctly.','secret'],['Whether the way we charge and deliver makes sense.','model'],['Whether we chose the right customers and message.','market'],['Whether the right people are in the right roles.','team'],['Whether we gave it enough money, time and tools.','resources']]],
 ['Which risk are you most willing to take?',[
  ['Betting on an idea others think is wrong.','secret'],['Changing how a business makes its money.','model'],['Entering a market before it is proven.','market'],['Giving a big role to someone untested.','team'],['Committing capital or assets ahead of certainty.','resources']]],
 ['Which kind of information do you trust most?',[
  ['Patterns I notice that others dismiss.','secret'],['A clear analysis of costs, prices and margins.','model'],['What customers actually do, not just what they say.','market'],['The judgment of people I have worked with closely.','team'],['Advice from experts who have done it before.','resources']]],
 // Part 3: people
 ['In a group project, which role do you naturally take?',[
  ['The one who reframes the problem.','secret'],['The one who builds the plan and structure.','model'],['The one who presents and persuades.','market'],['The one who keeps everyone aligned and motivated.','team'],['The one who finds what the group is missing.','resources']]],
 ['What do people most often thank you for?',[
  ['A fresh way of looking at things.','secret'],['Making a messy situation logical and workable.','model'],['Connecting them with customers or an audience.','market'],['Believing in them and helping them grow.','team'],['An introduction or resource they needed.','resources']]],
 ['When you meet someone impressive, what goes through your mind?',[
  ['What do they understand that I don’t?','secret'],['How could their experience strengthen a business plan?','model'],['Who could they help us reach?','market'],['Would they be great to work alongside?','team'],['What could they open up for us?','resources']]],
 ['A colleague is struggling. Your instinct is to…',[
  ['Help them see the problem differently.','secret'],['Help them break the work into a clear process.','model'],['Remind them who the work is for and why it matters.','market'],['Listen, encourage them and find them support.','team'],['Get them the tools, budget or help they need.','resources']]],
 ['Which compliment would mean the most to you?',[
  ['“You saw it before anyone else.”','secret'],['“You made it work financially.”','model'],['“Customers love what you built.”','market'],['“You’re the best leader I’ve worked for.”','team'],['“You made it happen with almost nothing.”','resources']]],
 // Part 4: pressure
 ['Cash will be tight for the next 3 months. You…',[
  ['Look for a simpler version of the idea that still delivers.','secret'],['Rework pricing and cut whatever doesn’t pay for itself.','model'],['Push hard on sales to bring in revenue.','market'],['Level with the team and decide together.','team'],['Find bridge funding, trade deals or partners.','resources']]],
 ['An important customer complains loudly. Your first thought?',[
  ['This may point to a deeper problem we missed.','secret'],['What will fixing this cost, and who pays for it?','model'],['Win them back and protect our reputation.','market'],['Who on the team can own this and fix it?','team'],['Who is the expert or partner who can solve it fast?','resources']]],
 ['A deadline is about to slip. You…',[
  ['Look for a smarter way to solve it, not just a faster one.','secret'],['Cut the scope to what matters most.','model'],['Talk to the customer and reset expectations.','market'],['Rally the team and remove what is blocking them.','team'],['Bring in extra people, tools or outside help.','resources']]],
 ['A competitor copies your product. You…',[
  ['Move on to the next insight they haven’t seen.','secret'],['Compete with a cost or business model they can’t match.','model'],['Deepen customer loyalty and reach new customers first.','market'],['Rely on a team they can’t copy.','team'],['Lock in the partners and supply they would need.','resources']]],
 ['After a major setback, what helps you recover?',[
  ['Finding the lesson that changes how I see things.','secret'],['Rebuilding the plan step by step.','model'],['Getting back in front of customers.','market'],['The people around me.','team'],['Knowing exactly who I can call for help.','resources']]],
 // Part 5: drive
 ['Which kind of accomplishment are you proudest of?',[
  ['Solving a problem in a way no one expected.','secret'],['Turning something unprofitable into something that paid.','model'],['Winning a customer, audience or deal others couldn’t.','market'],['Building or leading a group that did great work.','team'],['Pulling together money, people or tools from scratch.','resources']]],
 ['Which part of building something gives you the most energy?',[
  ['The early stage of discovery.','secret'],['Designing how it all fits together.','model'],['Launching and seeing customers respond.','market'],['Watching people grow into their roles.','team'],['Securing what we need to grow.','resources']]],
 ['If you wrote a book for founders, it would be about…',[
  ['How to find an idea worth building.','secret'],['How to design a business that scales.','model'],['How to win and keep customers.','market'],['How to build a team and culture that lasts.','team'],['How to raise capital and build strategic partnerships.','resources']]],
 ['5 years from now, what would make you proudest?',[
  ['Having created something truly new.','secret'],['Having built a business that grows profitably.','model'],['Having thousands of loyal customers.','market'],['Having developed leaders who go on to do great things.','team'],['Having built the capital and network that power many ventures.','resources']]],
 ['Which sentence describes your best work?',[
  ['I find the question worth answering.','secret'],['I design the system that answers it.','model'],['I bring the answer to the people who need it.','market'],['I bring together the people who make it happen.','team'],['I secure what it takes to get it done.','resources']]]
];
return {LIGHTS, ORDER, ART, MORE, PARTS, ARTS, Q, MAX_ANSWERS: 2};
})();
