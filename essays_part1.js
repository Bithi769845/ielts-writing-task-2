// essays_part1.js
// Topics 1-4: Education, Technology, Environment, Health (20 prompts)

const essaysPart1 = {
    education: {
    "name": "Education",
    "icon": "bi-book",
    "prompts": [
        {
            "text": "Should university education be free for everyone?",
            "type": "Opinion Essay",
            "sampleAnswer": "The debate over whether <span class=\"highlight-vocab\">tertiary education</span> should be fully funded by the state for all citizens is highly contentious. <span class=\"highlight-connector\">Personally, I believe</span> that while free university access provides equal opportunities and promotes social mobility, it ultimately imposes an unsustainable <span class=\"highlight-vocab\">financial burden</span> on the state and may compromise the quality of higher learning.\n\n<span class=\"highlight-connector\">On the one hand</span>, making higher education free helps students from lower <span class=\"highlight-vocab\">socio-economic backgrounds</span> to escape poverty. It ensures that academic talent is not wasted due to a lack of funds, thereby leveling the playing field. <span class=\"highlight-connector\">For example</span>, countries like Germany and Finland offer free tuition, which has resulted in highly skilled workforces and reduced social inequality. <span class=\"highlight-connector\">Therefore</span>, removing financial barriers can democratize learning and boost national productivity in the long run.\n\n<span class=\"highlight-connector\">On the other hand</span>, funding higher education is extremely costly. Governments must raise taxes to <span class=\"highlight-vocab\">subsidize</span> universities, which potentially deprives other crucial public sectors such as healthcare and infrastructure. <span class=\"highlight-connector\">Moreover</span>, when higher education is completely free, students might lack the motivation to complete their degrees, leading to high dropout rates. This can result in a significant waste of state resources. <span class=\"highlight-connector\">Thus</span>, the value of a degree might be diluted, and universities may struggle with overcrowding and underfunding, leading to poorer educational outcomes.\n\n<span class=\"highlight-connector\">In conclusion</span>, while free university offers high social values by promoting equality, its economic costs are too high to be sustained globally. <span class=\"highlight-connector\">Instead</span>, governments should offer selective financial aid, such as student loans with low interest rates or scholarships for underprivileged students, ensuring that support is directed where it is most needed.",
            "breakdown": "<strong>Introduction</strong>: Paraphrases the topic of university tuition fees and presents a clear opinion (disagreeing with completely free education due to budget issues).\n\n<strong>Body Paragraph 1</strong>: Focuses on the positive side—how free tuition helps poor students and improves the workforce, citing subsidized education rates.\n\n<strong>Body Paragraph 2</strong>: Examines the negative side—explaining the high taxation requirements and how it leads to students taking degrees less seriously.\n\n<strong>Conclusion</strong>: Summarizes both sides and re-asserts that targeted scholarships are a better solution.",
            "vocab": [
                {
                    "word": "Tertiary education",
                    "meaning": "উচ্চশিক্ষা",
                    "synonym": "Higher education",
                    "example": "Many students seek tertiary education abroad."
                },
                {
                    "word": "Financial burden",
                    "meaning": "অর্থনৈতিক বোঝা",
                    "synonym": "Monetary strain",
                    "example": "High tuition fees create a financial burden for parents."
                },
                {
                    "word": "Socio-economic background",
                    "meaning": "আর্থ-সামাজিক অবস্থা",
                    "synonym": "Social class",
                    "example": "Students from all socio-economic backgrounds deserve equal chances."
                },
                {
                    "word": "Subsidize",
                    "meaning": "ভর্তুকি দেওয়া",
                    "synonym": "Fund / Support",
                    "example": "The government should subsidize public transit."
                }
            ],
            "ideas": {
                "for": [
                    "Equal opportunities for poor families.",
                    "Increases country's educated workforce.",
                    "Reduces student debt stress."
                ],
                "against": [
                    "Very expensive for government taxes.",
                    "May reduce quality of university facilities.",
                    "Some students might not take studies seriously."
                ]
            }
        },
        {
            "text": "Is online learning better than classroom learning?",
            "type": "Discussion Essay",
            "sampleAnswer": "The rapid rise of the internet has transformed the educational landscape, sparking intense debates on whether online learning is superior to traditional classroom learning. <span class=\"highlight-connector\">While</span> virtual learning offers unprecedented flexibility and convenience, physical classrooms remain essential to foster <span class=\"highlight-vocab\">interpersonal skills</span>. <span class=\"highlight-connector\">I believe that</span> a hybrid system combining both methods is the most effective approach for modern education.\n\n<span class=\"highlight-connector\">On the one hand</span>, online platforms permit <span class=\"highlight-vocab\">self-paced learning</span> from the comfort of home, saving hours of daily travel. This is highly beneficial for working professionals who wish to upskill without leaving their jobs. <span class=\"highlight-connector\">For instance</span>, a student can access recorded lectures from top global universities at any time, allowing them to review difficult material repeatedly. <span class=\"highlight-connector\">However</span>, online education ignores the social aspects of development. The <span class=\"highlight-vocab\">digital divide</span> also leaves students from low-income families behind due to a lack of reliable internet, creating educational inequality.\n\n<span class=\"highlight-connector\">On the other hand</span>, physical classrooms create structured, disciplined communities. Students learn values like teamwork, empathy, and conflict resolution by interacting with peers and teachers daily. This face-to-face interaction builds emotional intelligence that screens cannot replicate. <span class=\"highlight-connector\">Furthermore</span>, face-to-face feedback allows teachers to tailor lessons to individual student needs immediately, keeping students motivated. <span class=\"highlight-connector\">Therefore</span>, physical school environments are vital for young minds to develop critical social skills and self-discipline.\n\n<span class=\"highlight-connector\">In conclusion</span>, online learning is highly convenient and customizable, but classroom interactions remain indispensable for holistic child development. <span class=\"highlight-connector\">Hence</span>, the best educational model is one that integrates online resources into the traditional school framework.",
            "breakdown": "<strong>Introduction</strong>: Introduces the contrast between digital and physical classrooms and gives a balanced thesis statement.\n\n<strong>Body 1</strong>: Explains the flexible advantages of online learning but identifies the lack of social interaction.\n\n<strong>Body 2</strong>: Highlights the unique social and moral benefits of physical schools.\n\n<strong>Conclusion</strong>: Concludes that offline learning is irreplaceable but can be enhanced by online resources.",
            "vocab": [
                {
                    "word": "Interpersonal skills",
                    "meaning": "যোগাযোগ দক্ষতা",
                    "synonym": "Social skills",
                    "example": "Team games help kids develop interpersonal skills."
                },
                {
                    "word": "Self-paced learning",
                    "meaning": "নিজের গতিতে শেখা",
                    "synonym": "Independent learning",
                    "example": "E-courses offer self-paced learning styles."
                },
                {
                    "word": "Digital divide",
                    "meaning": "প্রযুক্তির বৈষম্য",
                    "synonym": "Technology gap",
                    "example": "The digital divide prevents poor communities from accessing classes."
                }
            ],
            "ideas": {
                "for": [
                    "Flexible schedules.",
                    "Saves transit costs.",
                    "Learn at own speed."
                ],
                "against": [
                    "No personal bonding.",
                    "Requires high self-discipline.",
                    "Tech issues."
                ]
            }
        },
        {
            "text": "Should schools focus more on practical skills than academic subjects?",
            "type": "Discussion Essay",
            "sampleAnswer": "In today's highly competitive job market, the purpose of school education is a subject of constant debate. Some educators argue that schools should place a stronger emphasis on <span class=\"highlight-vocab\">vocational training</span> rather than traditional academic subjects. <span class=\"highlight-connector\">While</span> practical skills significantly boost immediate <span class=\"highlight-vocab\">employability</span> and prepare students for daily life, <span class=\"highlight-connector\">I believe</span> that a balanced <span class=\"highlight-vocab\">curriculum</span> is essential for a student's long-term intellectual and career success.\n\n<span class=\"highlight-connector\">On the one hand</span>, practical skills prepare students for specific, real-world professions like plumbing, programming, or financial management. <span class=\"highlight-connector\">Indeed</span>, hands-on training keeps less-academic students motivated and ready to join the workforce immediately after graduation. This reduces youth unemployment and fills critical gaps in the trade sector. For instance, learning how to manage personal taxes prevents financial difficulties in adulthood. <span class=\"highlight-connector\">Furthermore</span>, basic practical skills like cooking, budgeting, or emergency first aid are necessary for daily survival. <span class=\"highlight-connector\">Therefore</span>, ignoring these skills can leave young adults completely unprepared for the demands of independent living.\n\n<span class=\"highlight-connector\">On the other hand</span>, academic subjects like history, mathematics, and literature build critical thinking, logical reasoning, and analytical abilities. Without a solid academic foundation, students lack the broader perspective required to solve complex problems in their careers. Subjects like history foster cultural awareness and empathy, which are indispensable qualities for any citizen. <span class=\"highlight-connector\">Moreover</span>, advanced professional fields like medicine, engineering, or law require deep theoretical knowledge. A <span class=\"highlight-vocab\">well-rounded education</span> ensures that students can adapt to different careers rather than being locked into a single trade.\n\n<span class=\"highlight-connector\">In conclusion</span>, practical skills are crucial for economic survival, but academic subjects are vital to develop the mind and encourage innovation. <span class=\"highlight-connector\">Thus</span>, schools must integrate both aspects, offering vocational options alongside rigorous academic studies.",
            "breakdown": "<strong>Introduction</strong>: Introduces the vocational vs. academic debate and proposes a balanced curriculum.\n\n<strong>Body 1</strong>: Focuses on the benefits of practical skills for jobs.\n<strong>Body 2</strong>: Focuses on the benefits of academic subjects for cognitive development.\n<strong>Conclusion</strong>: Restates that combining both yields the best educational system.",
            "vocab": [
                {
                    "word": "Vocational training",
                    "meaning": "কারিগরি প্রশিক্ষণ",
                    "synonym": "Practical learning",
                    "example": "Schools should offer vocational training like coding."
                },
                {
                    "word": "Employability",
                    "meaning": "কর্মসংস্থান যোগ্যতা",
                    "synonym": "Job readiness",
                    "example": "Language skills improve your employability."
                },
                {
                    "word": "Curriculum",
                    "meaning": "পাঠ্যসূচী",
                    "synonym": "Syllabus",
                    "example": "The school curriculum includes math and science."
                },
                {
                    "word": "Well-rounded education",
                    "meaning": "সর্বাঙ্গীন শিক্ষা",
                    "synonym": "Balanced studies",
                    "example": "A well-rounded education fosters critical thinkers."
                }
            ],
            "ideas": {
                "for": [
                    "Better prepares students for jobs.",
                    "Useful life skills.",
                    "Keeps practical minds engaged."
                ],
                "against": [
                    "Theory builds critical thinking.",
                    "Advanced fields need a mathematical base."
                ]
            }
        },
        {
            "text": "Is homework beneficial for students?",
            "type": "Opinion Essay",
            "sampleAnswer": "In the modern educational system, the quantity of homework assigned to young students has increased significantly. The role of homework in children's education remains a highly controversial topic among teachers and parents. <span class=\"highlight-connector\">Personally, I believe</span> that while moderate homework is beneficial to reinforce learning, excessive assignments harm children's <span class=\"highlight-vocab\">cognitive development</span> and cause severe physical and mental <span class=\"highlight-vocab\">burnout</span>.\n\n<span class=\"highlight-connector\">On the one hand</span>, homework reinforces what has been taught in class and encourages self-study habits. It teaches children time management, self-discipline, and responsibility from a young age. This habit helps them become independent learners who do not rely solely on classroom guidance. <span class=\"highlight-connector\">Additionally</span>, it allows parents to monitor their child's academic progress and understand their strengths. This bridge between home and school is highly useful. <span class=\"highlight-connector\">Therefore</span>, a reasonable amount of practice at home can solidify a student's understanding of key concepts and help them perform better.\n\n<span class=\"highlight-connector\">On the other hand</span>, when homework is excessive, it becomes counterproductive. Children spend their entire evening sitting, which leads to physical inactivity and related health issues. As a result, children suffer from sleep deprivation and mental fatigue, which decreases their performance in school. <span class=\"highlight-connector\">Moreover</span>, it deprives them of play, hobbies, and family bonding time, which are essential for social and emotional growth. Instead of fostering curiosity, heavy homework loads encourage stress and <span class=\"highlight-vocab\">rote learning</span> just to complete tasks. <span class=\"highlight-connector\">Consequently</span>, children develop a negative attitude towards school and educational activities in general.\n\n<span class=\"highlight-connector\">To conclude</span>, homework is a useful tool when used in moderation to review class material. <span class=\"highlight-connector\">However</span>, schools must limit the volume of home assignments to ensure children have enough leisure time for a healthy, balanced childhood.",
            "breakdown": "<strong>Introduction</strong>: Paraphrases the topic and states a clear opinion that homework is generally counterproductive when excessive.\n\n<strong>Body 1</strong>: Discusses the minimal benefits (revision) and contrasts them with stress and burnout.\n\n<strong>Body 2</strong>: Discusses how homework prevents physical play and forces memorization.\n\n<strong>Conclusion</strong>: Concludes that schools must limit homework to support holistic development.",
            "vocab": [
                {
                    "word": "Cognitive development",
                    "meaning": "মানসিক বিকাশ",
                    "synonym": "Mental growth",
                    "example": "Play is crucial for cognitive development in toddlers."
                },
                {
                    "word": "Burnout",
                    "meaning": "ক্লান্তি",
                    "synonym": "Exhaustion",
                    "example": "Long work hours lead to employee burnout."
                },
                {
                    "word": "Rote learning",
                    "meaning": "মুখস্থ বিদ্যা",
                    "synonym": "Memorization",
                    "example": "Rote learning does not build problem-solving skills."
                }
            ],
            "ideas": {
                "for": [
                    "Reinforces class lessons.",
                    "Builds study habits."
                ],
                "against": [
                    "Causes stress and burnout.",
                    "Limits play time.",
                    "No direct proof of benefits."
                ]
            }
        },
        {
            "text": "Should children start learning a foreign language in primary school?",
            "type": "Opinion Essay",
            "sampleAnswer": "In an increasingly globalized economy, multilingualism has become a highly sought-after asset. Many educators suggest that learning a second language should begin as early as primary school. <span class=\"highlight-connector\">I strongly believe that</span> children should start learning a foreign language during their early school years because their brains have greater <span class=\"highlight-vocab\">cognitive flexibility</span>, which makes language acquisition easier and more natural than during adulthood.\n\n<span class=\"highlight-connector\">On the one hand</span>, young learners absorb pronunciation, grammar rules, and vocabulary effortlessly compared to adults. They are less self-conscious about making mistakes, which helps them build fluency quickly. This early exposure leads to natural <span class=\"highlight-vocab\">bilingualism</span>, which is a highly valued skill. This early exposure helps children sound like native speakers, which is much harder to achieve when learning later in life. <span class=\"highlight-connector\">For example</span>, children who learn two languages from childhood often develop better problem-solving skills and multi-tasking abilities due to active brain usage. It also expands their horizons and builds cultural tolerance.\n\n<span class=\"highlight-connector\">On the other hand</span>, critics argue that introducing a foreign language early might confuse children and hinder their native <span class=\"highlight-vocab\">linguistic development</span>. Moreover, learning a new vocabulary teaches them about different cultures and fosters global empathy from an early age. <span class=\"highlight-connector\">However</span>, scientific research shows that the human brain is fully capable of learning multiple languages simultaneously without negative effects on mother tongue proficiency. <span class=\"highlight-connector\">In fact</span>, it expands their cognitive capacity and prepares them for future academic success.\n\n<span class=\"highlight-connector\">In conclusion</span>, the cognitive and cultural benefits of early language learning are immense. <span class=\"highlight-connector\">Therefore</span>, primary schools should incorporate foreign language classes into their standard curriculum to prepare children for a diverse, interconnected world.",
            "breakdown": "<strong>Introduction</strong>: Introduces early language learning and states a strong agreement.\n\n<strong>Body 1</strong>: Discusses cognitive flexibility, natural pronunciation, and debunks the confusion argument.\n\n<strong>Body 2</strong>: Highlights linguistic development and global awareness.\n\n<strong>Conclusion</strong>: Re-asserts that language learning should start as early as primary school.",
            "vocab": [
                {
                    "word": "Cognitive flexibility",
                    "meaning": "মানসিক নমনীয়তা",
                    "synonym": "Adaptability",
                    "example": "Bilinguals show high cognitive flexibility."
                },
                {
                    "word": "Bilingualism",
                    "meaning": "দ্বিভাষিকতা",
                    "synonym": "Multilingualism",
                    "example": "Bilingualism provides structural benefits to child development."
                },
                {
                    "word": "Linguistic development",
                    "meaning": "ভাষাগত বিকাশ",
                    "synonym": "Language growth",
                    "example": "Reading improves kids' linguistic development."
                }
            ],
            "ideas": {
                "for": [
                    "Young brains absorb faster.",
                    "Improves pronunciation.",
                    "Global awareness."
                ],
                "against": [
                    "Confuses early native tongue skills.",
                    "Shortage of teachers."
                ]
            }
        }
    ]
},
    technology: {
    "name": "Technology",
    "icon": "bi-laptop",
    "prompts": [
        {
            "text": "Do the advantages of artificial intelligence outweigh the disadvantages?",
            "type": "Advantages & Disadvantages Essay",
            "sampleAnswer": "In recent years, Artificial Intelligence has progressed from a futuristic concept to an everyday reality. Rapid <span class=\"highlight-vocab\">technological advancements</span> have introduced Artificial Intelligence (AI) into almost every industry. <span class=\"highlight-connector\">While</span> AI risks creating <span class=\"highlight-vocab\">redundant workers</span> and raises important ethical concerns regarding privacy, <span class=\"highlight-connector\">I believe</span> its immense efficiency, computational capacity, and safety benefits far outweigh the disadvantages.\n\n<span class=\"highlight-connector\">On the one hand</span>, AI automation streamlines complex processes, speeding up research, data analysis, and medical diagnoses. AI-driven systems can analyze medical images with high accuracy, detecting diseases like cancer early. By performing repetitive and mundane tasks, AI allows human employees to focus on creative and strategic endeavors. <span class=\"highlight-connector\">Furthermore</span>, robots can perform dangerous jobs, such as deep-sea exploration, mining, or nuclear waste cleanup, without risking human lives. This protects workers from occupational hazards. <span class=\"highlight-connector\">Therefore</span>, AI is highly efficient and preserves human safety in hazardous environments where humans would face immediate danger.\n\n<span class=\"highlight-connector\">On the other hand</span>, the rise of AI could lead to severe job displacement, especially for low-skilled workers in manufacturing and administrative roles, which could widen the wealth gap. <span class=\"highlight-connector\">Moreover</span>, machines lack human <span class=\"highlight-vocab\">empathy</span> and emotional intelligence, which are vital in fields like teaching and nursing. Furthermore, there are concerns about algorithmic bias and data manipulation, which could lead to unfair decisions. <span class=\"highlight-connector\">Nonetheless</span>, these risks can be minimized if governments create retraining programs for workers and regulate AI usage to support humans rather than replace them.\n\n<span class=\"highlight-connector\">In conclusion</span>, although the rise of AI presents challenges regarding unemployment and ethical use, its contributions to medicine, safety, and efficiency make it indispensable. The benefits clearly outweigh the drawbacks if managed properly.",
            "breakdown": "<strong>Introduction</strong>: States the rise of AI and gives the opinion that advantages outweigh disadvantages.\n\n<strong>Body 1</strong>: Explains advantages—industrial speed, medical breakthroughs, safety.\n\n<strong>Body 2</strong>: Explains disadvantages—job losses and lack of emotional intelligence.\n\n<strong>Conclusion</strong>: Re-affirms that AI's benefits are superior if proper government policies are in place.",
            "vocab": [
                {
                    "word": "Technological advancements",
                    "meaning": "প্রযুক্তিগত অগ্রগতি",
                    "synonym": "Tech progress",
                    "example": "Technological advancements have eased remote communication."
                },
                {
                    "word": "Redundant workers",
                    "meaning": "অপ্রয়োজনীয় কর্মী",
                    "synonym": "Unemployed staff",
                    "example": "Automation might turn assembly line labor into redundant workers."
                },
                {
                    "word": "Empathy",
                    "meaning": "সহানুভূতি",
                    "synonym": "Compassion",
                    "example": "Doctors need empathy when talking to patients."
                }
            ],
            "ideas": {
                "for": [
                    "Speeds up analysis.",
                    "Performs risky jobs safely.",
                    "Increases efficiency."
                ],
                "against": [
                    "Job displacement.",
                    "No human feeling.",
                    "Risk of military weapons."
                ]
            }
        },
        {
            "text": "Has technology improved people's quality of life?",
            "type": "Opinion Essay",
            "sampleAnswer": "From smartphones to medical breakthroughs, technological innovation has redefined the human experience. Technology has integrated itself into every aspect of modern life, changing how we communicate, work, and travel. <span class=\"highlight-connector\">Personally, I believe</span> that while technology offers incredible convenience and global connectivity, it has also introduced a highly harmful <span class=\"highlight-vocab\">sedentary lifestyle</span> and created severe safety and privacy risks.\n\n<span class=\"highlight-connector\">On the one hand</span>, technological innovations have made life much easier. Communication is now instant; family members can connect globally through video calls in seconds. Online shopping and banking services allow individuals to manage their lives with a few clicks, saving valuable time. <span class=\"highlight-connector\">Additionally</span>, medical technology has improved life expectancy by curing diseases. <span class=\"highlight-connector\">For instance</span>, online platforms allow people to work or study from anywhere, saving travel times and cost. <span class=\"highlight-connector\">Thus</span>, technology has made the world more connected, efficient, and accessible.\n\n<span class=\"highlight-connector\">On the other hand</span>, this digital obsession has reduced physical activity. People spend hours sitting in front of screens, leading to health issues like obesity, heart disease, and back pain. Children also play less outdoors, which hurts their growth. As people interact more through screens, they face isolation and a decline in real-world relationships. <span class=\"highlight-connector\">Moreover</span>, the rise of the internet has exposed users to <span class=\"highlight-vocab\">data privacy</span> leaks and cybercrimes, where personal information is stolen by hackers. This constant connectivity also causes stress, anxiety, and sleep disorders.\n\n<span class=\"highlight-connector\">In conclusion</span>, while technology has enhanced our quality of life in terms of convenience and medical progress, it has negatively affected our physical and mental health. A balanced approach to device usage is necessary to truly benefit from technological growth.",
            "breakdown": "<strong>Introduction</strong>: Acknowledges the convenience of technology but states that it has negative health impacts.\n\n<strong>Body 1</strong>: Explains convenience but contrasts it with physical inactivity and sedentary habits.\n\n<strong>Body 2</strong>: Explains the security risks and data privacy violations.\n\n<strong>Conclusion</strong>: Summarizes that balance is needed to safeguard physical health.",
            "vocab": [
                {
                    "word": "Sedentary lifestyle",
                    "meaning": "নিষ্ক্রিয় জীবনধারা",
                    "synonym": "Inactive living",
                    "example": "Office desks lead to a sedentary lifestyle."
                },
                {
                    "word": "Data privacy",
                    "meaning": "তথ্য গোপনীয়তা",
                    "synonym": "Info security",
                    "example": "Laws protect user data privacy from hackers."
                }
            ],
            "ideas": {
                "for": [
                    "Instant communication.",
                    "Medical tech.",
                    "Home convenience."
                ],
                "against": [
                    "Mobile addiction.",
                    "Sedentary disease risk.",
                    "Privacy threats."
                ]
            }
        },
        {
            "text": "Should children have limited screen time?",
            "type": "Opinion Essay",
            "sampleAnswer": "With the ubiquity of digital entertainment, children are exposed to screens from a very early age. In the modern era, children spend hours on tablets, smartphones, and computers daily. <span class=\"highlight-connector\">I strongly believe that</span> parents must impose strict limits on screen time to protect children's physical health, mental development, and social skills from a young age.\n\n<span class=\"highlight-connector\">On the one hand</span>, excessive screen use causes immediate physical problems. It leads to eye strain, headaches, and poor posture. <span class=\"highlight-connector\">Furthermore</span>, sitting for hours results in <span class=\"highlight-vocab\">physical inactivity</span>, which is a major cause of childhood obesity and related health issues. This lack of movement can lead to long-term chronic issues, such as type 2 diabetes and joint strain. Children who are glued to screens miss out on outdoor sports, which are crucial for building strong bones and muscles. <span class=\"highlight-connector\">Therefore</span>, unlimited screen time directly harms physical health.\n\n<span class=\"highlight-connector\">On the other hand</span>, uncontrolled device usage affects a child's mental growth. Too much screen time reduces attention spans and leads to poor academic performance. It is crucial for children to interact with the physical world to understand spatial reasoning and real-world cause and effect. <span class=\"highlight-connector\">Moreover</span>, without proper <span class=\"highlight-vocab\">parental guidance</span>, children can access violent or inappropriate content, leading to behavioral issues. <span class=\"highlight-connector\">In contrast</span>, children who play outside learn how to share, communicate, and solve conflicts with peers, which is essential for emotional intelligence.\n\n<span class=\"highlight-connector\">To conclude</span>, limiting screen hours is essential to ensure children grow up active, healthy, and socially capable. Parents should encourage outdoor activities and reading instead of digital entertainment.",
            "breakdown": "<strong>Introduction</strong>: Introduces screens and states strong agreement with limiting them.\n\n<strong>Body 1</strong>: Focuses on physical health issues (sight, bones) and inactive life.\n\n<strong>Body 2</strong>: Focuses on content safety and parental roles.\n\n<strong>Conclusion</strong>: Re-asserts screen limits as a key parenting duty.",
            "vocab": [
                {
                    "word": "Physical inactivity",
                    "meaning": "শারীরিক নিষ্ক্রিয়তা",
                    "synonym": "Lack of exercise",
                    "example": "Physical inactivity is a major cause of youth obesity."
                },
                {
                    "word": "Parental guidance",
                    "meaning": "পিতামাতার নির্দেশনা",
                    "synonym": "Adult supervision",
                    "example": "Media contents require parental guidance for young viewers."
                }
            ],
            "ideas": {
                "for": [
                    "Protects eyesight.",
                    "Encourages sports.",
                    "Better sleep."
                ],
                "against": [
                    "Limits digital learning resources.",
                    "Hard to monitor for busy parents."
                ]
            }
        },
        {
            "text": "Is social media doing more harm than good?",
            "type": "Opinion Essay",
            "sampleAnswer": "Social media platforms have revolutionized communication, allowing instant sharing of ideas and images globally. Social media networks now connect billions of people worldwide, changing how information is shared. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> social media does more harm than good because it causes severe psychological issues and spreads misinformation, which can divide communities.\n\n<span class=\"highlight-connector\">On the one hand</span>, social platforms can cause mental health problems like anxiety and depression. Users, especially teenagers, often experience low self-esteem due to constant <span class=\"highlight-vocab\">social comparison</span> with others' curated lives. The pressure to present an idealized version of oneself online causes constant anxiety and peer envy. <span class=\"highlight-connector\">Moreover</span>, <span class=\"highlight-vocab\">cyberbullying</span> has become a major issue, allowing anonymous users to harass others. This digital harassment can follow children into their homes, leaving them with no safe space. <span class=\"highlight-connector\">Consequently</span>, many young people suffer from mental distress and feel disconnected from reality. Moreover, spending too much time online reduces the quality of sleep, which directly affects general concentration and physical health.\n\n<span class=\"highlight-connector\">On the other hand</span>, social media facilitates the rapid spread of fake news. This can mislead communities and create social division or panic during crises. Consequently, societies are becoming more polarized as users only consume information that matches their biases. <span class=\"highlight-connector\">Although</span> social media helps small businesses market their products and allows friends to stay in touch, these advantages are outweighed by its negative impact on societal peace and mental health.\n\n<span class=\"highlight-connector\">In conclusion</span>, while social media has some utility in communication and business, its negative impacts on mental well-being and truth are severe. Users must limit their usage to protect their mental health.",
            "breakdown": "<strong>Introduction</strong>: Paraphrases social networking and states agreement with the 'harm' view.\n\n<strong>Body 1</strong>: Focuses on social comparison, envy, and cyberbullying.\n<strong>Body 2</strong>: Discusses misinformation and societal polarization.\n<strong>Conclusion</strong>: Re-states that mental safety outweighs minor commercial benefits.",
            "vocab": [
                {
                    "word": "Cyberbullying",
                    "meaning": "অনলাইন হয়রানি",
                    "synonym": "Online harassment",
                    "example": "Cyberbullying causes deep stress in school kids."
                },
                {
                    "word": "Social comparison",
                    "meaning": "সামাজিক তুলনা",
                    "synonym": "Peer comparison",
                    "example": "Instagram encourages constant social comparison."
                }
            ],
            "ideas": {
                "for": [
                    "Spread of fake news.",
                    "Cyberbullying.",
                    "Low self-esteem."
                ],
                "against": [
                    "Builds global support groups.",
                    "Free marketing tool."
                ]
            }
        },
        {
            "text": "Will computers eventually replace teachers?",
            "type": "Opinion Essay",
            "sampleAnswer": "The integration of digital technology in education has led some to question the future role of human educators. With the rise of advanced educational software and Artificial Intelligence, computers are now capable of delivering customized lessons. <span class=\"highlight-connector\">Nevertheless</span>, <span class=\"highlight-connector\">I strongly believe</span> that computers will never completely replace human teachers because they lack the necessary <span class=\"highlight-vocab\">human touch</span> and cannot guide students' moral and social development.\n\n<span class=\"highlight-connector\">On the one hand</span>, computers can store and transmit vast amounts of information. They can adapt lessons to a student's learning speed, which is helpful. <span class=\"highlight-connector\">However</span>, computers cannot inspire or motivate students. A computer program cannot understand a student's frustration or celebrate their success with genuine joy. Teachers do not just read facts; they encourage, empathize with, and support students emotionally. <span class=\"highlight-connector\">For example</span>, a teacher can notice if a student is sad or struggling and offer personal help.\n\n<span class=\"highlight-connector\">On the other hand</span>, classrooms require human leadership to maintain discipline and teach social rules. Children learn how to collaborate, respect others, and develop their <span class=\"highlight-vocab\">moral development</span> by observing their teachers in real-life situations. They learn social etiquette, respect for authority, and conflict resolution by interacting with teachers. A machine cannot correct a child's behavior or teach moral values. <span class=\"highlight-connector\">Therefore</span>, classrooms without human guides would fail to develop good citizens.\n\n<span class=\"highlight-connector\">In conclusion</span>, while computers are excellent tools for delivering information, they cannot replace the empathy, motivation, and moral guidance that only human teachers can provide. Ultimately, technology is a powerful tool to assist education, but the human guide remains irreplaceable.",
            "breakdown": "<strong>Introduction</strong>: Paraphrases AI tools and declares that computers will never fully replace teachers.\n\n<strong>Body 1</strong>: Explains the need for emotional bonding, inspiration, and moral guidance in child development.\n\n<strong>Body 2</strong>: Discusses classroom discipline and behavioral management.\n\n<strong>Conclusion</strong>: Confirms that software remains an aid, not a replacement for human educators.",
            "vocab": [
                {
                    "word": "Human touch",
                    "meaning": "মানবিক সংযোগ",
                    "synonym": "Personal connection",
                    "example": "Automated care lacks the human touch."
                },
                {
                    "word": "Moral development",
                    "meaning": "নৈতিক বিকাশ",
                    "synonym": "Ethical growth",
                    "example": "Teachers guide both math and moral development."
                }
            ],
            "ideas": {
                "for": [
                    "Cheaper than paying teachers.",
                    "Accessible 24/7."
                ],
                "against": [
                    "No moral guidance.",
                    "No real human empathy.",
                    "Cannot control rowdy classes."
                ]
            }
        }
    ]
},
    environment: {
    "name": "Environment",
    "icon": "bi-tree",
    "prompts": [
        {
            "text": "Some people think that zoos are cruel and all the zoos should be closed. However, some people think zoos are useful to protect the rare animals. Discuss both these views and give your opinion.",
            "type": "Discussion Essay",
            "sampleAnswer": "The existence of zoos has long been a subject of intense debate. <span class=\"highlight-connector\">While</span> many argue that keeping animals in captivity is inherently cruel and advocate for the closure of all zoos, others maintain that these institutions play a vital role in wildlife conservation. This essay will examine both perspectives before concluding that modern, well-regulated zoological parks are necessary for the protection of endangered species.\n\nThose who oppose zoos primarily base their arguments on animal welfare. They contend that confining wild animals to artificial enclosures, regardless of how closely they mimic natural habitats, is a violation of their fundamental rights. In captivity, animals are deprived of their natural behaviors, such as hunting, migrating, and establishing complex social hierarchies. This confinement often leads to physical and psychological distress, famously known as 'zoochosis,' where animals exhibit repetitive, unnatural movements. From this viewpoint, no educational or entertainment value can justify the suffering inflicted upon sentient beings for human amusement.\n\n<span class=\"highlight-connector\">Conversely</span>, supporters of zoos highlight their indispensable role in global conservation efforts. In an era where natural habitats are being rapidly destroyed by deforestation and climate change, zoos often serve as the last refuge for endangered species. Through international captive breeding programs, modern zoos have successfully saved several species from the brink of extinction, such as the Arabian Oryx and the California Condor, eventually reintroducing them into the wild. <span class=\"highlight-connector\">Furthermore</span>, zoos provide a unique educational platform, allowing the public to connect with wildlife, which can foster a sense of environmental responsibility and generate vital funding for global conservation projects.\n\n<span class=\"highlight-connector\">In my opinion</span>, <span class=\"highlight-connector\">while</span> the traditional concept of a zoo merely for public entertainment is outdated and cruel, modern conservation-focused sanctuaries are essential. The unfortunate reality is that the wild is no longer safe for many species. <span class=\"highlight-connector\">Therefore</span>, carefully managed institutions that prioritize breeding, research, and rehabilitation are currently a necessary evil to prevent mass extinctions.\n\n<span class=\"highlight-connector\">In conclusion</span>, <span class=\"highlight-connector\">although</span> the ethical concerns regarding animal captivity are highly valid, the protective and educational functions of modern zoos make them an indispensable tool in the fight against biodiversity loss.",
            "breakdown": "<strong>Introduction</strong>: Outlines the conflict between animal rights activists and conservationists. States a clear thesis supporting modern, regulated zoos.\n\n<strong>Body Paragraph 1 (Cruelty)</strong>: Focuses on animal welfare arguments—the unnatural enclosures, loss of wild hunting behaviors, and psychological distress ('zoochosis').\n\n<strong>Body Paragraph 2 (Conservation)</strong>: Outlines the support side—captive breeding saving species, reintroduction efforts, and public awareness.\n\n<strong>Opinion Paragraph</strong>: States that modern, scientific sanctuaries are vital because natural habitats are too unsafe due to deforestation.\n\n<strong>Conclusion</strong>: Acknowledges ethical drawbacks but highlights preservation achievements as crucial.",
            "vocab": [
                {
                    "word": "Wildlife conservation",
                    "meaning": "বন্যপ্রাণী সংরক্ষণ",
                    "synonym": "Animal preservation",
                    "example": "Zoos play a vital role in wildlife conservation."
                },
                {
                    "word": "Captivity",
                    "meaning": "বন্দিদশা",
                    "synonym": "Confinement",
                    "example": "Animals born in captivity struggle to survive in the wild."
                },
                {
                    "word": "Endangered species",
                    "meaning": "বিপন্ন প্রজাতি",
                    "synonym": "Threatened animals",
                    "example": "The blue whale is a protected endangered species."
                },
                {
                    "word": "Biodiversity loss",
                    "meaning": "জীববৈচিত্র্য হ্রাস",
                    "synonym": "Ecological decline",
                    "example": "Deforestation accelerated biodiversity loss globally."
                }
            ],
            "ideas": {
                "for": [
                    "Zoos protect rare species.",
                    "Captive breeding programs save animals.",
                    "Educates public on nature."
                ],
                "against": [
                    "Enclosures restrict freedom.",
                    "Causes zoochosis distress.",
                    "Cruel containment."
                ]
            }
        },
        {
            "text": "What is the best way to reduce pollution?",
            "type": "Problem & Solution Essay",
            "sampleAnswer": "The rapid development of cities has brought major environmental challenges that threaten global ecosystems. Rapid industrialization and urbanization have led to severe environmental degradation globally, threatening human health. <span class=\"highlight-connector\">In my opinion</span>, the most effective way to reduce pollution is by imposing strict taxes on factory emissions and investing heavily in <span class=\"highlight-vocab\">eco-friendly alternatives</span> like public transport.\n\n<span class=\"highlight-connector\">On the one hand</span>, industrial factories are the main source of air and water pollution. They release toxic gases and untreated chemical waste into the environment. To solve this, governments must levy heavy penalties and taxes on polluting industries. This strict enforcement will make sustainable practices more financially attractive to businesses. This will force companies to adopt cleaner, green technologies. <span class=\"highlight-connector\">Furthermore</span>, strict regulations should be enforced to ensure factories treat their waste before discharging it into water bodies, preventing soil pollution.\n\n<span class=\"highlight-connector\">On the other hand</span>, vehicular emissions contribute significantly to urban air pollution. To address this, governments must invest in green public transport infrastructure. Building electric bus networks and expanding high-speed subways will encourage citizens to leave their private cars at home, reducing emissions. Furthermore, transition to electric vehicles should be supported by government subsidies to reduce reliance on oil. <span class=\"highlight-connector\">Additionally</span>, promoting walking and cycling by building dedicated lanes can significantly lower city pollution and traffic congestion.\n\n<span class=\"highlight-connector\">In conclusion</span>, while individual efforts are helpful, government intervention is crucial. By combining strict emission taxes with the development of clean public infrastructure, we can achieve a significant, long-term reduction in global pollution levels.",
            "breakdown": "<strong>Introduction</strong>: Mentions the pollution threat and outlines solutions: emission taxes and green transit.\n\n<strong>Body 1</strong>: Explains the problem (factory smoke) and proposes emission penalties.\n\n<strong>Body 2</strong>: Explains the public transit solution to reduce private vehicle exhaust.\n\n<strong>Conclusion</strong>: Summarizes that regulatory laws and green options are the finest remedy.",
            "vocab": [
                {
                    "word": "Eco-friendly alternatives",
                    "meaning": "পরিবেশ-বান্ধব বিকল্প",
                    "synonym": "Green options",
                    "example": "Bikes are eco-friendly alternatives to cars."
                },
                {
                    "word": "Environmental degradation",
                    "meaning": "পরিবেশের ক্ষতি",
                    "synonym": "Nature damage",
                    "example": "Plastic bags cause environmental degradation."
                }
            ],
            "ideas": {
                "for": [
                    "Strict factory taxes.",
                    "Subsidizing green public transit.",
                    "Community cleanup campaigns."
                ],
                "against": [
                    "Can slow economic growth.",
                    "Enforcement is hard in poor cities."
                ]
            }
        },
        {
            "text": "Should governments invest more on renewable energy?",
            "type": "Opinion Essay",
            "sampleAnswer": "As global energy demand rises, the depletion of fossil fuels presents a dual crisis of energy security and climate change. Most countries today still depend heavily on <span class=\"highlight-vocab\">fossil fuels</span>, which are the main cause of global warming. <span class=\"highlight-connector\">I believe that</span> governments must prioritize funding for solar, wind, and hydro energy because they are <span class=\"highlight-vocab\">sustainable sources</span> that protect the environment and secure future energy needs.\n\n<span class=\"highlight-connector\">On the one hand</span>, burning coal and oil releases massive amounts of carbon dioxide, leading to rising global temperatures and extreme weather events. Transitioning to renewable energy is the only way to stop this ecological damage. This shift is essential to prevent catastrophic climate events and preserve biodiversity. <span class=\"highlight-connector\">Although</span> the initial setup costs for solar panels and wind turbines are high, they provide unlimited, free energy once installed, reducing long-term costs. <span class=\"highlight-connector\">Thus</span>, they represent a highly cost-effective investment over time.\n\n<span class=\"highlight-connector\">On the other hand</span>, relying on green energy makes a nation self-sufficient. It reduces dependency on importing oil from other nations, which stabilizes the economy during global crises. Developing solar and wind power plants creates local jobs that cannot be outsourced, boosting local economies. <span class=\"highlight-connector\">Moreover</span>, the renewable energy sector creates millions of jobs in manufacturing and installation, boosting the economy. <span class=\"highlight-connector\">Therefore</span>, this investment benefits both the climate and national economies.\n\n<span class=\"highlight-connector\">In conclusion</span>, investing in renewable energy is an essential step towards a clean, stable, and independent future. Governments should phase out fossil fuel subsidies and redirect those funds into green energy development.",
            "breakdown": "<strong>Introduction</strong>: Introduces fossil fuel concerns and states agreement with green energy funding.\n\n<strong>Body 1</strong>: Discusses how fossil fuels drive carbon shifts and how solar/wind provide clean alternatives.\n\n<strong>Body 2</strong>: Explains that initial costs are offset by long-term health and financial savings.\n\n<strong>Conclusion</strong>: Confirms that renewable energy funding is vital.",
            "vocab": [
                {
                    "word": "Fossil fuels",
                    "meaning": "জীবাশ্ম জ্বালানি",
                    "synonym": "Non-renewable energy",
                    "example": "Burning fossil fuels releases carbon dioxide."
                },
                {
                    "word": "Sustainable sources",
                    "meaning": "টেকসই উৎস",
                    "synonym": "Renewable energy",
                    "example": "Solar panels extract energy from sustainable sources."
                }
            ],
            "ideas": {
                "for": [
                    "Reduces toxic greenhouse gases.",
                    "Unlimited energy.",
                    "Creates jobs."
                ],
                "against": [
                    "High initial setup cost.",
                    "Weather dependency."
                ]
            }
        },
        {
            "text": "Is climate change the biggest challenge facing humanity?",
            "type": "Opinion Essay",
            "sampleAnswer": "The warming of the Earth's atmosphere is leading to unprecedented changes in global weather patterns. Global warming has caused severe climate shifts over the past few decades, affecting ecosystems worldwide. <span class=\"highlight-connector\">I believe that</span> climate change is <span class=\"highlight-vocab\">undoubtedly</span> the greatest <span class=\"highlight-vocab\">existential threat</span> facing humanity today, as it directly impacts our survival and the stability of future generations.\n\n<span class=\"highlight-connector\">On the one hand</span>, rising sea levels caused by melting glaciers threaten to submerge coastal cities, potentially displacing millions of people and creating a massive refugee crisis. Coastal erosion and extreme storms will destroy vital infrastructure, costing billions of dollars to repair. <span class=\"highlight-connector\">Moreover</span>, extreme weather events like prolonged droughts and severe floods are destroying agricultural lands, which directly threatens global <span class=\"highlight-vocab\">food security</span>. Without reliable food sources and habitable land, human civilization will face severe instability and mass migration.\n\n<span class=\"highlight-connector\">On the other hand</span>, some argue that poverty, disease, and war are more immediate challenges. <span class=\"highlight-connector\">However</span>, climate change actually intensifies these problems. For example, water shortages caused by warming temperatures can spark international conflicts, and poor health from extreme heat increases poverty. <span class=\"highlight-connector\">Therefore</span>, the environment is the foundation of all other human activities, and its destruction will worsen all other global issues. Therefore, protecting the environment is not a separate goal, but the foundation of all economic stability.\n\n<span class=\"highlight-connector\">In conclusion</span>, climate change is the most critical challenge of our era. It requires immediate, unified global action because failing to address it will make solving other human problems impossible. This global challenge requires an immediate transition to sustainable practices across all economic sectors.",
            "breakdown": "<strong>Introduction</strong>: Paraphrases weather shifts and states agreement that it is the top crisis.\n\n<strong>Body 1</strong>: Details rising sea levels, coastal destruction, and forced migration.\n\n<strong>Body 2</strong>: Explains threats to agriculture, droughts, and food insecurity.\n\n<strong>Conclusion</strong>: Re-states that global cooperation must prioritize environmental safety.",
            "vocab": [
                {
                    "word": "Existential threat",
                    "meaning": "অস্তিত্বের সংকট",
                    "synonym": "Survival threat",
                    "example": "Climate change is an existential threat to low islands."
                },
                {
                    "word": "Food security",
                    "meaning": "খাদ্য নিরাপত্তা",
                    "synonym": "Food supply safety",
                    "example": "Droughts harm global food security."
                }
            ],
            "ideas": {
                "for": [
                    "Causes rising sea levels.",
                    "Extreme weather.",
                    "Threats to food crops."
                ],
                "against": [
                    "Poverty and immediate wars need faster action."
                ]
            }
        },
        {
            "text": "Should plastic bags be banned?",
            "type": "Opinion Essay",
            "sampleAnswer": "The convenience of lightweight plastic bags has resulted in a massive global waste crisis. Single-use plastic bags have become a major source of environmental waste and ocean pollution worldwide. <span class=\"highlight-connector\">I completely believe</span> that governments must ban plastic bags entirely and actively promote the use of <span class=\"highlight-vocab\">biodegradable bags</span> to protect our precious ecosystems.\n\n<span class=\"highlight-connector\">On the one hand</span>, plastic bags are <span class=\"highlight-vocab\">non-biodegradable</span>, meaning they persist in landfills and oceans for hundreds of years. They clog drainage systems, causing severe urban flooding. These plastics break down into microplastics, which enter the food chain and threaten human health. <span class=\"highlight-connector\">In addition</span>, plastic waste is deadly to <span class=\"highlight-vocab\">marine life</span>, as sea creatures mistake it for food and choke. <span class=\"highlight-connector\">Indeed</span>, countries like Rwanda that banned plastic bags have seen dramatic improvements in city cleanliness and animal safety.\n\n<span class=\"highlight-connector\">On the other hand</span>, critics argue that a ban is inconvenient and hurts plastic manufacturers. <span class=\"highlight-connector\">However</span>, this transition creates new economic opportunities in the green sector. Investing in alternatives made of jute, paper, or cotton can generate new jobs and foster sustainable innovation. Furthermore, jute and cotton bags are durable and reusable, making them more economical in the long run. This simple shift in consumer habits can drastically reduce the volume of waste sent to landfills. <span class=\"highlight-connector\">Therefore</span>, the economic adjustment is a small price to pay for saving the environment.\n\n<span class=\"highlight-connector\">In conclusion</span>, plastic bags cause long-lasting, irreversible damage to nature and wildlife. Banning them is a highly effective step that governments must take to safeguard our planet's future.",
            "breakdown": "<strong>Introduction</strong>: Introduces plastic pollution and states agreement with a total ban.\n\n<strong>Body 1</strong>: Explains that plastics do not decay, leading to soil degradation and marine deaths.\n\n<strong>Body 2</strong>: Provides example of countries that successfully banned plastics.\n\n<strong>Conclusion</strong>: Restates that banning plastic bags protects international environment health.",
            "vocab": [
                {
                    "word": "Non-biodegradable",
                    "meaning": "অপচনশীল",
                    "synonym": "Indestructible",
                    "example": "Plastic is a non-biodegradable material."
                },
                {
                    "word": "Marine life",
                    "meaning": "সামুদ্রিক জীবন",
                    "synonym": "Sea creatures",
                    "example": "Plastic waste destroys marine life in oceans."
                },
                {
                    "word": "Biodegradable bags",
                    "meaning": "পচনশীল ব্যাগ",
                    "synonym": "Organic bags",
                    "example": "Supermarkets should provide biodegradable bags made of jute."
                }
            ],
            "ideas": {
                "for": [
                    "Clogs city drains.",
                    "Harms marine animals.",
                    "Takes 500 years to decay."
                ],
                "against": [
                    "Plastic is cheaper for small shops.",
                    "Creates factory layoffs."
                ]
            }
        }
    ]
},
    health: {
    "name": "Health",
    "icon": "bi-heart-pulse",
    "prompts": [
        {
            "text": "Should healthcare be free for everyone?",
            "type": "Opinion Essay",
            "sampleAnswer": "A nation's prosperity is deeply connected to the physical well-being of its citizens. Access to medical care is essential for all human beings. <span class=\"highlight-connector\">I strongly believe that</span> governments should provide free <span class=\"highlight-vocab\">universal healthcare</span> for all citizens, as health is a fundamental human right that should not depend on personal wealth.\n\n<span class=\"highlight-connector\">On the one hand</span>, free medical care prevents families from falling into financial ruin due to unexpected illnesses. It allows people of all income levels to seek early treatment, which focuses on <span class=\"highlight-vocab\">preventive medicine</span> and reduces overall disease rates. Early treatment prevents simple health issues from developing into chronic, life-threatening conditions. Providing equal medical access creates a stronger sense of social cohesion and security among citizens. <span class=\"highlight-connector\">For example</span>, regular checkups can detect conditions like diabetes and heart disease early, saving lives and reducing long-term hospital costs. <span class=\"highlight-connector\">Consequently</span>, a healthy population is a more productive workforce, which benefits the economy.\n\n<span class=\"highlight-connector\">On the other hand</span>, funding free healthcare requires high taxes. Critics argue that public systems lead to long <span class=\"highlight-vocab\">waiting lists</span> and a decline in medical service quality. This ensures that doctors are paid fairly and medical research continues to progress. <span class=\"highlight-connector\">Mechanisms</span> can be managed by dividing budgets efficiently and encouraging private clinics for those who wish to pay. The moral obligation to save lives and protect citizens from medical debt outweighs these administrative and financial difficulties.\n\n<span class=\"highlight-connector\">In conclusion</span>, free healthcare is not a luxury but a necessity for a stable and fair society. Governments must prioritize funding healthcare systems to ensure equal access for everyone.",
            "breakdown": "<strong>Introduction</strong>: Defines healthcare access and states agreement that it should be free.\n\n<strong>Body 1</strong>: Discusses how free care prevents poverty and highlights the value of early detection.\n\n<strong>Body 2</strong>: Discusses the counterarguments (higher taxes, hospital waiting times) but explains why saving lives is more vital.\n\n<strong>Conclusion</strong>: Restates that free healthcare is a necessary moral duty of any government.",
            "vocab": [
                {
                    "word": "Universal healthcare",
                    "meaning": "সবার জন্য স্বাস্থ্যসেবা",
                    "synonym": "Public healthcare",
                    "example": "Developed nations offer universal healthcare to citizens."
                },
                {
                    "word": "Preventive medicine",
                    "meaning": "রোগ প্রতিরোধক চিকিৎসা",
                    "synonym": "Proactive care",
                    "example": "Vaccination is a form of preventive medicine."
                },
                {
                    "word": "Waiting list",
                    "meaning": "অপেক্ষমাণ তালিকা",
                    "synonym": "Queue",
                    "example": "Free public clinics often have a long waiting list."
                }
            ],
            "ideas": {
                "for": [
                    "Right to life.",
                    "Reduces poverty from medical bills.",
                    "Prevents epidemics."
                ],
                "against": [
                    "Budget strain.",
                    "Long waiting times.",
                    "Lower doctor pay."
                ]
            }
        },
        {
            "text": "Is it the government's responsibility to encourage healthy lifestyles?",
            "type": "Opinion Essay",
            "sampleAnswer": "In modern society, sedentary desk jobs and processed foods have led to a rise in chronic health conditions. Modern lifestyles have led to a significant increase in lifestyle-related illnesses, such as diabetes, obesity, and heart disease. <span class=\"highlight-connector\">Personally, I believe</span> that governments have a primary responsibility to encourage healthy living through public education, health drives, and taxation.\n\n<span class=\"highlight-connector\">On the one hand</span>, poor dietary choices and lack of exercise create a huge financial strain on public healthcare systems. When citizens fall ill due to preventable conditions, tax money is spent on treatment. To prevent this, governments should launch extensive <span class=\"highlight-vocab\">public health campaigns</span> in schools and media to teach nutrition and fitness. Providing free outdoor gyms and cycling paths encourages citizens to stay active without financial barriers. This proactive approach is far more cost-effective than treating advanced illnesses in public hospitals. <span class=\"highlight-connector\">Additionally</span>, imposing a <span class=\"highlight-vocab\">sugar tax</span> on sugary drinks and fast food is a highly effective way to discourage unhealthy consumption. This tax encourages food manufacturers to reduce sugar content.\n\n<span class=\"highlight-connector\">On the other hand</span>, some argue that lifestyle choices are a matter of personal freedom. <span class=\"highlight-connector\">However</span>, individual choices are heavily influenced by corporate advertisements. Without government regulations, fast food companies would target children and vulnerable populations freely. <span class=\"highlight-connector\">Therefore</span>, state intervention is necessary to balance these commercial forces, protect public health, and reduce healthcare costs.\n\n<span class=\"highlight-connector\">In conclusion</span>, promoting healthy habits is a crucial duty of the government. By educating citizens, providing fitness spaces, and taxing harmful products, the state can improve public health and reduce the national medical budget.",
            "breakdown": "<strong>Introduction</strong>: Agrees that the government has a responsibility to guide public health habits.\n\n<strong>Body 1</strong>: Explains how government taxes on sugar/junk food directly reduce obesity.\n\n<strong>Body 2</strong>: Outlines the benefits of fitness programs and health awareness in schools.\n\n<strong>Conclusion</strong>: Confirms that promoting fitness keeps the national hospital system stable.",
            "vocab": [
                {
                    "word": "Public health campaigns",
                    "meaning": "জনস্বাস্থ্য প্রচার",
                    "synonym": "Health drives",
                    "example": "Anti-smoking public health campaigns save lives."
                },
                {
                    "word": "Sugar tax",
                    "meaning": "চিনির ওপর কর",
                    "synonym": "Sweet tax",
                    "example": "Imposing a sugar tax reduced soda consumption."
                }
            ],
            "ideas": {
                "for": [
                    "Reduces hospital costs.",
                    "Taxing sugar reduces obesity."
                ],
                "against": [
                    "Restricts personal choice.",
                    "Campaigns cost taxpayers."
                ]
            }
        },
        {
            "text": "Do the benefits of fast food outweigh its disadvantages?",
            "type": "Advantages & Disadvantages Essay",
            "sampleAnswer": "The modern lifestyle has made processed, convenient meals a staple for many families worldwide. In recent decades, fast food chains have expanded rapidly due to their affordability, convenience, and quick service. <span class=\"highlight-connector\">While</span> fast food offers convenience for busy individuals in modern cities, <span class=\"highlight-connector\">I believe</span> that its negative impact on health far outweighs these minor benefits.\n\n<span class=\"highlight-connector\">On the one hand</span>, fast food provides high <span class=\"highlight-vocab\">affordability</span> and convenience. For people working long hours, a quick, hot meal saves valuable time and energy. The low cost of ingredients allows chains to sell these meals at prices lower than fresh produce. <span class=\"highlight-connector\">Additionally</span>, fast food companies create millions of jobs globally, contributing to the economy. <span class=\"highlight-connector\">Therefore</span>, it is a highly practical choice for busy consumers.\n\n<span class=\"highlight-connector\">On the other hand</span>, these convenience meals lack essential <span class=\"highlight-vocab\">nutritional value</span>. They are loaded with unhealthy trans-fats, sodium, and refined sugars. Regular consumption of fast food leads to obesity, high blood pressure, and chronic <span class=\"highlight-vocab\">lifestyle diseases</span> like diabetes. In addition, the high calorie density of these meals causes rapid weight gain and metabolic complications. Consequently, the temporary convenience leads to long-term health crises. Over time, high blood pressure and obesity lead to heart attacks and strokes, reducing the productive lifespan. <span class=\"highlight-connector\">Consequently</span>, this places a massive burden on healthcare systems.\n\n<span class=\"highlight-connector\">In conclusion</span>, although fast food is a convenient and cheap option for busy people, its health consequences are severe, as it undermines the physical well-being of the nation. The long-term physical damage to the population far outweighs any short-term ease or financial savings.",
            "breakdown": "<strong>Introduction</strong>: Introduces fast food and states that disadvantages outweigh advantages.\n\n<strong>Body 1</strong>: Discusses the convenience and low-cost nature of fast food.\n\n<strong>Body 2</strong>: Details the lack of nutrients and the resulting lifestyle diseases like diabetes.\n\n<strong>Conclusion</strong>: Asserts that public health concerns outweigh cheap food benefits.",
            "vocab": [
                {
                    "word": "Affordability",
                    "meaning": "ক্রয়ক্ষমতা",
                    "synonym": "Low cost",
                    "example": "The affordability of processed food attracts students."
                },
                {
                    "word": "Nutritional value",
                    "meaning": "পুষ্টিগুণ",
                    "synonym": "Nutrients",
                    "example": "Organic vegetables have high nutritional value."
                },
                {
                    "word": "Lifestyle diseases",
                    "meaning": "জীবনযাত্রাজনিত রোগ",
                    "synonym": "Chronic illnesses",
                    "example": "Heart attacks are often lifestyle diseases."
                }
            ],
            "ideas": {
                "for": [
                    "Cheap and fast.",
                    "Consistent taste.",
                    "Creates jobs."
                ],
                "against": [
                    "Obesity risk.",
                    "Lacks vitamins.",
                    "Unhealthy fats."
                ]
            }
        },
        {
            "text": "Should smoking be completely banned in public places?",
            "type": "Opinion Essay",
            "sampleAnswer": "Smoking has long been recognized as a primary threat to respiratory health and longevity. Smoking is a major cause of preventable diseases, lung cancer, and premature death worldwide. <span class=\"highlight-connector\">I completely agree that</span> smoking should be banned in all public spaces to protect non-smokers from the dangers of <span class=\"highlight-vocab\">second-hand smoke</span>.\n\n<span class=\"highlight-connector\">On the one hand</span>, public smoking forces non-smokers, including children and pregnant women, to inhale toxic chemicals. Passive smoking can cause lung cancer and respiratory diseases in healthy individuals. A public ban ensures that parks, restaurants, and bus stations remain safe and clean. A clean environment in public places attracts more families and customers, helping local businesses. Furthermore, clean public air allows children to play safely without inhaling carcinogens. Therefore, public health must take precedence over individual smoking preferences. <span class=\"highlight-connector\">Indeed</span>, cities that implemented these bans have reported a significant drop in lung issues.\n\n<span class=\"highlight-connector\">On the other hand</span>, smokers argue that a complete ban violates their personal freedom. <span class=\"highlight-connector\">However</span>, individual rights should not come at the expense of others' safety. Smokers can still smoke in their private homes or designated zones. This restriction makes smoking socially unacceptable, helping people stay smoke-free. <span class=\"highlight-connector\">Moreover</span>, a public ban encourages many smokers to quit, as it makes smoking less convenient. <span class=\"highlight-connector\">Therefore</span>, the ban acts as a double benefit.\n\n<span class=\"highlight-connector\">In conclusion</span>, the right to breathe clean, toxin-free air is a fundamental human right. Protecting the community from passive smoking is far more important than the convenience of individual smokers.",
            "breakdown": "<strong>Introduction</strong>: Paraphrases smoking risks and agrees with a public ban.\n\n<strong>Body 1</strong>: Discusses how second-hand smoke harms children and non-smokers.\n\n<strong>Body 2</strong>: Highlights sanitation (cigarette butts) and benefits to public hospital systems.\n\n<strong>Conclusion</strong>: Concludes that the safety of the public is more important than smoker liberty.",
            "vocab": [
                {
                    "word": "Second-hand smoke",
                    "meaning": "পরোক্ষ ধূমপান",
                    "synonym": "Passive smoking",
                    "example": "Second-hand smoke is highly dangerous for babies."
                },
                {
                    "word": "Public health",
                    "meaning": "জনস্বাস্থ্য",
                    "synonym": "Community health",
                    "example": "Clean air is essential for public health."
                }
            ],
            "ideas": {
                "for": [
                    "Protects non-smokers.",
                    "Reduces litter.",
                    "Encourages quitting."
                ],
                "against": [
                    "Limits smoker freedom.",
                    "Reduces bar revenues."
                ]
            }
        },
        {
            "text": "Is mental health as important as physical health?",
            "type": "Opinion Essay",
            "sampleAnswer": "For generations, physical illness was the main focus of medical science, while mental suffering was ignored. Historically, public healthcare systems have focused almost entirely on physical illnesses. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> mental well-being is equally important for a state of <span class=\"highlight-vocab\">holistic health</span>, as the mind and body are deeply interconnected and depend on each other.\n\n<span class=\"highlight-connector\">On the one hand</span>, mental health issues like <span class=\"highlight-vocab\">depression</span> and anxiety can cause severe physical symptoms, including chronic fatigue, high blood pressure, and weakened immunity. Continuous stress damages the heart and increases the risk of chronic physical illnesses. A person suffering from mental distress cannot work productively, which harms the wider economy. <span class=\"highlight-connector\">Furthermore</span>, untreated mental illness can lead to substance abuse or suicide. <span class=\"highlight-connector\">Thus</span>, neglecting the mind leads to severe physical and social consequences.\n\n<span class=\"highlight-connector\">On the other hand</span>, social <span class=\"highlight-vocab\">stigma</span> often prevents people from talking about mental health or seeking medical help. Many think it is a sign of weakness. To solve this, governments must run campaigns to raise awareness and provide affordable counseling in schools and hospitals. Schools should teach emotional resilience and stress management to help students. Providing mental health counseling in workplaces also reduces absenteeism and increases overall productivity, which significantly benefits the national economy. Physical fitness is useless if a person is suffering internally.\n\n<span class=\"highlight-connector\">In conclusion</span>, true health is holistic, requiring both a fit body and a peaceful mind. Mental health care must be treated with the same urgency and funding as physical medical treatments.",
            "breakdown": "<strong>Introduction</strong>: States that mental health has been ignored and argues that it is as vital as physical wellness.\n\n<strong>Body 1</strong>: Explains how depression impacts physical immunity and work productivity.\n\n<strong>Body 2</strong>: Examines the social stigma and why public funds are needed for counseling.\n\n<strong>Conclusion</strong>: Confirms that holistic health requires funding both physical and mental programs.",
            "vocab": [
                {
                    "word": "Holistic health",
                    "meaning": "সার্বিক স্বাস্থ্য",
                    "synonym": "Overall wellness",
                    "example": "Yoga promotes holistic health."
                },
                {
                    "word": "Depression",
                    "meaning": "অবসাদ",
                    "synonym": "Melancholy",
                    "example": "Depression requires professional counseling."
                },
                {
                    "word": "Stigma",
                    "meaning": "সামাজিক কলঙ্ক",
                    "synonym": "Shame",
                    "example": "There is a stigma around seeking mental health therapy."
                }
            ],
            "ideas": {
                "for": [
                    "Depression degrades productivity.",
                    "Mind controls the body.",
                    "Prevents suicides."
                ],
                "against": [
                    "Mental symptoms are harder to track.",
                    "Complex treatment."
                ]
            }
        }
    ]
}
};
