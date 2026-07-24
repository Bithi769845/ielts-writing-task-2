// essays_part2.js
// Topics 5-7: Work & Career, Crime and Law, Government & Society (15 prompts)

const essaysPart2 = {
    work: {
        name: "Work & Career",
        icon: "bi-briefcase",
        prompts: [
            {
                text: "Should employees work from home permanently?",
                type: "Discussion Essay",
                sampleAnswer: "The shift to <span class=\"highlight-vocab\">remote working</span> has sparked debate. <span class=\"highlight-connector\">While</span> virtual setups offer a better <span class=\"highlight-vocab\">work-life balance</span>, they also limit <span class=\"highlight-vocab\">team cohesion</span>. <span class=\"highlight-connector\">Personally, I believe</span> permanent homeworking is best only as a hybrid model.\n\nWorking from home eliminates stressful daily <span class=\"highlight-vocab\">commuting</span>. It allows workers to stay close to family, raising happiness. Companies also save on office rents.\n\n<span class=\"highlight-connector\">On the other hand</span>, isolation can cause depression. Without physical meetings, team communication degrades, harming project speed. <span class=\"highlight-connector\">As a result</span>, full separation is counterproductive.\n\n<span class=\"highlight-connector\">In conclusion</span>, remote work has clear benefits, but complete isolation is harmful. A hybrid schedule is the ideal answer.",
                breakdown: "<strong>Introduction</strong>: Introduces remote working, states the pros and cons, and proposes a hybrid arrangement.\n\n<strong>Body 1</strong>: Focuses on pros: saved commute times, family bonding, lower corporate rent.\n\n<strong>Body 2</strong>: Focuses on cons: social isolation, poor team communication, output tracking difficulties.\n\n<strong>Conclusion</strong>: Concludes that a mix of home and office days ensures maximum happiness and work speed.",
                vocab: [
                    { word: "Remote working", meaning: "দূরবর্তী কাজ", synonym: "Telecommuting", example: "Tech firms allow remote working options." },
                    { word: "Work-life balance", meaning: "কর্ম-ব্যক্তিগত জীবনের ভারসাম্য", synonym: "Lifestyle balance", example: "Flexible hours support a healthy work-life balance." },
                    { word: "Team cohesion", meaning: "দলগত সংহতি", synonym: "Team unity", example: "Regular chats maintain team cohesion during remote projects." },
                    { word: "Commuting", meaning: "যাতায়াত", synonym: "Travel to work", example: "Daily commuting consumes hours of travel time." }
                ],
                ideas: {
                    for: ["Saves commute stress.", "Flexible times.", "Saves office rent."],
                    against: ["Causes depression.", "Limits team communication.", "Hard to monitor."]
                }
            },
            {
                text: "Is job satisfaction more important than salary?",
                type: "Discussion Essay",
                sampleAnswer: "Choosing a career involves balancing money and joy. <span class=\"highlight-connector\">I believe that</span> while <span class=\"highlight-vocab\">financial stability</span> is essential, <span class=\"highlight-vocab\">job satisfaction</span> holds higher long-term value.\n\nHigh pay allows workers to afford good housing and secure their family's needs. <span class=\"highlight-connector\">However</span>, doing a hated job leads to high stress and burnout. <span class=\"highlight-connector\">In contrast</span>, loving your daily tasks keeps motivation and creativity high.\n\n<span class=\"highlight-connector\">To conclude</span>, money satisfies physical needs, but job satisfaction protects mental health. The latter is more critical.",
                breakdown: "<strong>Introduction</strong>: Discusses job satisfaction vs. salary, stating that satisfaction is more vital.\n\n<strong>Body 1</strong>: Explains that high salaries are needed for family security and housing.\n\n<strong>Body 2</strong>: Explains how liking one's career prevents burnout and boosts productivity.\n\n<strong>Conclusion</strong>: Summarizes that mental happiness at work outweighs simple financial gain.",
                vocab: [
                    { word: "Job satisfaction", meaning: "কাজের সন্তুষ্টি", synonym: "Career happiness", example: "Job satisfaction reduces staff turnover." },
                    { word: "Financial stability", meaning: "আর্থিক স্থিতিশীলতা", synonym: "Economic security", example: "A steady income offers financial stability." }
                ],
                ideas: {
                    for: ["Prevents burnout.", "Keeps employee motivated.", "Overall happiness."],
                    against: ["Money pays for rent.", "Ensures family safety."]
                }
            },
            {
                text: "Will robots replace most jobs in the future?",
                type: "Opinion Essay",
                sampleAnswer: "Modern assembly lines are fully automated. <span class=\"highlight-connector\">Personally, I believe</span> that AI will cause massive <span class=\"highlight-vocab\">job displacement</span>, replacing most physical and repetitive tasks.\n\nRobots perform <span class=\"highlight-vocab\">manual labor</span> faster and make no errors. They work without sick leaves. <span class=\"highlight-connector\">Consequently</span>, companies are firing human clerks. <span class=\"highlight-connector\">Nonetheless</span>, creative and emotional tasks will remain human.\n\n<span class=\"highlight-connector\">In conclusion</span>, while robots will dominate manual sectors, human creativity is safe from automation.",
                breakdown: "<strong>Introduction</strong>: Introduces robot automation and agrees that it will displace manual jobs.\n\n<strong>Body 1</strong>: Explains why robots are chosen—no fatigue, no mistakes, constant speed.\n\n<strong>Body 2</strong>: Mentions exceptions—creative writing, design, and fields needing human empathy.\n\n<strong>Conclusion</strong>: Re-affirms that manual labor is mostly going to be automated.",
                vocab: [
                    { word: "Job displacement", meaning: "কর্মসংস্থান হারানো", synonym: "Loss of jobs", example: "Factory robots caused job displacement." },
                    { word: "Manual labor", meaning: "শারীরিক শ্রম", synonym: "Physical work", example: "Building houses requires intensive manual labor." }
                ],
                ideas: {
                    for: ["Robots don't fatigue.", "Zero assembly errors.", "Lower long-term cost."],
                    against: ["Humans are needed for creative plans and empathy."]
                }
            },
            {
                text: "Is a four-day workweek a good idea?",
                type: "Opinion Essay",
                sampleAnswer: "Traditional systems require five working days. <span class=\"highlight-connector\">I strongly believe that</span> a compressed schedule reduces <span class=\"highlight-vocab\">burnout</span> and raises <span class=\"highlight-vocab\">employee productivity</span>.\n\nAn extra day off allows workers to rest, improving mental health. <span class=\"highlight-connector\">As a result</span>, when they return, they work with higher focus. <span class=\"highlight-connector\">Moreover</span>, companies report lower electricity bills. It is a win-win system.\n\n<span class=\"highlight-connector\">To conclude</span>, shorter workweeks make employees happier and more productive. Firms should adopt it widely.",
                breakdown: "<strong>Introduction</strong>: Introduces the 4-day workweek concept and states strong agreement.\n\n<strong>Body 1</strong>: Explains that extra rest reduces stress and improves return focus.\n\n<strong>Body 2</strong>: Mentions utility cost cuts for companies and environmental benefits.\n\n<strong>Conclusion</strong>: Confirms that a shorter workweek boosts both employee wellness and business profits.",
                vocab: [
                    { word: "Employee productivity", meaning: "কর্মীর উৎপাদনশীলতা", synonym: "Staff efficiency", example: "Happy offices report higher employee productivity." },
                    { word: "Burnout", meaning: "ক্লান্তি", synonym: "Exhaustion", example: "Rest breaks prevent employee burnout." }
                ],
                ideas: {
                    for: ["Improves mental health.", "More family time.", "Less office power use."],
                    against: ["Daily shifts become longer.", "Customer services face delays."]
                }
            },
            {
                text: "Should retirement age be increased?",
                type: "Opinion Essay",
                sampleAnswer: "Medical tech has expanded life expectancy. <span class=\"highlight-connector\">I believe that</span> governments should raise the retirement age due to the growing pressure of an <span class=\"highlight-vocab\">aging population</span>.\n\nOlder citizens possess rich skills. Keeping them active boosts the economy and reduces the costs of the state <span class=\"highlight-vocab\">pension scheme</span>. <span class=\"highlight-connector\">Although</span> this limits junior jobs, it is needed for budget stability.\n\n<span class=\"highlight-connector\">In conclusion</span>, raising the working age limits pension costs and utilizes valuable senior expertise.",
                breakdown: "<strong>Introduction</strong>: Paraphrases life expectancy increases and agrees that retirement age should rise.\n\n<strong>Body 1</strong>: Outlines the benefits of senior expertise and reducing public pension strain.\n\n<strong>Body 2</strong>: Examines counter-points (youth job limits) but explains why economic survival requires this shift.\n\n<strong>Conclusion</strong>: Concludes that raising retirement ages protects state funds from aging burdens.",
                vocab: [
                    { word: "Aging population", meaning: "বয়স্ক জনসংখ্যা", synonym: "Elderly demographic", example: "Japan has an aging population crisis." },
                    { word: "Pension scheme", meaning: "পেনশন ব্যবস্থা", synonym: "Retirement funds", example: "The government funding for the pension scheme is falling." }
                ],
                ideas: {
                    for: ["Longer health span.", "Reduces pension costs.", "Saves senior expertise."],
                    against: ["Reduces jobs for youths.", "Elderly get tired easily in manual tasks."]
                }
            }
        ]
    },
    crime: {
        name: "Crime and Law",
        icon: "bi-shield-shaded",
        prompts: [
            {
                text: "Should young offenders receive the same punishment as adults?",
                type: "Discussion Essay",
                sampleAnswer: "Rising rates of <span class=\"highlight-vocab\">juvenile delinquency</span> have alarmed communities. <span class=\"highlight-connector\">While</span> some demand adult sentences to act as a <span class=\"highlight-vocab\">deterrent</span>, <span class=\"highlight-connector\">I believe that</span> young criminals should focus strictly on <span class=\"highlight-vocab\">rehabilitation</span>.\n\nAdult prisons expose teenagers to hard criminals, which ruins their future. <span class=\"highlight-connector\">In contrast</span>, juvenile centers reform behavior through education and counseling.\n\n<span class=\"highlight-connector\">In conclusion</span>, adult jail cells destroy children. Rehabilitation centers give them a second chance to rejoin society.",
                breakdown: "<strong>Introduction</strong>: Introduces youth crime and states the opinion that rehabilitation is better than prison.\n\n<strong>Body 1</strong>: Explains that adult prisons expose youth to bad networks, raising future crime rates.\n\n<strong>Body 2</strong>: Explains how reform centers teach vocational skills and correct behavior.\n\n<strong>Conclusion</strong>: Asserts that reform yields better public safety than harsh cells.",
                vocab: [
                    { word: "Juvenile delinquency", meaning: "কিশোর অপরাধ", synonym: "Youth crime", example: "Poverty often increases juvenile delinquency." },
                    { word: "Deterrent", meaning: "প্রতিরোধক", synonym: "Obstacle / Warning", example: "Heavy fines act as a deterrent to speeding." },
                    { word: "Rehabilitation", meaning: "পুনর্বাসন", synonym: "Behavioral correction", example: "Rehabilitation helps prisoners learn skills." }
                ],
                ideas: {
                    for: ["Acts as a warning.", "Protects society.", "Ensures justice."],
                    against: ["Teen brains are not mature.", "Prisons turn them into harder criminals."]
                }
            },
            {
                text: "Is the death penalty an effective punishment?",
                type: "Opinion Essay",
                sampleAnswer: "Some nations practice <span class=\"highlight-vocab\">capital punishment</span> for murder. <span class=\"highlight-connector\">Personally, I believe that</span> the death penalty is unethical and has a high risk of <span class=\"highlight-vocab\">wrongful conviction</span>.\n\nKilling a convict cannot undo the crime. <span class=\"highlight-connector\">Furthermore</span>, court mistakes can execute an innocent person, which is irreversible. Life prison is a safer, humane alternative.\n\n<span class=\"highlight-connector\">In conclusion</span>, the death penalty is risky and cruel. Governments must ban execution.",
                breakdown: "<strong>Introduction</strong>: Paraphrases death penalty and states disagreement with its practice.\n\n<strong>Body 1</strong>: Discusses the irreversible danger of wrongful convictions and execution.\n\n<strong>Body 2</strong>: Argues that killing is unethical and life in prison is a better deterrent.\n\n<strong>Conclusion</strong>: Concludes that execution must be replaced by lifetime incarceration.",
                vocab: [
                    { word: "Capital punishment", meaning: "মৃত্যুদণ্ড", synonym: "Death penalty", example: "Capital punishment was banned in the UK." },
                    { word: "Wrongful conviction", meaning: "ভুল বিচার", synonym: "Mistaken verdict", example: "New DNA tests saved him from a wrongful conviction." }
                ],
                ideas: {
                    for: ["Saves prison cell costs.", "Provides closure to victim families."],
                    against: ["Unjust executions.", "Does not reduce murder rates.", "Inhumane."]
                }
            },
            {
                text: "Can education reduce crime?",
                type: "Opinion Essay",
                sampleAnswer: "Many assume policing is the only way to clean cities. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> education is the most effective tool to enhance <span class=\"highlight-vocab\">social mobility</span> and prevent crime.\n\nSchools teach moral values early. <span class=\"highlight-connector\">Additionally</span>, literacy allows poor youths to secure decent jobs, reducing the need to steal. <span class=\"highlight-connector\">Thus</span>, school budgets protect cities.\n\n<span class=\"highlight-connector\">In conclusion</span>, education resolves the root causes of crime. Governments should prioritize school investments over prisons.",
                breakdown: "<strong>Introduction</strong>: Introduces crime prevention and agrees that school funding is the best tool.\n\n<strong>Body 1</strong>: Explains that education builds moral values in children, steering them away from gangs.\n\n<strong>Body 2</strong>: Explains that degrees lead to jobs, solving the economic root causes of crime.\n\n<strong>Conclusion</strong>: Restates that classroom funding prevents crime far better than police forces.",
                vocab: [
                    { word: "Social mobility", meaning: "সামাজিক গতিশীলতা", synonym: "Status climbing", example: "Higher education enables social mobility for poor families." }
                ],
                ideas: {
                    for: ["Builds moral values.", "Provides employment options.", "Solves poverty roots."],
                    against: ["Greed causes white-collar crimes regardless of school degrees."]
                }
            },
            {
                text: "Should prisons focus more on rehabilitation than punishment?",
                type: "Opinion Essay",
                sampleAnswer: "Retribution remains a popular sentencing goal. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> prisons must prioritize <span class=\"highlight-vocab\">reintegration</span> because it stops the cycle of crime.\n\nPunishing convicts makes them angry and unskilled. <span class=\"highlight-connector\">In contrast</span>, teaching them trades in jail allows them to get jobs upon release. <span class=\"highlight-connector\">As a result</span>, repeat crime rates fall.\n\n<span class=\"highlight-connector\">In conclusion</span>, prison reform makes society safer. Rehabilitation is the logical priority.",
                breakdown: "<strong>Introduction</strong>: States that rehab is more vital than punishment for stopping crime cycles.\n\n<strong>Body 1</strong>: Explains that isolation does not solve joblessness, leading to repeat crimes.\n\n<strong>Body 2</strong>: Explains how learning trades in jail allows inmates to successfully rejoin communities.\n\n<strong>Conclusion</strong>: Concludes that prison reform yields a safer nation than punitive cells.",
                vocab: [
                    { word: "Reintegration", meaning: "সমাজে পুনর্বাসন", synonym: "Rejoining society", example: "Ex-convict reintegration programs reduce recidivism." }
                ],
                ideas: {
                    for: ["Teaches prisoners job skills.", "Reduces repeat crime rates.", "Humane reform."],
                    against: ["Victims want severe punishment.", "Expensive setup."]
                }
            },
            {
                text: "Are stricter laws the best way to reduce crime?",
                type: "Opinion Essay",
                sampleAnswer: "Some governments increase jail terms to maintain order. <span class=\"highlight-connector\">However</span>, <span class=\"highlight-connector\">I believe that</span> strict laws alone fail because they ignore <span class=\"highlight-vocab\">socio-economic reform</span>.\n\nHarsh laws do not feed poor families, so thefts continue. The outcome is <span class=\"highlight-vocab\">overcrowded prisons</span>. <span class=\"highlight-connector\">Instead</span>, addressing poverty and school dropouts stops crime before it starts.\n\n<span class=\"highlight-connector\">In conclusion</span>, laws are necessary, but social reforms are far more effective to reduce crime.",
                breakdown: "<strong>Introduction</strong>: Disagrees that strict laws are the single best way, arguing for social reforms.\n\n<strong>Body 1</strong>: Discusses how harsh laws ignore poverty and lead to prison congestion.\n\n<strong>Body 2</strong>: Details how funding schools and creating jobs prevents youth crimes.\n\n<strong>Conclusion</strong>: Asserts that welfare reform is more powerful than punitive laws.",
                vocab: [
                    { word: "Socio-economic reform", meaning: "আর্থ-সামাজিক সংস্কার", synonym: "Welfare reform", example: "Socio-economic reform cuts crime rates by reducing poverty." },
                    { word: "Overcrowded prisons", meaning: "জনাকীর্ণ কারাগার", synonym: "Jail congestion", example: "Overcrowded prisons drain public taxpayer resources." }
                ],
                ideas: {
                    for: ["Creates fear of prison.", "Keeps bad criminals locked away."],
                    against: ["Does not solve hunger.", "Jails become congested."]
                }
            }
        ]
    },
    government: {
        name: "Government & Society",
        icon: "bi-bank",
        prompts: [
            {
                text: "Should governments invest more in space exploration or healthcare?",
                type: "Discussion Essay",
                sampleAnswer: "Federal budgets face competing demands. <span class=\"highlight-connector\">While</span> space missions trigger <span class=\"highlight-vocab\">infrastructure development</span>, <span class=\"highlight-connector\">I believe that</span> resolving the local <span class=\"highlight-vocab\">public health crisis</span> must be the priority.\n\nSpace exploration yields scientific progress like satellite tech. <span class=\"highlight-connector\">However</span>, spending billions on Mars when millions die of diseases on Earth is unethical. Healthcare funding directly saves lives.\n\n<span class=\"highlight-connector\">In conclusion</span>, space research is important, but immediate healthcare needs must get funding first.",
                breakdown: "<strong>Introduction</strong>: Introduces space vs. health, stating that health budgets must be prioritized.\n\n<strong>Body 1</strong>: Explains that space research builds satellites but requires massive funds.\n\n<strong>Body 2</strong>: Details immediate health crises, diseases, and why citizens' survival is primary.\n\n<strong>Conclusion</strong>: Summarizes that local healthcare is a priority over distant planets.",
                vocab: [
                    { word: "Infrastructure development", meaning: "অবকাঠামো উন্নয়ন", synonym: "Facilities building", example: "Urban taxes support infrastructure development." },
                    { word: "Public health crisis", meaning: "জনস্বাস্থ্য সংকট", synonym: "Medical emergency", example: "The virus outbreak created a major public health crisis." }
                ],
                ideas: {
                    for: ["Space builds new tech (GPS).", "Secures resources."],
                    against: ["Immediate diseases kill people.", "Space programs waste public funds."]
                }
            },
            {
                text: "Should governments spend more on public transport than roads?",
                type: "Discussion Essay",
                sampleAnswer: "Governments must manage urban travel. <span class=\"highlight-connector\">I believe that</span> spending on trains and buses is superior to building roads because it cuts emissions.\n\nRoad building encourages private car use, leading to <span class=\"highlight-vocab\">gridlock</span>. <span class=\"highlight-connector\">In contrast</span>, cheap mass transit carries thousands in one vehicle, clearing congestion.\n\n<span class=\"highlight-connector\">In conclusion</span>, clean public transit is the best solution for traffic and climate issues.",
                breakdown: "<strong>Introduction</strong>: Paraphrases traffic issues and agrees with transit funding over highway building.\n\n<strong>Body 1</strong>: Explains how road building attracts more private cars, causing gridlock.\n\n<strong>Body 2</strong>: Explains how public trains carry more people cheaply and cut carbon smoke.\n\n<strong>Conclusion</strong>: Restates that transit funding is the best green policy.",
                vocab: [
                    { word: "Gridlock", meaning: "যানজট", synonym: "Traffic jam", example: "Rush hours cause complete gridlock in downtown areas." }
                ],
                ideas: {
                    for: ["Reduces car emissions.", "Cheap travel for poor citizens."],
                    against: ["Roads support cargo trucks.", "Remote areas lack trains."]
                }
            },
            {
                text: "Should voting be compulsory?",
                type: "Discussion Essay",
                sampleAnswer: "Low voter turnout weakens democracies. <span class=\"highlight-connector\">While</span> some view compulsory voting as a violation of rights, <span class=\"highlight-connector\">I believe</span> it is a vital <span class=\"highlight-vocab\">civic duty</span>.\n\nForced voting ensures parliament represents the whole nation. <span class=\"highlight-connector\">Indeed</span>, it forces political awareness. <span class=\"highlight-connector\">However</span>, forcing citizens to vote can lead to random selection by uninterested voters.\n\n<span class=\"highlight-connector\">In conclusion</span>, despite small enforcement costs, compulsory voting protects the democratic process.",
                breakdown: "<strong>Introduction</strong>: Introduces the voting debate and states agreement with compulsory voting.\n\n<strong>Body 1</strong>: Outlines the benefits of complete representation and public awareness.\n\n<strong>Body 2</strong>: Discusses the counter-point (compulsory voting forces uneducated votes) but explains why civic duty is key.\n\n<strong>Conclusion</strong>: Concludes that voting requirements support a healthy democracy.",
                vocab: [
                    { word: "Civic duty", meaning: "নাগরিক দায়িত্ব", synonym: "Public obligation", example: "Paying taxes is a primary civic duty." }
                ],
                ideas: {
                    for: ["Ensures representation.", "Encourages political interest."],
                    against: ["Restricts freedom.", "Uninformed voters make bad choices."]
                }
            },
            {
                text: "Is public money better spent on education than sports?",
                type: "Discussion Essay",
                sampleAnswer: "Governments must divide budgets between education and athletics. <span class=\"highlight-connector\">I believe that</span> education funding is far more critical because it builds <span class=\"highlight-vocab\">human capital</span>.\n\nEducation drives <span class=\"highlight-vocab\">economic growth</span> and eradicates poverty. <span class=\"highlight-connector\">Although</span> sports build national pride and fit citizens, education builds the doctors and engineers a country needs to survive.\n\n<span class=\"highlight-connector\">In conclusion</span>, while sports are positive, education remains the backbone of national development.",
                breakdown: "<strong>Introduction</strong>: Compares schools vs. stadium budgets, and states that school funding is far more vital.\n\n<strong>Body 1</strong>: Details how education builds economic growth and creates skilled workers.\n\n<strong>Body 2</strong>: Discusses the benefits of sports (national pride, tourism) but explains why school degrees are more essential.\n\n<strong>Conclusion</strong>: Concludes that education is the primary driver of national success.",
                vocab: [
                    { word: "Human capital", meaning: "মানব সম্পদ", synonym: "Skilled workforce", example: "Education is the best way to invest in human capital." },
                    { word: "Economic growth", meaning: "অর্থনৈতিক প্রবৃদ্ধি", synonym: "Financial expansion", example: "Innovation drives national economic growth." }
                ],
                ideas: {
                    for: ["Drives economic growth.", "Reduces poverty.", "Creates skilled workforce."],
                    against: ["Sports keep nation fit.", "National pride."]
                }
            },
            {
                text: "Should governments provide free housing for low-income families?",
                type: "Opinion Essay",
                sampleAnswer: "Homelessness causes severe urban crime. <span class=\"highlight-connector\">Personally, I believe that</span> governments should provide basic <span class=\"highlight-vocab\">affordable housing</span> as part of <span class=\"highlight-vocab\">social welfare</span>.\n\nSafe homes protect children, allowing them to study and escape poverty. <span class=\"highlight-connector\">However</span>, critics argue this creates <span class=\"highlight-vocab\">state dependency</span>. <span class=\"highlight-connector\">Nonetheless</span>, housing is a basic human right that ensures dignity.\n\n<span class=\"highlight-connector\">In conclusion</span>, public housing reduces homelessness and stabilizes families. It is a necessary welfare duty.",
                breakdown: "<strong>Introduction</strong>: Introduces urban homelessness and agrees that governments must provide free shelter.\n\n<strong>Body 1</strong>: Details how housing stabilizes poor children, lowering street crime and aiding education.\n\n<strong>Body 2</strong>: Mentions concerns about state dependency but explains why human dignity requires public housing.\n\n<strong>Conclusion</strong>: Re-states that housing is a key pillar of social welfare.",
                vocab: [
                    { word: "Affordable housing", meaning: "সাশ্রয়ী বাসস্থান", synonym: "Low-cost shelter", example: "Cities need affordable housing for clean labor forces." },
                    { word: "Social welfare", meaning: "সামাজিক কল্যাণ", synonym: "State support", example: "Scandinavia has a strong social welfare system." },
                    { word: "State dependency", meaning: "রাষ্ট্রের ওপর নির্ভরশীলতা", synonym: "Welfare reliance", example: "Unconditional cash gifts can lead to state dependency." }
                ],
                ideas: {
                    for: ["Reduces homelessness.", "Safe environment for kids.", "Human dignity."],
                    against: ["High public budget.", "Creates state dependency."]
                }
            }
        ]
    }
};
