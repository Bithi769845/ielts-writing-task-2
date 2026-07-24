// essays_part3.js
// Topics 8-10: Culture and Media, Family and Children, Transportation (15 prompts)

const essaysPart3 = {
    culture: {
        name: "Culture and Media",
        icon: "bi-globe",
        prompts: [
            {
                text: "Has globalization led to the loss of traditional culture?",
                type: "Opinion Essay",
                sampleAnswer: "International trade has connected global markets. <span class=\"highlight-connector\">I believe that</span> globalization has caused a major loss of <span class=\"highlight-vocab\">cultural heritage</span> due to heavy <span class=\"highlight-vocab\">Westernization</span>.\n\nFast food chains like McDonald's replace traditional food habits. <span class=\"highlight-connector\">Furthermore</span>, English dominates local languages, leading to their extinction. <span class=\"highlight-connector\">Although</span> globalization builds cultural exchange, it mostly promotes western lifestyles.\n\n<span class=\"highlight-connector\">In conclusion</span>, traditional dress and languages are dying. Local communities must actively protect their unique culture.",
                breakdown: "<strong>Introduction</strong>: Introduces global trade and agrees that it leads to the decline of traditional cultures.\n\n<strong>Body 1</strong>: Explains how Western food chains and fashion replace local traditions.\n\n<strong>Body 2</strong>: Details how English dominance pushes minority languages to extinction.\n\n<strong>Conclusion</strong>: Re-states that local communities must consciously preserve their cultural heritage.",
                vocab: [
                    { word: "Cultural heritage", meaning: "সাংস্কৃতিক ঐতিহ্য", synonym: "Tradition legacy", example: "Folk music is part of our cultural heritage." },
                    { word: "Westernization", meaning: "পাশ্চ্যায়ন", synonym: "Western influence", example: "Young youths are adopting Westernization." }
                ],
                ideas: {
                    for: ["Western fashion replaces native dress.", "Local languages are forgotten.", "American fast food dominates."],
                    against: ["Fosters exchange and respect.", "Preserved digitally."]
                }
            },
            {
                text: "Should museums be free to enter?",
                type: "Discussion Essay",
                sampleAnswer: "Museums store vital historic artifacts. <span class=\"highlight-connector\">While</span> ticket fees cover <span class=\"highlight-vocab\">maintenance costs</span>, <span class=\"highlight-connector\">I believe</span> museums should be free to ensure educational <span class=\"highlight-vocab\">accessibility</span> for all.\n\nFree admission allows poor students to learn history. It increases tourism. <span class=\"highlight-connector\">Nonetheless</span>, without tickets, museums depend entirely on governments, which can reduce gallery upgrades.\n\n<span class=\"highlight-connector\">In conclusion</span>, government subsidies should cover fees to allow free entry, promoting education for everyone.",
                breakdown: "<strong>Introduction</strong>: Introduces the museum fee debate and agrees with free entry funded by governments.\n\n<strong>Body 1</strong>: Explains that free entry builds historical awareness and aids poor students.\n\n<strong>Body 2</strong>: Discusses the counter-point (maintenance costs) but suggests government funding as the fix.\n\n<strong>Conclusion</strong>: Asserts that knowledge must be accessible, hence free entry is best.",
                vocab: [
                    { word: "Accessibility", meaning: "সহজে প্রবেশযোগ্যতা", synonym: "Availability", example: "Public ramps improve wheelchair accessibility." },
                    { word: "Maintenance costs", meaning: "রক্ষণাবেক্ষণ খরচ", synonym: "Upkeep expense", example: "Old galleries require high maintenance costs." }
                ],
                ideas: {
                    for: ["Educates everyone equally.", "Attracts more tourists."],
                    against: ["Ticket sales pay for conservation.", "Avoids crowded halls."]
                }
            },
            {
                text: "Is television still an effective source of information?",
                type: "Discussion Essay",
                sampleAnswer: "Many people get news via smartphones today. <span class=\"highlight-connector\">While</span> online platforms are slower, <span class=\"highlight-connector\">I believe</span> television is still a highly reliable <span class=\"highlight-vocab\">information source</span>.\n\nTV news channels employ professional editors, reducing fake news. <span class=\"highlight-connector\">In contrast</span>, internet news lacks verification. <span class=\"highlight-connector\">Therefore</span>, TV journalism remains a safer option for older generations.\n\n<span class=\"highlight-connector\">In conclusion</span>, TV remains a solid, verified news source in a digital world.",
                breakdown: "<strong>Introduction</strong>: Acknowledges the rise of smartphones but asserts that television news is still reliable.\n\n<strong>Body 1</strong>: Highlights the fact that TV news has professional editors, avoiding online fake news.\n\n<strong>Body 2</strong>: Explains that older generations depend on television for verified local updates.\n\n<strong>Conclusion</strong>: Concludes that television remains a critical pillar of credible journalism.",
                vocab: [
                    { word: "Information source", meaning: "তথ্যের উৎস", synonym: "News source", example: "Reuters is a credible information source." }
                ],
                ideas: {
                    for: ["Verified journalism.", "Easy for old people."],
                    against: ["Internet is faster.", "Full of ads."]
                }
            },
            {
                text: "Do celebrities have a responsibility to set a good example?",
                type: "Discussion Essay",
                sampleAnswer: "Famous actors and athletes have millions of followers. <span class=\"highlight-connector\">I believe that</span> celebrities have a clear <span class=\"highlight-vocab\">social responsibility</span> to act as positive <span class=\"highlight-vocab\">role models</span>.\n\nChildren copy celebrity dress and habits. <span class=\"highlight-connector\">Consequently</span>, bad habits like drug use can misguide fans. <span class=\"highlight-connector\">However</span>, stars deserve privacy. <span class=\"highlight-connector\">Nevertheless</span>, their massive public reach requires decent conduct.\n\n<span class=\"highlight-connector\">In conclusion</span>, influence requires responsibility. Celebrities must guide their fans positively.",
                breakdown: "<strong>Introduction</strong>: Agrees that famous figures should act as positive role models due to their huge influence.\n\n<strong>Body 1</strong>: Explains that young kids mimic celebrities' clothing, speech, and habits.\n\n<strong>Body 2</strong>: Discusses the privacy rights of stars but asserts that public reach demands ethical behavior.\n\n<strong>Conclusion</strong>: Confirms that influence and social responsibility are closely linked.",
                vocab: [
                    { word: "Role model", meaning: "আদর্শ ব্যক্তিত্ব", synonym: "Inspiration figure", example: "Athletes should be a good role model for teens." },
                    { word: "Social responsibility", meaning: "সামাজিক দায়িত্ব", synonym: "Public duty", example: "Firms have a social responsibility to protect nature." }
                ],
                ideas: {
                    for: ["Children copy them.", "Huge platform to spread message."],
                    against: ["They are entertainers, not moral teachers.", "Limits privacy."]
                }
            },
            {
                text: "Has the internet replaced newspapers?",
                type: "Opinion Essay",
                sampleAnswer: "Print newspaper circulation has declined globally. <span class=\"highlight-connector\">I completely agree that</span> online portals have replaced print media because the <span class=\"highlight-vocab\">digital era</span> offers instant news.\n\nInternet news updates in real-time and is free. <span class=\"highlight-connector\">Moreover</span>, online reading saves forests, offering an <span class=\"highlight-vocab\">environmental benefit</span>. Physical papers are slow and outdated.\n\n<span class=\"highlight-connector\">In conclusion</span>, print newspapers are obsolete. The internet has officially taken over news delivery.",
                breakdown: "<strong>Introduction</strong>: Paraphrases print declines and agrees that online news has replaced physical papers.\n\n<strong>Body 1</strong>: Mentions instant updates, search features, and interactive maps online.\n\n<strong>Body 2</strong>: Focuses on the environmental benefits of saving paper and printing inks.\n\n<strong>Conclusion</strong>: Restates that the internet is the official medium of modern journalism.",
                vocab: [
                    { word: "Digital era", meaning: "ডিজিটাল যুগ", synonym: "Internet age", example: "Communication is instant in the digital era." },
                    { word: "Environmental benefit", meaning: "পরিবেশগত সুবিধা", synonym: "Eco advantage", example: "Banning coal has massive environmental benefits." }
                ],
                ideas: {
                    for: ["Instant updates.", "Saves printing costs.", "Saves forests."],
                    against: ["Old people prefer paper pages.", "Internet fake news."]
                }
            }
        ]
    },
    family: {
        name: "Family and Children",
        icon: "bi-people",
        prompts: [
            {
                text: "Should both parents share childcare equally?",
                type: "Opinion Essay",
                sampleAnswer: "Traditional systems expected mothers to handle all home chores. <span class=\"highlight-connector\">I believe that</span> both parents must share childcare equally because it benefits <span class=\"highlight-vocab\">parental bonding</span>.\n\nWhen fathers help, children build secure relationships with both parents. <span class=\"highlight-connector\">Additionally</span>, this allows mothers to pursue their careers, creating a stable <span class=\"highlight-vocab\">dual-income family</span>. Shared duty reduces home stress.\n\n<span class=\"highlight-connector\">In conclusion</span>, equal parenting supports child happiness and parents' career equality.",
                breakdown: "<strong>Introduction</strong>: Outlines parent responsibilities and agrees that childcare must be shared equally.\n\n<strong>Body 1</strong>: Explains that active fathers improve children's psychological security.\n\n<strong>Body 2</strong>: Details how shared chores allow mothers to work, boosting family finances.\n\n<strong>Conclusion</strong>: Concludes that equal parenting is the best setup for modern homes.",
                vocab: [
                    { word: "Parental bonding", meaning: "পিতামাতার সাথে সুসম্পর্ক", synonym: "Family connection", example: "Shared play times enhance parental bonding." },
                    { word: "Dual-income family", meaning: "উভয় উপার্জনকারী পরিবার", synonym: "Working parents home", example: "Dual-income families can afford better schooling." }
                ],
                ideas: {
                    for: ["Stronger child bond.", "Allows mothers to work.", "Reduces stress."],
                    against: ["Mothers have biological roles early.", "One parent earns more."]
                }
            },
            {
                text: "Is it better for children to grow up in small or large families?",
                type: "Discussion Essay",
                sampleAnswer: "Family size impacts a child's childhood experience. <span class=\"highlight-connector\">While</span> large families offer support, <span class=\"highlight-connector\">I believe</span> growing up in a <span class=\"highlight-vocab\">nuclear family</span> is better because parents can offer focused attention.\n\nSmall families have lower living budgets, allowing parents to fund premium schooling. <span class=\"highlight-connector\">However</span>, only children can feel lonely. <span class=\"highlight-connector\">In contrast</span>, siblings teach sharing skills early.\n\n<span class=\"highlight-connector\">In conclusion</span>, while big families are fun, small families allow better financial and education support.",
                breakdown: "<strong>Introduction</strong>: Introduces family size and states a preference for small nuclear families.\n\n<strong>Body 1</strong>: Focuses on the benefits of small families: focused budget, premium education, less noise.\n\n<strong>Body 2</strong>: Focuses on the benefits of big families: siblings learn sharing, mutual help.\n\n<strong>Conclusion</strong>: Concludes that small families allow parents to invest more in their children's success.",
                vocab: [
                    { word: "Nuclear family", meaning: "একক পরিবার", synonym: "Small family", example: "Nuclear families are common in modern urban cities." }
                ],
                ideas: {
                    for: ["More parental focus.", "Higher schooling budget."],
                    against: ["Loneliness risk.", "Sibs teach sharing."]
                }
            },
            {
                text: "Should parents limit children's use of electronic devices?",
                type: "Opinion Essay",
                sampleAnswer: "Children spend excessive hours playing tablet games. <span class=\"highlight-connector\">I strongly believe that</span> parents must apply <span class=\"highlight-vocab\">parental control</span> limits to prevent <span class=\"highlight-vocab\">screen addiction</span>.\n\nHeavy device use causes eye strain and halts outdoor play. It leads to a <span class=\"highlight-vocab\">sedentary lifestyle</span>. <span class=\"highlight-connector\">Moreover</span>, online spaces expose kids to violent media.\n\n<span class=\"highlight-connector\">In conclusion</span>, limiting screen hours protects children's health and ensures they stay active.",
                breakdown: "<strong>Introduction</strong>: Paraphrases screen usage and agrees that parents must limit device time.\n\n<strong>Body 1</strong>: Focuses on health risks: sight damage, lack of exercise, obesity.\n\n<strong>Body 2</strong>: Focuses on behavioral issues and online safety.\n\n<strong>Conclusion</strong>: Re-states that limiting screens is a critical duty for modern parents.",
                vocab: [
                    { word: "Parental control", meaning: "অভিভাবকীয় নিয়ন্ত্রণ", synonym: "Adult limits", example: "Net routers have parental control features." },
                    { word: "Screen addiction", meaning: "পর্দা আসক্তি", synonym: "Device dependency", example: "Screen addiction causes poor school concentration." },
                    { word: "Sedentary lifestyle", meaning: "নিষ্ক্রিয় জীবনধারা", synonym: "Inactive life", example: "Sedentary lifestyles cause health issues in kids." }
                ],
                ideas: {
                    for: ["Protects eyes.", "Forces outdoor sports.", "Better sleep."],
                    against: ["Devices are needed for homework.", "Makes them tech-savvy."]
                }
            },
            {
                text: "Are children today happier than previous generations?",
                type: "Discussion Essay",
                sampleAnswer: "Modern children have access to advanced toys and medical care. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe</span> kids today are less happy due to immense <span class=\"highlight-vocab\">academic pressure</span>.\n\nSchools demand high grades, leading to stress. <span class=\"highlight-connector\">Furthermore</span>, screen obsession reduces real friendships. <span class=\"highlight-connector\">Although</span> medical health has improved, mental stress is higher.\n\n<span class=\"highlight-connector\">In conclusion</span>, material comfort does not equal happiness. Modern kids face higher anxiety.",
                breakdown: "<strong>Introduction</strong>: Introduces the happiness comparison and states that modern kids are more stressed.\n\n<strong>Body 1</strong>: Explains that high grades competition creates academic pressure.\n\n<strong>Body 2</strong>: Details how online virtual life increases loneliness.\n\n<strong>Conclusion</strong>: Summarizes that mental anxiety outweighs material comfort.",
                vocab: [
                    { word: "Academic pressure", meaning: "পড়াশোনার চাপ", synonym: "Study stress", example: "Class ranks create severe academic pressure." }
                ],
                ideas: {
                    for: ["Better medical survival.", "Access to information."],
                    against: ["High school stress.", "Cyber bullying.", "Less open space."]
                }
            },
            {
                text: "Should parents be punished for their children's bad behavior?",
                type: "Opinion Essay",
                sampleAnswer: "Youth vandalism is rising in major cities. <span class=\"highlight-connector\">While</span> some demand parent fines, <span class=\"highlight-connector\">I believe</span> punishing parents is unfair because <span class=\"highlight-vocab\">peer pressure</span> holds a stronger influence.\n\nParents cannot control teenagers outside the home. <span class=\"highlight-connector\">Instead</span> of fines, communities should focus on youth counseling and school discipline.\n\n<span class=\"highlight-connector\">In conclusion</span>, punishing parents is ineffective. Mentorship programs work much better.",
                breakdown: "<strong>Introduction</strong>: Paraphrases youth vandalism and argues against punishing parents for it.\n\n<strong>Body 1</strong>: Explains that peer pressure and media influence teenagers more than parents can control.\n\n<strong>Body 2</strong>: Suggests positive solutions like youth clubs and counseling instead of fines.\n\n<strong>Conclusion</strong>: Re-states that punishing parents does not resolve juvenile misbehavior.",
                vocab: [
                    { word: "Peer pressure", meaning: "সহপাঠীদের চাপ", synonym: "Social circle influence", example: "Peer pressure forces teenagers to try smoking." }
                ],
                ideas: {
                    for: ["Forces parents to teach discipline.", "Reduces street gangs."],
                    against: ["Parents cannot control kids 24/7.", "Fines harm poor family budgets."]
                }
            }
        ]
    },
    transportation: {
        name: "Transportation",
        icon: "bi-bus-front",
        prompts: [
            {
                text: "Should cities ban private cars from city centers?",
                type: "Opinion Essay",
                sampleAnswer: "Metropolitan centers suffer from constant gridlocks. <span class=\"highlight-connector\">I strongly agree that</span> banning private cars in downtown areas cuts <span class=\"highlight-vocab\">carbon emissions</span> and makes roads safer.\n\nBanning cars creates a peaceful <span class=\"highlight-vocab\">pedestrian zone</span>. <span class=\"highlight-connector\">As a result</span>, air pollution falls, and local shops get more foot traffic. <span class=\"highlight-connector\">Moreover</span>, it encourages cycling.\n\n<span class=\"highlight-connector\">In conclusion</span>, car-free city centers raise the quality of life. Cities should adopt this ban.",
                breakdown: "<strong>Introduction</strong>: Introduces urban congestion and agrees with a ban on private cars in city centers.\n\n<strong>Body 1</strong>: Explains that banning cars creates clean pedestrian zones, lowering smog.\n\n<strong>Body 2</strong>: Explains that it encourages walking and cycling, boosting citizen health.\n\n<strong>Conclusion</strong>: Restates that car bans improve urban life quality.",
                vocab: [
                    { word: "Carbon emissions", meaning: "কার্বন নির্গমন", synonym: "CO2 smoke", example: "Vehicles emit toxic carbon emissions." },
                    { word: "Pedestrian zone", meaning: "পথচারী এলাকা", synonym: "Car-free zone", example: "The city center was converted into a pedestrian zone." }
                ],
                ideas: {
                    for: ["Cuts air pollution.", "Safe walk spaces.", "Encourages cycling."],
                    against: ["Inconvenient for elderly.", "Requires massive bus networks."]
                }
            },
            {
                text: "Is public transport the best solution to traffic congestion?",
                type: "Discussion Essay",
                sampleAnswer: "Urban populations are growing fast. <span class=\"highlight-connector\">While</span> road widening helps, <span class=\"highlight-connector\">I believe that</span> investing in a <span class=\"highlight-vocab\">mass transit system</span> is the finest way to clear roads.\n\nA single subway train carries hundreds of commuters, clearing lanes. <span class=\"highlight-connector\">Additionally</span>, it reduces total travel times. <span class=\"highlight-connector\">Therefore</span>, transit funding is key.\n\n<span class=\"highlight-connector\">In conclusion</span>, public transit is the most efficient, green cure for city gridlocks.",
                breakdown: "<strong>Introduction</strong>: Paraphrases traffic growth and agrees that mass transit is the best solution.\n\n<strong>Body 1</strong>: Details how subways move thousands of people, bypassing road traffic.\n\n<strong>Body 2</strong>: Details how it cuts commute times and reduces air pollution.\n\n<strong>Conclusion</strong>: Re-states that high-quality transit is the primary cure for city gridlocks.",
                vocab: [
                    { word: "Mass transit system", meaning: "গণপরিবহন ব্যবস্থা", synonym: "Public transport network", example: "A reliable mass transit system reduces private car reliance." }
                ],
                ideas: {
                    for: ["Carries hundreds of citizens.", "Fewer cars on road.", "Subways avoid street jams."],
                    against: ["People prefer private luxury cars.", "Expensive initial setup."]
                }
            },
            {
                text: "Should governments encourage cycling?",
                type: "Opinion Essay",
                sampleAnswer: "Daily car commutes cause severe air smog. <span class=\"highlight-connector\">I believe that</span> governments should construct <span class=\"highlight-vocab\">dedicated bike lanes</span> to promote cycling.\n\nCycling emits no greenhouse gases and keeps commuters active. <span class=\"highlight-connector\">Furthermore</span>, bikes occupy minimal parking space, clearing lanes. <span class=\"highlight-connector\">Indeed</span>, cities like Amsterdam show how bikes clean streets.\n\n<span class=\"highlight-connector\">In conclusion</span>, cycling is a healthy, green travel option. Governments must build proper bike lanes.",
                breakdown: "<strong>Introduction</strong>: Introduces car smog and agrees that governments must build bike infrastructure.\n\n<strong>Body 1</strong>: Focuses on environmental health: zero emissions and cardiovascular fitness for riders.\n\n<strong>Body 2</strong>: Focuses on physical space: bikes reduce parking jams and road congestion.\n\n<strong>Conclusion</strong>: Confirms that bike lanes are a key green city investment.",
                vocab: [
                    { word: "Dedicated bike lanes", meaning: "সাইকেলের নির্ধারিত লেন", synonym: "Cycle paths", example: "Dedicated bike lanes keep cyclists safe from trucks." }
                ],
                ideas: {
                    for: ["Cardio exercise.", "Zero air pollution.", "Needs little space."],
                    against: ["Dangerous next to heavy trucks.", "Hard in rain or snow."]
                }
            },
            {
                text: "Do the advantages of electric vehicles outweigh the disadvantages?",
                type: "Advantages & Disadvantages Essay",
                sampleAnswer: "Traditional cars burn petrol, causing climate damage. <span class=\"highlight-connector\">I believe that</span> the carbon-saving benefits of <span class=\"highlight-vocab\">electric vehicles</span> far outweigh their manufacturing drawbacks.\n\nEVs emit zero exhaust gases, cleaning city air. <span class=\"highlight-connector\">However</span>, mining battery minerals can harm ecosystems, and building a <span class=\"highlight-vocab\">charging grid</span> is costly. <span class=\"highlight-connector\">Nonetheless</span>, clean operational running makes them superior.\n\n<span class=\"highlight-connector\">In conclusion</span>, despite minor setup issues, electric vehicles represent the future of clean travel.",
                breakdown: "<strong>Introduction</strong>: States that EV advantages outweigh disadvantages.\n\n<strong>Body 1</strong>: Details advantages: zero tailpipe gas, lower running costs.\n\n<strong>Body 2</strong>: Details disadvantages: battery mining pollution, slow charging times.\n\n<strong>Conclusion</strong>: Concludes that operational emission savings justify the initial setup costs.",
                vocab: [
                    { word: "Electric vehicles", meaning: "বৈদ্যুতিক যানবাহন", synonym: "EVs", example: "Electric vehicles reduce city smoke." },
                    { word: "Charging grid", meaning: "charging স্টেশন নেটওয়ার্ক", synonym: "Charging stations", example: "Governments must expand the public charging grid." }
                ],
                ideas: {
                    for: ["Zero exhaust gas.", "Quiet engines.", "Lower running costs."],
                    against: ["Mining lithium harms nature.", "Slow charging speeds."]
                }
            },
            {
                text: "Is air travel becoming too cheap?",
                type: "Opinion Essay",
                sampleAnswer: "Low-cost flights have enabled millions to travel globally. <span class=\"highlight-connector\">Personally, I believe that</span> cheap flights are harmful because they drastically increase <span class=\"highlight-vocab\">aviation emissions</span>.\n\nAirplanes release massive carbon, accelerating global warming. <span class=\"highlight-connector\">Therefore</span>, governments should levy environmental taxes on fuel. <span class=\"highlight-connector\">Although</span> this raises travel costs, it protects our environment.\n\n<span class=\"highlight-connector\">In conclusion</span>, cheap flights harm the climate. Flight tickets must reflect their true ecological cost.",
                breakdown: "<strong>Introduction</strong>: Introduces budget flights and agrees that they have become too cheap due to environmental damage.\n\n<strong>Body 1</strong>: Details how flights release carbon high in the atmosphere, driving global warming.\n\n<strong>Body 2</strong>: Proposes environmental fuel taxes to raise prices and fund green research.\n\n<strong>Conclusion</strong>: Confirms that tickets should be taxed to protect the global atmosphere.",
                vocab: [
                    { word: "Aviation emissions", meaning: "বিমান চলাচল নির্গমন", synonym: "Flight smoke", example: "Aviation emissions are a major driver of global warming." }
                ],
                ideas: {
                    for: ["Causes excess flights.", "High aviation gas pollution."],
                    against: ["Allows poor to visit families.", "Boosts tourism."]
                }
            }
        ]
    }
};
