const github='https://github.com/rajsing13555/';
const notebook=github+'project/blob/main/';
const lab=github+'project/tree/main/decision-lab';
const highlights=[
 {title:'Decision Lab',type:'Interactive research',tools:'Python · SQL · SciPy',action:'Explore 16 studies',art:'lab',summary:'Change a warehouse’s capacity, adjust a coupon budget or test a checkout decision in 16 interactive studies.',url:lab},
 {title:'Supply chain optimization',type:'Machine learning',tools:'Python · scikit-learn · Power BI',action:'View case study',art:'supply',summary:'I used demand forecasts to guide stock levels and improved efficiency by 25% in a supply chain simulation.',meta:'IIT Mandi · Centre for Continuing Education · 2025',sections:[
 ['The question','Where do orders slow down, and how could a team adjust inventory before stock piles up?'],
 ['The approach','I explored logistics data with SQL and Python to locate bottlenecks. I trained supervised learning models with scikit-learn and used demand forecasts to recommend changes to inventory levels.'],
 ['The result','The simulation showed a 25% gain in supply chain efficiency. I automated Power BI reports to track operations and highlight where an inventory adjustment could reduce overstock costs.'],
 ['Scope','This was an academic simulation. The gain applies to the modeled supply chain.']
 ],url:'Raj_Singh_CV.pdf',link:'View CV'},
 {title:'Business intelligence dashboard',type:'Data analytics',tools:'SQL · Power BI · Tableau',action:'View case study',art:'insights',summary:'I analyzed more than 50,000 business records to see how much revenue came from a small group of customers.',meta:'Business intelligence · 2025',sections:[
 ['The question','Which customers should a retention team prioritize, and how does that choice change the way we track revenue?'],
 ['The approach','I used SQL joins, common table expressions and Python to clean and combine the data. I built Power BI and Tableau dashboards for customer metrics and revenue trends, then ranked customers by their share of revenue.'],
 ['The result','In the project data, 20% of customers accounted for 80% of revenue. That finding gave the team a starting point for targeting retention efforts.'],
 ['Related notebook','The GitHub notebook demonstrates the SQL and dashboard workflow on 50,000 synthetic records with SQLite, pandas and Matplotlib.']
 ],url:notebook+'project3_bi_dashboard.ipynb',link:'View BI notebook'}
];
const projectList=[
 ['Customer churn & RFM segmentation','Analytics','Python · SQL · Tableau','I grouped 4,338 customers by how recently, how often and how much they bought. The top 18.4% generated 55.1% of revenue. Cohort analysis pointed to the gap between the first and second purchases.',github+'customer-churn-rfm-analysis'],
 ['CARS24 · RC Transfer Shield','AI & ML','XGBoost · Streamlit','I built a classifier to flag the risk of a delayed vehicle ownership transfer at the point of sale. On synthetic cases, it reached 82.75% accuracy on held-out data. The dashboard estimates how long the seller could remain exposed.',github+'cars24_rc_shield_case_study'],
 ['GharConnect · Host trust score','Product','Travel · Product design','How can a traveller judge a homestay before paying? I designed a host score and verification process for smaller Indian cities, including Varanasi, Rishikesh and Madurai.',github+'GharConnect_PM_Case_Study'],
 ['OrbitDesk support agent','AI & ML','LangGraph · Hugging Face','I built a local support workflow for a fictional software product. It classifies questions, finds relevant documentation and checks a draft answer before it reaches the customer.',github+'orbitdesk-support-agent-1-'],
 ['Superstore sales dashboard','Analytics','SQLite · Power BI · Python','I cleaned and modeled 6,455 retail orders. Sales grew nearly tenfold from 2013 to 2016, yet margins peaked in 2014. I used SQL and a dashboard to investigate that gap.',github+'Retail-Sales-Dashboard-'],
 ['Reducing checkout abandonment','Product','Product teardown · A/B testing','I mapped where shoppers abandon a mobile checkout, proposed a simpler flow, and designed a test to measure whether more people complete their purchases.',github+'-Cart-Abandonment-Teardown'],
 ['VidyaLocal','AI & ML','Speech recognition · Retrieval','A concept for an offline Hindi and English study assistant on Snapdragon PCs. The design combines lecture transcription, revision notes and questions answered from local PDFs.',github+'VidyaLocal'],
 ['CARS24 · Used car pricing','Analytics','SQL · Market analysis','I compared synthetic used-car listings across cities and regions, looking at negotiation rates, time to sell and the share of vehicles sold.',github+'Cars24-price-predictor'],
 ['AI agent for business operations','AI & ML','Python · Tool calling','I connected inventory checks, report generation and customer reply drafts to a natural-language assistant. Purchases and outgoing replies wait for human approval.',github+'ai-business-agent',github+'fresh-clean-environment'],
 ['Financial data analysis','Analytics','Python · Regression · SciPy','I explored a simulated financial dataset, tested hypotheses and used regression and scenarios to compare possible outcomes.',notebook+'project2_financial_analysis.ipynb'],
 ['Technology consulting simulation','Product','RICE · MoSCoW · ROI','I used two prioritization methods to compare technology investments for a simulated financial services client, then summarized the trade-offs and expected returns.',notebook+'project4_consulting..ipynb']
].map(([title,type,tools,summary,url,other])=>({title,type,tools,summary,url,other}));
const songs=[
 {id:'tu',title:'Tu Hota Taan',tag:'Indie love song',time:'2:23',story:'Two cups of chai, a mountain view and someone missing from the other side of the table.',reel:'DhSAQ_MxT3d'},
 {id:'landmark',title:'Landmark Batao Bhaiya',tag:'Hindi rap',time:'2:50',story:'A delivery rider, a hungry customer and a biryani getting colder by the minute in the lanes of Banaras.',reel:'DhF3w5KxW_i'},
 {id:'group',title:'Group Dead Hai',tag:'Hindi pop',time:'3:04',story:'An old group chat lights up after ten years. One familiar name brings the whole gang back.',reel:'Dfy7bWlRsuP'}
];
const timeline={
 'Experience':[
 ['Sep – Oct 2026','Student Partner','Internshala','Shared internships and training opportunities through peer outreach and social media.'],
 ['Jul – Aug 2026','Artificial Intelligence Intern','Edunet Foundation · AICTE & IBM SkillsBuild','Completed six weeks of AI training, developed an independent project with a mentor and presented my approach.'],
 ['Jul – Aug 2026','Power BI Visualization Intern','YuvaIntern · Virtual','Built interactive dashboards with charts, filters and slicers to make business metrics easier to explore.'],
 ['Jun – Aug 2026','Campus Ambassador','E-Cell, IIT Bombay','Coordinated regional outreach and helped students register for the National Entrepreneurship Challenge.'],
 ['Feb – Jul 2026','Data Science Explorer Intern','YuvaIntern · Virtual','Cleaned datasets, explored patterns and presented findings from practical data science exercises.']
 ],
 'Education':[
 ['May 2025 – May 2026','Minor in Artificial Intelligence and Data Science','Indian Institute of Technology Mandi','Centre for Continuing Education · Machine learning, data analysis and visualization.'],
 ['Jul 2021 – Aug 2024','Bachelor of Arts','Mahatma Gandhi Kashi Vidyapith, Varanasi','Physical Education and Social Science.']
 ],
 'Skills':[
 ['','Data analysis','SQL, Python, pandas, NumPy, advanced Excel','Joins, CTEs, window functions, subqueries, exploratory analysis and hypothesis testing.'],
 ['','AI & machine learning','scikit-learn, predictive modeling, generative AI','Feature engineering, supervised learning, forecasting, model evaluation and retrieval.'],
 ['','Business intelligence','Power BI, Tableau, Microsoft Fabric, Google Analytics','KPI dashboards, reporting, data storytelling, Matplotlib and Seaborn.'],
 ['','Product & business analysis','Funnel analysis, Pareto analysis, A/B testing, user research','RICE, MoSCoW, requirements gathering, roadmaps, stakeholder management, Agile and Scrum.'],
 ['','Tools & collaboration','Git, GitHub, Jira, Notion, Figma, Aha! and PowerPoint','I work in Hindi and English.']
 ]};
const records=[
 ['Oracle Cloud Infrastructure 2025 Certified Data Science Professional','Oracle'],
 ['Oracle Cloud Infrastructure 2025 Certified Generative AI Professional','Oracle'],
 ['AI – Data Engineering Analyst','NASSCOM · 2026'],
 ['Artificial Intelligence','Edunet Foundation, AICTE & IBM SkillsBuild · 2026'],
 ['Career Essentials in Data Analysis','Microsoft & LinkedIn'],
 ['Career Essentials in Business Analysis','Microsoft & LinkedIn'],
 ['Forward Program','McKinsey.org'],
 ['Gemini Certified University Student','Google for Education'],
 ['Artificial Intelligence Fundamentals','IBM · Jul 2026'],
 ['Career Essentials in GitHub Copilot Professional Certificate','GitHub & LinkedIn'],
 ['Power BI Data Methods','LinkedIn Learning · Aug 2026'],
 ['Product Management Professional Certificate','Aha!'],
 ['Generative AI for Supply Chain Professional Certificate','CSCMP'],
 ['Project Management for Supply Chain Professional Certificate','CSCMP · Jul 2026'],
 ['AI for Managers','Microsoft & LinkedIn'],
 ['Atlassian IT Service Management (ITSM) Professional Certificate','Atlassian & LinkedIn'],
 ['SEBI Investor Awareness Test','NISM'],
 ['Operations Management Professional Certificate','Jack Welch Management Institute · Jul 2026'],
 ['Customer Success Foundations Professional Certificate','ChurnZero · Aug 2026'],
 ['Agile Analysis (IIBA®-AAC) Cert Prep','LinkedIn Learning · Jul 2026'],
 ['Diploma in Certified Associate in Project Management','Alison · May 2026','Credential ID 4505-58776241'],
 ['Business Foundations for Nurses Professional Certificate','American Nurses Association · Jul 2026'],
 ['Succeeding as a Senior Manager Professional Certificate','LinkedIn Learning'],
 ['Delta Exam Preparation · Certified Project Management Implementer','Project management training'],
 ['Quantitative Research Job Simulation','J.P. Morgan · Forage'],
 ['KPMG U.S. Career Catalyst · Advisory Job Simulation','Forage · Jul 2026','Credential ID 6a6b62a1c838adee5cb98a90'],
 ['Virtual Data Science Explorer Internship','YuvaIntern · Jul 2026','Completion and experience certificates'],
 ['Virtual Power BI Visualization Internship','YuvaIntern · Aug 2026','Completion and experience certificates']
];
const recognitions=[
 ['International Quant Championship','WorldQuant BRAIN · 2026','Qualified for Stage 2 with a team in the top 20% worldwide.'],
 ['MY Bharat Certificate of Recognition','Ministry of Youth Affairs and Sports, Government of India · 2026'],
 ['Finova · Data-driven business solutions','Jaipuria Institute of Management, Lucknow · Dec 2026','Participated with Team RS-OP from IIT Mandi. Unstop ID 353790c7-2ebb-4391-a2f9-be69e86198b6'],
 ['Copilot Clash · AI Quiz','Rajiv Gandhi University of Knowledge Technologies, Nuzvid · Dec 2026','Participation · Unstop ID 93b6f80e-e328-464e-8541-301133333ab2'],
 ['Labmentix Common Aptitude Test','Labmentix · 17 Dec 2026','Participation · LCAT-2026-7C8644'],
 ['Neural Nexus','IIT Jammu · Apr 2026','Inter-IIT AI and technology event · Participation'],
 ['Data Sprint','NIST & MAIT · Apr 2026','Machine learning hackathon · Participation']
];

const gallery=[
 ['ride','A pause by the water','Road trip','A helmeted rider stops at a curve beside the water, with hills disappearing into the haze.'],
 ['campus','On campus','IIT Mandi','Raj in the shade of a tree, with a backpack in front of the IIT Mandi administration building.'],
 ['moon','After dark','IIT Mandi','The moon above a dark ridge and the lit campus buildings.'],
 ['hills','Walking the hills','Short film · 0:14','A walk along a winding path surrounded by green hills.'],
 ['bags','Bags by the bus stop','IIT Mandi','Backpacks and suitcases lined up at the edge of campus.']
];
