/* ==================================================================
   EDIT ME. Every word, number and link on the site lives here.
   1 LINKS & DATES   2 HERO   3 SECTIONS   4 TRACKS   5 JUDGING
   6 PRIZES & GALLERY   7 FAQ & FOOTER   8 REGISTER PAGE
   ================================================================== */
const CONFIG = {
  /* ---------- 1. LINKS & DATES ---------- */
  loophouseUrl: 'PASTE_LOOPHOUSE_LINK_HERE',   // <- your Loophouse registration link
  communityUrl: '',                            // WhatsApp / Discord group link (optional)
  deadline: '',                                // registration deadline, e.g. '2027-01-31T23:59:00+05:30' (blank = "dates soon")
  noDate: 'Dates will be announced soon',
  email: 'organizers@example.com',
  socials: [['Instagram','#'],['LinkedIn','#'],['X','#'],['Discord','#']],
  shareText: 'I just registered for Builders Challenge, a cryptography & blockchain innovation challenge! Join me:',

  /* ---------- 2. HERO ---------- */
  hashtag: '#BUILDERSCHALLENGE',
  org: 'RBU × BLOCKCHAIN',
  tagline: 'A CRYPTOGRAPHY & BLOCKCHAIN\nINNOVATION CHALLENGE',
  lead: 'Design, build, and showcase solutions that use cryptography and blockchain to create a more secure, private, and decentralized world.',
  heroBadges: ['Free to start', 'Open to all students'],
  // icon (people | cube | bolt | trophy), big text, label
  stats: [['people','8,500+','Student participants'],['cube','20+','Past innovations'],['bolt','12+','Challenge tracks'],['trophy','Prizes','& recognition']],
  ticker: ['ZERO-KNOWLEDGE PROOFS','SMART CONTRACTS','DECENTRALIZED IDENTITY','CRYPTOGRAPHY','DEFI','PRIVACY','CROSS-CHAIN','POST-QUANTUM','WEB3 FOR GOOD'],

  /* ---------- 3. SECTIONS: [depth tag, heading, sub text] ---------- */
  sections: {
    about:    ['0 – 50 m', 'What is Builders Challenge?', 'A student innovation challenge where cryptography and blockchain meet real problems.'],
    tracks:   ['50 – 200 m', 'Pick your island: 12 tracks', 'Every track is a different corner of the ocean. Tap a card to explore it.'],
    timeline: ['200 – 500 m', 'Follow the current', 'From registration to the final demo, here is how the challenge unfolds.'],
    judging:  ['500 – 700 m', 'How you will be judged', 'Clear criteria, experienced mentors, and a fair panel.'],
    prizes:   ['700 – 900 m', 'Treasure from the deep', 'Prize details will be shared soon. Every builder is recognized.'],
    past: ['900 – 950 m', 'Chain of Events', 'Each step of the challenge builds on the one before it, the same way blocks link up in a blockchain.'],
    faq:      ['950 m +', 'Questions from the dark', 'Still unsure? Start here, or write to us.']
  },
  aboutText: ['Builders Challenge is an RBU × Blockchain event for students who want to build real things with cryptography and blockchain.', 'You pick a track, form a team or go solo, and turn an idea into a working prototype with help from mentors. At the end you present to a panel of judges.', 'No experience needed. If you can learn fast and like solving problems, you belong here.'],
  flow: [['01','Design','Choose a problem in privacy, security or trust and plan your approach.'],['02','Build','Create a prototype: smart contracts, proofs, secure apps or developer tools.'],['03','Showcase','Demo live to judges and mentors and compete for recognition.']],
  why: [['Real problems','Work on challenges that matter, not toy examples.'],['Mentor support','Get guidance from people who build in this space.'],['More about BlockChain','Learn more about the technology behind the challenge.'],['Recognition','Prizes, certificates and a place in our builder community.']],

  /* ---------- 4. TRACKS: [number, title, category, short, description, ideas[]] ---------- */
  categories: ['All','Security','Finance & assets','Identity & data','Society & tools'],
  tracks: [
    ['01','Zero-knowledge proofs','Security','Prove without revealing.','Build systems that prove a statement is true without exposing the data behind it.',['Private age or eligibility checks','Anonymous credentials for events','Verifiable exam results without names']],
    ['02','Smart contract security','Security','Find and fix vulnerabilities.','Detect, prevent and fix weaknesses in on-chain code before attackers do.',['A beginner-friendly contract auditing tool','A visual explainer of common exploits','Automated test generators']],
    ['03','Post-quantum crypto','Security','Security for what comes next.','Explore cryptography that stays safe against future quantum computers.',['Demos of quantum-safe signatures','Migration guides for existing apps','Hybrid encryption experiments']],
    ['04','DeFi','Finance & assets','Open finance for all.','Create open, transparent financial tools that anyone can use.',['Student micro-lending pools','Transparent fee splitting for clubs','Simple savings circles on-chain']],
    ['05','Digital ownership','Finance & assets','NFTs and creator rights.','Give creators and communities clear, verifiable ownership.',['Proof of authorship for student work','Tamper-proof certificates','Ticketing that fights scalping']],
    ['06','Cross-chain tools','Finance & assets','Connect blockchains safely.','Build bridges and tools that let separate blockchains work together securely.',['A safer bridge dashboard','Unified wallet activity viewer','Cross-chain notification service']],
    ['07','Digital identity','Identity & data','Self-owned credentials.','Let people own and control their identity and credentials.',['Campus ID on a phone wallet','Verifiable skill badges','Passwordless login with wallets']],
    ['08','Healthcare data','Identity & data','Share records, keep privacy.','Share sensitive records safely while patients stay in control.',['Patient-controlled record sharing','Anonymous research data pools','Prescription verification']],
    ['09','Supply chain','Identity & data','Tamper-proof tracking.','Track products from origin to customer with records no one can quietly change.',['Farm-to-table tracing','Counterfeit medicine checks','Handmade goods provenance']],
    ['10','Voting and governance','Society & tools','Verifiable decisions.','Make voting and decision-making transparent, secure and verifiable.',['Secure student council elections','Private but auditable polls','DAO tools for clubs']],
    ['11','Social good','Society & tools','Education, aid and climate.','Use blockchain to improve transparency in aid, education and climate action.',['Transparent donation tracking','Carbon credit verification','Scholarship distribution']],
    ['12','Developer tooling','Society & tools','Make building easier.','Make building on-chain simpler for the next generation of developers.',['Starter templates and CLIs','Learning playgrounds','Debugging and monitoring tools']]
  ],

  /* ---------- 5. TIMELINE & JUDGING ---------- */
  timeline: [['Registrations open','Date to be announced','Join through Loophouse.'],['Idea submission','Date to be announced','Share the problem you will solve and your approach.'],['Mentoring and build phase','Date to be announced','Build your prototype with guidance from mentors.'],['Final demo and awards','Date to be announced','Present to the judges and meet the winners.']],
  criteria: [['Innovation',30],['Technical depth',25],['Real-world impact',20],['Design and usability',15],['Presentation',10]],
  mentorsNote: 'Mentors and judges will be announced soon.',
  mentors: [['Mentor name','Role, organization'],['Mentor name','Role, organization'],['Judge name','Role, organization'],['Judge name','Role, organization']],

  /* ---------- 6. PRIZES & GALLERY ---------- */
  podium: [['2nd','Runner-up','Prize to be announced'],['1st','Grand winner','Prize to be announced'],['3rd','Second runner-up','Prize to be announced']],
  perks: [['Track winners','Every track has its own winners.'],['Certificates','For every registered builder.'],['Mentorship','Standout projects get ongoing support.'],['Community','Join the Builders network after the event.']],
  resources: [['Rulebook','Eligibility, judging and submission rules. Coming soon.'],['Starter guides','Cryptography and smart contract basics. Coming soon.'],['Community chat','Questions and mentor office hours. Coming soon.']],
  past: [['Project name','One line about what this project did and who it helped.','Year'],['Project name','One line about what this project did and who it helped.','Year'],['Project name','One line about what this project did and who it helped.','Year']],

  /* ---------- 7. FAQ & FOOTER ---------- */
  faq: [['Who can participate?','Any student. You can join alone or with a team of up to four.'],['Do I need blockchain experience?','No. Beginners are welcome and mentors help during the build phase.'],['Does it cost anything to register?','Fee details, if any, will be confirmed by the organizers.'],['How do I register?','Registration happens on Loophouse. Use the Register button, fill the form and come back to confirm.'],['Can I change my track later?','Yes, contact the organizers before the idea submission deadline.'],['Do teams register once?','Yes. The team leader registers once for everyone.'],['What should I build?','A working prototype that solves a real problem using cryptography or blockchain. Ideas are listed in every track.'],['Where will I get updates?','On the email you used on Loophouse, and in our community group.']],
  finalTitle: 'Ready to dive?',
  finalText: 'Seats fill up fast. Register on Loophouse and join the next wave of builders.',

  /* ---------- 8. REGISTER PAGE ---------- */
  regTitle: 'Dive in',
  regIntro: 'Registration for Builders Challenge happens on Loophouse. Get ready, open the form, and come back here to confirm.',
  eligibility: ['You are a current student','You can join solo or in a team of up to four','One registration per person (team leaders register once for the team)','You have an email address you check regularly'],
  ready: [['Full name','As it appears on your college ID.'],['Email and phone','Updates are sent to the email you give.'],['College and year','Your institution and year of study.'],['Team details','Teammates’ names and emails, if you join as a team.']],
  teamRules: ['Teams can have 1 to 4 members','The team leader fills the form for everyone','Pick one track per team','Changes after the deadline need organizer approval'],
  regSteps: [['Check you are eligible','Read the list on this page.'],['Open Loophouse','Press the register button. It opens in a new tab.'],['Fill in the form','Choose your track and submit.'],['Confirm here','Come back and press “I’ve registered”.']],
  thanksTitle: 'Thank you for your response!',
  thanksText: 'Your registration has been received. Please wait for further updates. We will reach out on the email you used.',
  nextSteps: [['Check your inbox','Look in spam or promotions too.'],['Watch the timeline','Dates will be announced soon.'],['Start thinking','Pick a problem you care about.']]
};
