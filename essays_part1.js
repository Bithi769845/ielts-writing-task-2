// essays_part1.js
// Topics 1-4: Education, Technology, Environment, Health (20 prompts)

const essaysPart1 = {
    education: {
        name: "Education",
        icon: "bi-book",
        prompts: [
            {
                text: "Should university education be free for everyone?",
                type: "Opinion Essay",
                sampleAnswer: "The debate over whether <span class=\"highlight-vocab\">tertiary education</span> should be free for all citizens is highly contentious. <span class=\"highlight-connector\">Personally, I believe</span> that while free university access provides equal opportunities, it imposes an unsustainable <span class=\"highlight-vocab\">financial burden</span> on the state.\n\n<span class=\"highlight-connector\">On the one hand</span>, making university free helps students from lower <span class=\"highlight-vocab\">socio-economic backgrounds</span> to escape poverty. It ensures talent is not wasted due to lack of funds. <span class=\"highlight-connector\">For example</span>, countries with subsidized education have higher literacy and specialized workforces. <span class=\"highlight-connector\">Therefore</span>, free tuition promotes equality.\n\n<span class=\"highlight-connector\">On the other hand</span>, funding higher education is extremely costly. Governments must raise taxes to <span class=\"highlight-vocab\">subsidize</span> universities, which harms other public sectors. <span class=\"highlight-connector\">Moreover</span>, if education is free, students might not take their degrees seriously, leading to high dropout rates. <span class=\"highlight-connector\">Thus</span>, quality can decline.\n\n<span class=\"highlight-connector\">In conclusion</span>, free university offers high social values, but its economic costs are too high. Governments should instead offer selective financial aid.",
                breakdown: "<strong>Introduction</strong>: Paraphrases the topic of university tuition fees and presents a clear opinion (disagreeing with completely free education due to budget issues).\n\n<strong>Body Paragraph 1</strong>: Focuses on the positive side—how free tuition helps poor students and improves the workforce, citing subsidized education rates.\n\n<strong>Body Paragraph 2</strong>: Examines the negative side—explaining the high taxation requirements and how it leads to students taking degrees less seriously.\n\n<strong>Conclusion</strong>: Summarizes both sides and re-asserts that targeted scholarships are a better solution than free education for all.",
                vocab: [
                    { word: "Tertiary education", meaning: "উচ্চশিক্ষা", synonym: "Higher education", example: "Many students seek tertiary education abroad." },
                    { word: "Financial burden", meaning: "অর্থনৈতিক বোঝা", synonym: "Monetary strain", example: "High tuition fees create a financial burden for parents." },
                    { word: "Socio-economic background", meaning: "আর্থ-সামাজিক অবস্থা", synonym: "Social class", example: "Students from all socio-economic backgrounds deserve equal chances." },
                    { word: "Subsidize", meaning: "ভর্তুকি দেওয়া", synonym: "Fund / Support", example: "The government should subsidize public transit." }
                ],
                ideas: {
                    for: ["Equal opportunities for poor families.", "Increases country's educated workforce.", "Reduces student debt stress."],
                    against: ["Very expensive for government taxes.", "May reduce quality of university facilities.", "Some students might not take studies seriously."]
                }
            },
            {
                text: "Is online learning better than classroom learning?",
                type: "Discussion Essay",
                sampleAnswer: "The digital age has transformed learning. <span class=\"highlight-connector\">While</span> online learning offers flexibility, physical classrooms foster <span class=\"highlight-vocab\">interpersonal skills</span>. <span class=\"highlight-connector\">I believe that</span> a hybrid system is best.\n\nOnline platforms permit <span class=\"highlight-vocab\">self-paced learning</span> from home, saving commute times. <span class=\"highlight-connector\">For instance</span>, working professionals can upskill online easily. <span class=\"highlight-connector\">However</span>, online education ignores social interaction. The <span class=\"highlight-vocab\">digital divide</span> also leaves poor students behind.\n\n<span class=\"highlight-connector\">In contrast</span>, physical schools create disciplined communities. Students learn values like teamwork and empathy. <span class=\"highlight-connector\">To conclude</span>, online methods are convenient, but classroom interactions remain vital for young minds.",
                breakdown: "<strong>Introduction</strong>: Introduces the contrast between digital and physical classrooms and gives a balanced thesis statement.\n\n<strong>Body 1</strong>: Explains the flexible advantages of online learning but identifies the lack of social interaction.\n\n<strong>Body 2</strong>: Highlights the unique social and moral benefits of physical schools.\n\n<strong>Conclusion</strong>: Concludes that offline learning is irreplaceable but can be enhanced by online resources.",
                vocab: [
                    { word: "Interpersonal skills", meaning: "যোগাযোগ দক্ষতা", synonym: "Social skills", example: "Team games help kids develop interpersonal skills." },
                    { word: "Self-paced learning", meaning: "নিজের গতিতে শেখা", synonym: "Independent learning", example: "E-courses offer self-paced learning styles." },
                    { word: "Digital divide", meaning: "প্রযুক্তির বৈষম্য", synonym: "Technology gap", example: "The digital divide prevents poor communities from accessing classes." }
                ],
                ideas: {
                    for: ["Flexible schedules.", "Saves transit costs.", "Learn at own speed."],
                    against: ["No personal bonding.", "Requires high self-discipline.", "Tech issues."]
                }
            },
            {
                text: "Should schools focus more on practical skills than academic subjects?",
                type: "Discussion Essay",
                sampleAnswer: "Some people argue that schools should emphasize <span class=\"highlight-vocab\">vocational training</span> over theoretical subjects. <span class=\"highlight-connector\">While</span> practical skills boost immediate <span class=\"highlight-vocab\">employability</span>, <span class=\"highlight-connector\">I believe</span> a balanced <span class=\"highlight-vocab\">curriculum</span> is essential.\n\nPractical skills prepare students for real-world jobs like plumbing or digital design. <span class=\"highlight-connector\">Indeed</span>, hands-on learning keeps less-academic students motivated. <span class=\"highlight-connector\">On the other hand</span>, academic subjects build critical thinking. Without history or science, students lack a <span class=\"highlight-vocab\">well-rounded education</span>.\n\n<span class=\"highlight-connector\">In conclusion</span>, practical skills build job success, but academic learning builds the mind. Both must be taught together.",
                breakdown: "<strong>Introduction</strong>: Introduces the vocational vs. academic debate and proposes a balanced curriculum.\n\n<strong>Body 1</strong>: Focuses on the benefits of practical skills for jobs.\n\n<strong>Body 2</strong>: Focuses on the benefits of academic subjects for cognitive development.\n\n<strong>Conclusion</strong>: Restates that combining both yields the best educational system.",
                vocab: [
                    { word: "Vocational training", meaning: "কারিগরি প্রশিক্ষণ", synonym: "Practical learning", example: "Schools should offer vocational training like coding." },
                    { word: "Employability", meaning: "কর্মসংস্থান যোগ্যতা", synonym: "Job readiness", example: "Language skills improve your employability." },
                    { word: "Curriculum", meaning: "পাঠ্যসূচী", synonym: "Syllabus", example: "The school curriculum includes math and science." },
                    { word: "Well-rounded education", meaning: "সর্বাঙ্গীন শিক্ষা", synonym: "Balanced studies", example: "A well-rounded education fosters critical thinkers." }
                ],
                ideas: {
                    for: ["Better prepares students for jobs.", "Useful life skills.", "Keeps practical minds engaged."],
                    against: ["Theory builds critical thinking.", "Advanced fields need a mathematical base."]
                }
            },
            {
                text: "Is homework beneficial for students?",
                type: "Opinion Essay",
                sampleAnswer: "The role of homework in children's education is debated. <span class=\"highlight-connector\">Personally, I believe</span> that excessive homework harms children's <span class=\"highlight-vocab\">cognitive development</span> and causes <span class=\"highlight-vocab\">burnout</span>.\n\nHomework reinforces class lessons and builds self-study habits. <span class=\"highlight-connector\">However</span>, when assignments are too long, they cause high stress. Children get no time to rest or play, which halts their physical growth. Instead of active learning, it encourages <span class=\"highlight-vocab\">rote learning</span>.\n\n<span class=\"highlight-connector\">To conclude</span>, moderate homework is useful, but heavy loads harm health. Schools must limit assignments to maintain a balance.",
                breakdown: "<strong>Introduction</strong>: Paraphrases the topic and states a clear opinion that homework is generally counterproductive when excessive.\n\n<strong>Body 1</strong>: Discusses the minimal benefits (revision) and contrasts them with stress and burnout.\n\n<strong>Body 2</strong>: Discusses how homework prevents physical play and forces memorization.\n\n<strong>Conclusion</strong>: Concludes that schools must limit homework to support holistic development.",
                vocab: [
                    { word: "Cognitive development", meaning: "মানসিক বিকাশ", synonym: "Mental growth", example: "Play is crucial for cognitive development in toddlers." },
                    { word: "Burnout", meaning: "ক্লান্তি", synonym: "Exhaustion", example: "Long work hours lead to employee burnout." },
                    { word: "Rote learning", meaning: "মুখস্থ বিদ্যা", synonym: "Memorization", example: "Rote learning does not build problem-solving skills." }
                ],
                ideas: {
                    for: ["Reinforces class lessons.", "Builds study habits."],
                    against: ["Causes stress and burnout.", "Limits play time.", "No direct proof of benefits."]
                }
            },
            {
                text: "Should children start learning a foreign language in primary school?",
                type: "Opinion Essay",
                sampleAnswer: "Many educators support early foreign language study. <span class=\"highlight-connector\">I believe that</span> children should learn a second language early because their brains show higher <span class=\"highlight-vocab\">cognitive flexibility</span>.\n\nYoung learners absorb pronunciation naturally and build <span class=\"highlight-vocab\">bilingualism</span> easily. It expands their worldviews. <span class=\"highlight-connector\">Although</span> critics argue it confuses mother tongue learning, studies show it actually aids general <span class=\"highlight-vocab\">linguistic development</span>.\n\n<span class=\"highlight-connector\">In conclusion</span>, the benefits of early language study are massive. Primary schools should make it a key subject.",
                breakdown: "<strong>Introduction</strong>: Introduces early language learning and states a strong agreement.\n\n<strong>Body 1</strong>: Discusses cognitive flexibility, natural pronunciation, and debunks the confusion argument.\n\n<strong>Body 2</strong>: Highlights linguistic development and global awareness.\n\n<strong>Conclusion</strong>: Re-asserts that language learning should start as early as primary school.",
                vocab: [
                    { word: "Cognitive flexibility", meaning: "মানসিক নমনীয়তা", synonym: "Adaptability", example: "Bilinguals show high cognitive flexibility." },
                    { word: "Bilingualism", meaning: "দ্বিভাষিকতা", synonym: "Multilingualism", example: "Bilingualism provides structural benefits to child development." },
                    { word: "Linguistic development", meaning: "ভাষাগত বিকাশ", synonym: "Language growth", example: "Reading improves kids' linguistic development." }
                ],
                ideas: {
                    for: ["Young brains absorb faster.", "Improves pronunciation.", "Global awareness."],
                    against: ["Confuses early native tongue skills.", "Shortage of teachers."]
                }
            }
        ]
    },
    technology: {
        name: "Technology",
        icon: "bi-laptop",
        prompts: [
            {
                text: "Do the advantages of artificial intelligence outweigh the disadvantages?",
                type: "Advantages & Disadvantages Essay",
                sampleAnswer: "Rapid <span class=\"highlight-vocab\">technological advancements</span> have introduced Artificial Intelligence into main industries. <span class=\"highlight-connector\">While</span> AI risks creating <span class=\"highlight-vocab\">redundant workers</span>, <span class=\"highlight-connector\">I believe</span> its efficiency benefits outweigh the drawbacks.\n\nOn the one hand, AI increases automation, speeding up research and medical diagnosis. It performs dangerous jobs like deep mining without risking human lives. <span class=\"highlight-connector\">Therefore</span>, it is highly efficient.\n\nOn the other hand, AI leads to job displacement. <span class=\"highlight-connector\">Moreover</span>, machines lack human <span class=\"highlight-vocab\">empathy</span>, which is vital in education and therapy. <span class=\"highlight-connector\">Nonetheless</span>, AI should be regulated to support humans rather than replace them.\n\n<span class=\"highlight-connector\">In conclusion</span>, the efficiency of AI makes it indispensable, and its drawbacks can be managed through policies.",
                breakdown: "<strong>Introduction</strong>: States the rise of AI and gives the opinion that advantages outweigh disadvantages.\n\n<strong>Body 1</strong>: Explains advantages—industrial speed, medical breakthroughs, safety.\n\n<strong>Body 2</strong>: Explains disadvantages—job losses and lack of emotional intelligence.\n\n<strong>Conclusion</strong>: Re-affirms that AI's benefits are superior if proper government policies are in place.",
                vocab: [
                    { word: "Technological advancements", meaning: "প্রযুক্তিগত অগ্রগতি", synonym: "Tech progress", example: "Technological advancements have eased remote communication." },
                    { word: "Redundant workers", meaning: "অপ্রয়োজনীয় কর্মী", synonym: "Unemployed staff", example: "Automation might turn assembly line labor into redundant workers." },
                    { word: "Empathy", meaning: "সহানুভূতি", synonym: "Compassion", example: "Doctors need empathy when talking to patients." }
                ],
                ideas: {
                    for: ["Speeds up analysis.", "Performs risky jobs safely.", "Increases efficiency."],
                    against: ["Job displacement.", "No human feeling.", "Risk of military weapons."]
                }
            },
            {
                text: "Has technology improved people's quality of life?",
                type: "Opinion Essay",
                sampleAnswer: "Technology has changed modern life completely. <span class=\"highlight-connector\">Personally, I believe</span> that while tech offers connectivity, it has also caused a highly harmful <span class=\"highlight-vocab\">sedentary lifestyle</span>.\n\nSmartphones allow global calls instantly. <span class=\"highlight-connector\">However</span>, online obsession reduces real physical activity, leading to health issues. <span class=\"highlight-connector\">Furthermore</span>, <span class=\"highlight-vocab\">data privacy</span> leaks expose users to cyber crimes.\n\n<span class=\"highlight-connector\">In conclusion</span>, technology is useful, but its uncontrolled use degrades health and safety.",
                breakdown: "<strong>Introduction</strong>: Acknowledges the convenience of technology but states that it has negative health impacts.\n\n<strong>Body 1</strong>: Explains convenience but contrasts it with physical inactivity and sedentary habits.\n\n<strong>Body 2</strong>: Explains the security risks and data privacy violations.\n\n<strong>Conclusion</strong>: Summarizes that balance is needed to safeguard physical health.",
                vocab: [
                    { word: "Sedentary lifestyle", meaning: "নিষ্ক্রিয় জীবনধারা", synonym: "Inactive living", example: "Office desks lead to a sedentary lifestyle." },
                    { word: "Data privacy", meaning: "তথ্য গোপনীয়তা", synonym: "Info security", example: "Laws protect user data privacy from hackers." }
                ],
                ideas: {
                    for: ["Instant communication.", "Medical tech.", "Home convenience."],
                    against: ["Mobile addiction.", "Sedentary disease risk.", "Privacy threats."]
                }
            },
            {
                text: "Should children have limited screen time?",
                type: "Opinion Essay",
                sampleAnswer: "Many children spend hours on tablets daily. <span class=\"highlight-connector\">I believe that</span> parents must impose strict limits on screen use to protect health.\n\nExcessive screen use causes eye strain and leads to <span class=\"highlight-vocab\">physical inactivity</span>. Children miss active games, which harms their bones. <span class=\"highlight-connector\">Moreover</span>, unchecked content exposure can be harmful without <span class=\"highlight-vocab\">parental guidance</span>.\n\n<span class=\"highlight-connector\">To conclude</span>, limiting screen time is essential to ensure children grow up active and focused.",
                breakdown: "<strong>Introduction</strong>: Introduces screens and states strong agreement with limiting them.\n\n<strong>Body 1</strong>: Focuses on physical health issues (sight, bones) and inactive life.\n\n<strong>Body 2</strong>: Focuses on content safety and parental roles.\n\n<strong>Conclusion</strong>: Re-asserts screen limits as a key parenting duty.",
                vocab: [
                    { word: "Physical inactivity", meaning: "শারীরিক নিষ্ক্রিয়তা", synonym: "Lack of exercise", example: "Physical inactivity is a major cause of youth obesity." },
                    { word: "Parental guidance", meaning: "পিতামাতার নির্দেশনা", synonym: "Adult supervision", example: "Media contents require parental guidance for young viewers." }
                ],
                ideas: {
                    for: ["Protects eyesight.", "Encourages sports.", "Better sleep."],
                    against: ["Limits digital learning resources.", "Hard to monitor for busy parents."]
                }
            },
            {
                text: "Is social media doing more harm than good?",
                type: "Opinion Essay",
                sampleAnswer: "Social networks connect billions worldwide. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> social media causes severe psychological harm through <span class=\"highlight-vocab\">cyberbullying</span> and <span class=\"highlight-vocab\">social comparison</span>.\n\nUsers constantly post highlight reels, forcing youth to experience low self-esteem. <span class=\"highlight-connector\">In addition</span>, the spread of fake news misleads communities. The platform has become a tool for division.\n\n<span class=\"highlight-connector\">In conclusion</span>, despite small business networking values, social media is doing more harm than good to mental health.",
                breakdown: "<strong>Introduction</strong>: Paraphrases social networking and states agreement with the 'harm' view.\n\n<strong>Body 1</strong>: Focuses on social comparison, envy, and cyberbullying.\n<strong>Body 2</strong>: Discusses misinformation and societal polarization.\n<strong>Conclusion</strong>: Re-states that mental safety outweighs minor commercial benefits.",
                vocab: [
                    { word: "Cyberbullying", meaning: "অনলাইন হয়রানি", synonym: "Online harassment", example: "Cyberbullying causes deep stress in school kids." },
                    { word: "Social comparison", meaning: "সামাজিক তুলনা", synonym: "Peer comparison", example: "Instagram encourages constant social comparison." }
                ],
                ideas: {
                    for: ["Spread of fake news.", "Cyberbullying.", "Low self-esteem."],
                    against: ["Builds global support groups.", "Free marketing tool."]
                }
            },
            {
                text: "Will computers eventually replace teachers?",
                type: "Opinion Essay",
                sampleAnswer: "AI software can now teach complex lessons. <span class=\"highlight-connector\">Nevertheless</span>, <span class=\"highlight-connector\">I strongly believe</span> that computers will never replace human teachers because they lack the <span class=\"highlight-vocab\">human touch</span>.\n\nTeachers provide moral guidance and support students emotionally. Computers cannot inspire. <span class=\"highlight-connector\">Furthermore</span>, classrooms require human leadership to maintain discipline.\n\n<span class=\"highlight-connector\">In conclusion</span>, computers are useful tools, but they cannot replace the empathy and inspiration of teachers.",
                breakdown: "<strong>Introduction</strong>: Paraphrases AI tools and declares that computers will never fully replace teachers.\n\n<strong>Body 1</strong>: Explains the need for emotional bonding, inspiration, and moral guidance in child development.\n\n<strong>Body 2</strong>: Discusses classroom discipline and behavioral management.\n\n<strong>Conclusion</strong>: Confirms that software remains an aid, not a replacement for human educators.",
                vocab: [
                    { word: "Human touch", meaning: "মানবিক সংযোগ", synonym: "Personal connection", example: "Automated care lacks the human touch." },
                    { word: "Moral development", meaning: "নৈতিক বিকাশ", synonym: "Ethical growth", example: "Teachers guide both math and moral development." }
                ],
                ideas: {
                    for: ["Cheaper than paying teachers.", "Accessible 24/7."],
                    against: ["No moral guidance.", "No real human empathy.", "Cannot control rowdy classes."]
                }
            }
        ]
    },
    environment: {
        name: "Environment",
        icon: "bi-tree",
        prompts: [
            {
                text: "Some people think that zoos are cruel and all the zoos should be closed. However, some people think zoos are useful to protect the rare animals. Discuss both these views and give your opinion.",
                type: "Discussion Essay",
                sampleAnswer: "The existence of zoos has long been a subject of intense debate. <span class=\"highlight-connector\">While</span> many argue that keeping animals in captivity is inherently cruel and advocate for the closure of all zoos, others maintain that these institutions play a vital role in wildlife conservation. This essay will examine both perspectives before concluding that modern, well-regulated zoological parks are necessary for the protection of endangered species.\n\nThose who oppose zoos primarily base their arguments on animal welfare. They contend that confining wild animals to artificial enclosures, regardless of how closely they mimic natural habitats, is a violation of their fundamental rights. In captivity, animals are deprived of their natural behaviors, such as hunting, migrating, and establishing complex social hierarchies. This confinement often leads to physical and psychological distress, famously known as 'zoochosis,' where animals exhibit repetitive, unnatural movements. From this viewpoint, no educational or entertainment value can justify the suffering inflicted upon sentient beings for human amusement.\n\n<span class=\"highlight-connector\">Conversely</span>, supporters of zoos highlight their indispensable role in global conservation efforts. In an era where natural habitats are being rapidly destroyed by deforestation and climate change, zoos often serve as the last refuge for endangered species. Through international captive breeding programs, modern zoos have successfully saved several species from the brink of extinction, such as the Arabian Oryx and the California Condor, eventually reintroducing them into the wild. <span class=\"highlight-connector\">Furthermore</span>, zoos provide a unique educational platform, allowing the public to connect with wildlife, which can foster a sense of environmental responsibility and generate vital funding for global conservation projects.\n\n<span class=\"highlight-connector\">In my opinion</span>, <span class=\"highlight-connector\">while</span> the traditional concept of a zoo merely for public entertainment is outdated and cruel, modern conservation-focused sanctuaries are essential. The unfortunate reality is that the wild is no longer safe for many species. <span class=\"highlight-connector\">Therefore</span>, carefully managed institutions that prioritize breeding, research, and rehabilitation are currently a necessary evil to prevent mass extinctions.\n\n<span class=\"highlight-connector\">In conclusion</span>, <span class=\"highlight-connector\">although</span> the ethical concerns regarding animal captivity are highly valid, the protective and educational functions of modern zoos make them an indispensable tool in the fight against biodiversity loss.",
                breakdown: "<strong>Introduction</strong>: Outlines the conflict between animal rights activists and conservationists. States a clear thesis supporting modern, regulated zoos.\n\n<strong>Body Paragraph 1 (Cruelty)</strong>: Focuses on animal welfare arguments—the unnatural enclosures, loss of wild hunting behaviors, and psychological distress ('zoochosis').\n\n<strong>Body Paragraph 2 (Conservation)</strong>: Outlines the support side—captive breeding saving species, reintroduction efforts, and public awareness.\n\n<strong>Opinion Paragraph</strong>: States that modern, scientific sanctuaries are vital because natural habitats are too unsafe due to deforestation.\n\n<strong>Conclusion</strong>: Acknowledges ethical drawbacks but highlights preservation achievements as crucial.",
                vocab: [
                    { word: "Wildlife conservation", meaning: "বন্যপ্রাণী সংরক্ষণ", synonym: "Animal preservation", example: "Zoos play a vital role in wildlife conservation." },
                    { word: "Captivity", meaning: "বন্দিদশা", synonym: "Confinement", example: "Animals born in captivity struggle to survive in the wild." },
                    { word: "Endangered species", meaning: "বিপন্ন প্রজাতি", synonym: "Threatened animals", example: "The blue whale is a protected endangered species." },
                    { word: "Biodiversity loss", meaning: "জীববৈচিত্র্য হ্রাস", synonym: "Ecological decline", example: "Deforestation accelerated biodiversity loss globally." }
                ],
                ideas: {
                    for: ["Zoos protect rare species.", "Captive breeding programs save animals.", "Educates public on nature."],
                    against: ["Enclosures restrict freedom.", "Causes zoochosis distress.", "Cruel containment."]
                }
            },
            {
                text: "What is the best way to reduce pollution?",
                type: "Problem & Solution Essay",
                sampleAnswer: "Increasing pollution levels degrade global health. <span class=\"highlight-connector\">In my opinion</span>, the most effective solution is imposing high taxes on factory emissions and investing in <span class=\"highlight-vocab\">eco-friendly alternatives</span>.\n\nIndustrial factories emit massive toxic smoke due to low regulation. <span class=\"highlight-connector\">As a result</span>, urban cities suffer. To solve this, governments must levy strict penalty taxes on polluters. <span class=\"highlight-connector\">Furthermore</span>, they should build extensive public transit networks to reduce private cars.\n\n<span class=\"highlight-connector\">In conclusion</span>, combining strict laws with clean infrastructure is the best way to clean our environment.",
                breakdown: "<strong>Introduction</strong>: Mentions the pollution threat and outlines solutions: emission taxes and green transit.\n\n<strong>Body 1</strong>: Explains the problem (factory smoke) and proposes emission penalties.\n\n<strong>Body 2</strong>: Explains the public transit solution to reduce private vehicle exhaust.\n\n<strong>Conclusion</strong>: Summarizes that regulatory laws and green options are the finest remedy.",
                vocab: [
                    { word: "Eco-friendly alternatives", meaning: "পরিবেশ-বান্ধব বিকল্প", synonym: "Green options", example: "Bikes are eco-friendly alternatives to cars." },
                    { word: "Environmental degradation", meaning: "পরিবেশের ক্ষতি", synonym: "Nature damage", example: "Plastic bags cause environmental degradation." }
                ],
                ideas: {
                    for: ["Strict factory taxes.", "Subsidizing green public transit.", "Community cleanup campaigns."],
                    against: ["Can slow economic growth.", "Enforcement is hard in poor cities."]
                }
            },
            {
                text: "Should governments invest more on renewable energy?",
                type: "Opinion Essay",
                sampleAnswer: "Most countries still depend heavily on <span class=\"highlight-vocab\">fossil fuels</span>. <span class=\"highlight-connector\">I believe that</span> governments must prioritize funding for solar and wind energy because they are <span class=\"highlight-vocab\">sustainable sources</span>.\n\nBurning coal releases carbon, causing extreme climate shifts. <span class=\"highlight-connector\">Thus</span>, moving to green tech is vital. <span class=\"highlight-connector\">Although</span> setup costs are high, renewable plants reduce long-term electricity bills and clean the air.\n\n<span class=\"highlight-connector\">In conclusion</span>, investing in renewable energy is an essential step toward a clean, self-sufficient future.",
                breakdown: "<strong>Introduction</strong>: Introduces fossil fuel concerns and states agreement with green energy funding.\n\n<strong>Body 1</strong>: Discusses how fossil fuels drive carbon shifts and how solar/wind provide clean alternatives.\n\n<strong>Body 2</strong>: Explains that initial costs are offset by long-term health and financial savings.\n\n<strong>Conclusion</strong>: Confirms that renewable energy funding is vital.",
                vocab: [
                    { word: "Fossil fuels", meaning: "জীবাশ্ম জ্বালানি", synonym: "Non-renewable energy", example: "Burning fossil fuels releases carbon dioxide." },
                    { word: "Sustainable sources", meaning: "টেকসই উৎস", synonym: "Renewable energy", example: "Solar panels extract energy from sustainable sources." }
                ],
                ideas: {
                    for: ["Reduces toxic greenhouse gases.", "Unlimited energy.", "Creates jobs."],
                    against: ["High initial setup cost.", "Weather dependency."]
                }
            },
            {
                text: "Is climate change the biggest challenge facing humanity?",
                type: "Opinion Essay",
                sampleAnswer: "Global warming causes extreme weather globally. <span class=\"highlight-connector\">I believe that</span> climate change is <span class=\"highlight-vocab\">undoubtedly</span> the greatest <span class=\"highlight-vocab\">existential threat</span> we face.\n\nRising sea levels threaten to submerge coastal cities, displacing millions. <span class=\"highlight-connector\">Moreover</span>, changes in weather threaten agriculture, endangering global <span class=\"highlight-vocab\">food security</span>. No other crisis has such a widespread impact.\n\n<span class=\"highlight-connector\">In conclusion</span>, climate change requires immediate global collaboration to protect future generations.",
                breakdown: "<strong>Introduction</strong>: Paraphrases weather shifts and states agreement that it is the top crisis.\n\n<strong>Body 1</strong>: Details rising sea levels, coastal destruction, and forced migration.\n\n<strong>Body 2</strong>: Explains threats to agriculture, droughts, and food insecurity.\n\n<strong>Conclusion</strong>: Re-states that global cooperation must prioritize environmental safety.",
                vocab: [
                    { word: "Existential threat", meaning: "অস্তিত্বের সংকট", synonym: "Survival threat", example: "Climate change is an existential threat to low islands." },
                    { word: "Food security", meaning: "খাদ্য নিরাপত্তা", synonym: "Food supply safety", example: "Droughts harm global food security." }
                ],
                ideas: {
                    for: ["Causes rising sea levels.", "Extreme weather.", "Threats to food crops."],
                    against: ["Poverty and immediate wars need faster action."]
                }
            },
            {
                text: "Should plastic bags be banned?",
                type: "Opinion Essay",
                sampleAnswer: "Single-use plastics clog drains and pollute soils. <span class=\"highlight-connector\">I completely believe</span> that governments must ban plastic bags and promote <span class=\"highlight-vocab\">biodegradable bags</span>.\n\nPlastics are <span class=\"highlight-vocab\">non-biodegradable</span> and stay in nature for centuries. They also slip into oceans, killing <span class=\"highlight-vocab\">marine life</span>. <span class=\"highlight-connector\">Indeed</span>, countries like Rwanda have successfully cleaned their cities through bans.\n\n<span class=\"highlight-connector\">In conclusion</span>, banning plastic bags is a simple, effective step to safeguard ecosystems.",
                breakdown: "<strong>Introduction</strong>: Introduces plastic pollution and states agreement with a total ban.\n\n<strong>Body 1</strong>: Explains that plastics do not decay, leading to soil degradation and marine deaths.\n\n<strong>Body 2</strong>: Provides example of countries that successfully banned plastics.\n\n<strong>Conclusion</strong>: Restates that banning plastic bags protects international environment health.",
                vocab: [
                    { word: "Non-biodegradable", meaning: "অপচনশীল", synonym: "Indestructible", example: "Plastic is a non-biodegradable material." },
                    { word: "Marine life", meaning: "সামুদ্রিক জীবন", synonym: "Sea creatures", example: "Plastic waste destroys marine life in oceans." },
                    { word: "Biodegradable bags", meaning: "পচনশীল ব্যাগ", synonym: "Organic bags", example: "Supermarkets should provide biodegradable bags made of jute." }
                ],
                ideas: {
                    for: ["Clogs city drains.", "Harms marine animals.", "Takes 500 years to decay."],
                    against: ["Plastic is cheaper for small shops.", "Creates factory layoffs."]
                }
            }
        ]
    },
    health: {
        name: "Health",
        icon: "bi-heart-pulse",
        prompts: [
            {
                text: "Should healthcare be free for everyone?",
                type: "Opinion Essay",
                sampleAnswer: "Access to medical aid is essential for all humans. <span class=\"highlight-connector\">I strongly believe that</span> governments should provide free <span class=\"highlight-vocab\">universal healthcare</span>, as health is a basic human right.\n\nFree treatment prevents families from falling into poverty due to heavy medical bills. <span class=\"highlight-connector\">Additionally</span>, it focuses on <span class=\"highlight-vocab\">preventive medicine</span>, identifying diseases early. <span class=\"highlight-connector\">For example</span>, free checkups reduce the count of critical heart diseases.\n\n<span class=\"highlight-connector\">However</span>, funding this requires high taxes. Critics argue that free service leads to long <span class=\"highlight-vocab\">waiting lists</span>. <span class=\"highlight-connector\">Nevertheless</span>, the moral benefit of saving lives outweigh these financial and logistics concerns.\n\n<span class=\"highlight-connector\">In conclusion</span>, free healthcare ensures a healthy, productive population. Governments should fund it as a priority.",
                breakdown: "<strong>Introduction</strong>: Defines healthcare access and states agreement that it should be free.\n\n<strong>Body 1</strong>: Discusses how free care prevents poverty and highlights the value of early detection.\n\n<strong>Body 2</strong>: Discusses the counterarguments (higher taxes, hospital waiting times) but explains why saving lives is more vital.\n\n<strong>Conclusion</strong>: Restates that free healthcare is a necessary moral duty of any government.",
                vocab: [
                    { word: "Universal healthcare", meaning: "সবার জন্য স্বাস্থ্যসেবা", synonym: "Public healthcare", example: "Developed nations offer universal healthcare to citizens." },
                    { word: "Preventive medicine", meaning: "রোগ প্রতিরোধক চিকিৎসা", synonym: "Proactive care", example: "Vaccination is a form of preventive medicine." },
                    { word: "Waiting list", meaning: "অপেক্ষমাণ তালিকা", synonym: "Queue", example: "Free public clinics often have a long waiting list." }
                ],
                ideas: {
                    for: ["Right to life.", "Reduces poverty from medical bills.", "Prevents epidemics."],
                    against: ["Budget strain.", "Long waiting times.", "Lower doctor pay."]
                }
            },
            {
                text: "Is it the government's responsibility to encourage healthy lifestyles?",
                type: "Opinion Essay",
                sampleAnswer: "Modern lifestyles have led to high illness rates. <span class=\"highlight-connector\">Personally, I believe</span> that governments must run <span class=\"highlight-vocab\">public health campaigns</span> to help citizens choose healthy habits.\n\nUnhealthy eating causes diabetes, creating huge costs for public hospitals. In contrast, introducing a <span class=\"highlight-vocab\">sugar tax</span> reduces soda purchases. <span class=\"highlight-connector\">Thus</span>, government action protects public health.\n\n<span class=\"highlight-connector\">In conclusion</span>, encouraging fitness is a key duty that reduces healthcare costs and raises life expectancy.",
                breakdown: "<strong>Introduction</strong>: Agrees that the government has a responsibility to guide public health habits.\n\n<strong>Body 1</strong>: Explains how government taxes on sugar/junk food directly reduce obesity.\n\n<strong>Body 2</strong>: Outlines the benefits of fitness programs and health awareness in schools.\n\n<strong>Conclusion</strong>: Confirms that promoting fitness keeps the national hospital system stable.",
                vocab: [
                    { word: "Public health campaigns", meaning: "জনস্বাস্থ্য প্রচার", synonym: "Health drives", example: "Anti-smoking public health campaigns save lives." },
                    { word: "Sugar tax", meaning: "চিনির ওপর কর", synonym: "Sweet tax", example: "Imposing a sugar tax reduced soda consumption." }
                ],
                ideas: {
                    for: ["Reduces hospital costs.", "Taxing sugar reduces obesity."],
                    against: ["Restricts personal choice.", "Campaigns cost taxpayers."]
                }
            },
            {
                text: "Do the benefits of fast food outweigh its disadvantages?",
                type: "Advantages & Disadvantages Essay",
                sampleAnswer: "Junk food outlets have expanded rapidly due to low costs. <span class=\"highlight-connector\">I believe that</span> the health dangers of fast food far outweigh its convenience benefits.\n\nFast food offers high <span class=\"highlight-vocab\">affordability</span> for busy workers. <span class=\"highlight-connector\">However</span>, these meals lack <span class=\"highlight-vocab\">nutritional value</span>. Regular eating causes obesity and arterial blockage. <span class=\"highlight-connector\">Consequently</span>, it leads to chronic <span class=\"highlight-vocab\">lifestyle diseases</span>.\n\n<span class=\"highlight-connector\">In conclusion</span>, convenience cannot justify severe health damage. Fast food remains a negative trend.",
                breakdown: "<strong>Introduction</strong>: Introduces fast food and states that disadvantages outweigh advantages.\n\n<strong>Body 1</strong>: Discusses the convenience and low-cost nature of fast food.\n\n<strong>Body 2</strong>: Details the lack of nutrients and the resulting lifestyle diseases like diabetes.\n\n<strong>Conclusion</strong>: Asserts that public health concerns outweigh cheap food benefits.",
                vocab: [
                    { word: "Affordability", meaning: "ক্রয়ক্ষমতা", synonym: "Low cost", example: "The affordability of processed food attracts students." },
                    { word: "Nutritional value", meaning: "পুষ্টিগুণ", synonym: "Nutrients", example: "Organic vegetables have high nutritional value." },
                    { word: "Lifestyle diseases", meaning: "জীবনযাত্রাজনিত রোগ", synonym: "Chronic illnesses", example: "Heart attacks are often lifestyle diseases." }
                ],
                ideas: {
                    for: ["Cheap and fast.", "Consistent taste.", "Creates jobs."],
                    against: ["Obesity risk.", "Lacks vitamins.", "Unhealthy fats."]
                }
            },
            {
                text: "Should smoking be completely banned in public places?",
                type: "Opinion Essay",
                sampleAnswer: "Smoking causes cancer in both smokers and bystanders. <span class=\"highlight-connector\">I agree that</span> smoking should be banned in public zones to prevent <span class=\"highlight-vocab\">second-hand smoke</span> hazards.\n\nPublic smoking exposes families and kids to toxins. <span class=\"highlight-connector\">In addition</span>, it creates litter. A complete ban protects <span class=\"highlight-vocab\">public health</span> and keeps parks clean. <span class=\"highlight-connector\">Indeed</span>, smoke-free cities report fewer lung issues.\n\n<span class=\"highlight-connector\">In conclusion</span>, protecting public health outweighs the personal liberty of smokers to smoke in open areas.",
                breakdown: "<strong>Introduction</strong>: Paraphrases smoking risks and agrees with a public ban.\n\n<strong>Body 1</strong>: Discusses how second-hand smoke harms children and non-smokers.\n\n<strong>Body 2</strong>: Highlights sanitation (cigarette butts) and benefits to public hospital systems.\n\n<strong>Conclusion</strong>: Concludes that the safety of the public is more important than smoker liberty.",
                vocab: [
                    { word: "Second-hand smoke", meaning: "পরোক্ষ ধূমপান", synonym: "Passive smoking", example: "Second-hand smoke is highly dangerous for babies." },
                    { word: "Public health", meaning: "জনস্বাস্থ্য", synonym: "Community health", example: "Clean air is essential for public health." }
                ],
                ideas: {
                    for: ["Protects non-smokers.", "Reduces litter.", "Encourages quitting."],
                    against: ["Limits smoker freedom.", "Reduces bar revenues."]
                }
            },
            {
                text: "Is mental health as important as physical health?",
                type: "Opinion Essay",
                sampleAnswer: "Health programs often focus primarily on physical wellness. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> mental health is equally vital for a <span class=\"highlight-vocab\">holistic health</span> state.\n\nSevere <span class=\"highlight-vocab\">depression</span> ruins work capacity and weakens the body. <span class=\"highlight-connector\">Furthermore</span>, social <span class=\"highlight-vocab\">stigma</span> prevents people from seeking help early, worsening outcomes. <span class=\"highlight-connector\">Thus</span>, brain health must get equal funds.\n\n<span class=\"highlight-connector\">In conclusion</span>, a fit body needs a peaceful mind. Mental therapy must be integrated into standard healthcare.",
                breakdown: "<strong>Introduction</strong>: States that mental health has been ignored and argues that it is as vital as physical wellness.\n\n<strong>Body 1</strong>: Explains how depression impacts physical immunity and work productivity.\n\n<strong>Body 2</strong>: Examines the social stigma and why public funds are needed for counseling.\n\n<strong>Conclusion</strong>: Confirms that holistic health requires funding both physical and mental programs.",
                vocab: [
                    { word: "Holistic health", meaning: "সার্বিক স্বাস্থ্য", synonym: "Overall wellness", example: "Yoga promotes holistic health." },
                    { word: "Depression", meaning: "অবসাদ", synonym: "Melancholy", example: "Depression requires professional counseling." },
                    { word: "Stigma", meaning: "সামাজিক কলঙ্ক", synonym: "Shame", example: "There is a stigma around seeking mental health therapy." }
                ],
                ideas: {
                    for: ["Depression degrades productivity.", "Mind controls the body.", "Prevents suicides."],
                    against: ["Mental symptoms are harder to track.", "Complex treatment."]
                }
            }
        ]
    }
};
