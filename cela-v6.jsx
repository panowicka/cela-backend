import { useState } from "react";

const C = {
  bg: "#0B0806", cream: "#F2EBE0", amber: "#C8883A",
  grey: "#8A7A6A", dim: "rgba(138,122,106,0.4)",
  line: "rgba(200,136,58,0.18)",
  terracotta: "#C4674A", rose: "#B87878",
  sage: "#7A9E7A", fig: "#7A4A6A", sand: "#C4AA7A",
};

const GS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Bebas+Neue&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-thumb{background:rgba(200,136,58,0.25);border-radius:2px;}
@keyframes rp{0%,100%{opacity:0.05;}50%{opacity:0.12;}}
@keyframes fu{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
@keyframes br{0%,100%{opacity:0.15;}50%{opacity:0.85;}}
@keyframes si{from{opacity:0;transform:scale(0.4);}to{opacity:1;transform:scale(1);}}
@keyframes rr{from{opacity:0.4;transform:translate(-50%,-50%) scale(0.1);}to{opacity:0;transform:translate(-50%,-50%) scale(2.2);}}
.fu{animation:fu 0.5s ease forwards;}
`;

const ARCHETYPES = {
  IP: {
    symbol:"◈", name:"The Inflamed Performer", color:C.terracotta,
    gift:"You are built for extraordinary things. Your biology is catching up.",
    tagline:"Your ambition is outpacing your biology — and that is about to change.",
    portrait:"You have built a life on output. You deliver, you perform, you show up — even when every signal in your body asks you to stop. This is not weakness. It is an extraordinary biological capacity running without the support it deserves.",
    why:"Your body runs on sympathetic dominance — permanent readiness. Sustained without recovery, cortisol elevation increases gut permeability, inflammatory markers rise silently beneath the performance. Your ancestry built bodies for endurance but not for sustained psychological stress without rest.",
    trajectory:"Without intervention, the inflammatory load accumulates until it cannot be dismissed. Skin, joints, gut, hormones — all speaking the same fire in different languages.",
    solutions:["Remove caffeine after 12pm — each afternoon coffee extends evening cortisol by 2-3 hours, deepening your inflammatory pattern overnight","Add bone broth or collagen daily — your gut lining is the first casualty of sustained high performance","One evening per week of complete output cessation — no screens, no tasks. Your nervous system needs to rehearse stopping."],
    patterns:["Driven beyond ordinary capacity — your ambition is a biological force","Inflammatory load accumulating silently beneath high performance","Gut-brain axis under strain — the body's invoice for running this hard"],
    scent:"Frankincense and bergamot — anti-inflammatory, reaching the limbic system before the mind can argue",
    sound:"174Hz resonant tones — frequency associated with pain reduction and nervous system safety",
    taste:"Bitter dark chocolate, turmeric in warm liquid, bone broth — anti-inflammatory medicine in food form",
    gift_exp:"You have a capacity for output most people will never understand. CELA is not here to slow you down. It is here to make sure what you are building does not cost you the body you need to enjoy it.",
    expressions:{
      A:{name:"The Relentless One",gift:"You build what others only imagine. Your body is ready to match your vision."},
      B:{name:"The Functional Sufferer",gift:"You perform through everything. Now perform through the healing."},
      C:{name:"The Wired Achiever",gift:"Your mind is extraordinary. Let your biology protect it."},
      D:{name:"The Hidden Performer",gift:"Your composure is remarkable. Your recovery will be too."},
    }
  },
  CC: {
    symbol:"◎", name:"The Cortisol Climber", color:C.rose,
    gift:"You perceive what others cannot. That sensitivity is your greatest power.",
    tagline:"Your nervous system never fully lands — and it never needed to. Until now.",
    portrait:"You read rooms others cannot read. You sense what is coming before it arrives. This is not anxiety — it is intelligence. Your nervous system has been performing at an extraordinary level for a very long time without adequate support.",
    why:"Your HPA axis has learned to stay activated because your life required it. Cortisol peaks when it should fall. The estrobolome — gut bacteria responsible for oestrogen clearance — is disrupted, recycling hormones that should be eliminated. The wine in the evening is not weakness. It is a nervous system searching for the off switch it temporarily cannot find.",
    trajectory:"A slow erosion of stress resilience. The wine becomes less effective. Sleep less restorative. The wired-tired gap widens. Without recalibration, adrenal fatigue and hormonal dysregulation deepen.",
    solutions:["Stop caffeine after 12pm — the single highest-leverage change. Each afternoon coffee extends evening cortisol by 2-3 hours preventing your nervous system from landing","10 minutes of slow exhale breathing before sleep — exhale twice as long as inhale. Direct parasympathetic activation. Not theatre. Neuroscience.","Fermented foods daily — real sauerkraut, kefir, natural yoghurt. Your estrobolome needs rebuilding."],
    patterns:["Acutely perceptive nervous system — you feel everything before others do","HPA axis chronically activated — cortisol peaks when it should fall","Estrobolome disruption — the gut bacteria responsible for hormonal calm are compromised"],
    scent:"Lavender, vetiver, Roman chamomile — signal safety to the limbic system directly, in seconds",
    sound:"Theta binaural beats 4-8Hz — guide the nervous system from alert to receptive",
    taste:"Bitter dark chocolate for magnesium, warm golden milk for cortisol rhythm, tart cherry for melatonin",
    gift_exp:"CELA is not here to make you less sensitive. Your perceptiveness is extraordinary intelligence. It is here to give your nervous system conditions so that sensitivity becomes your greatest asset.",
    expressions:{
      A:{name:"The Silent Storm",gift:"You carry more than anyone knows. You are about to put some of it down."},
      B:{name:"The Bright Burnout",gift:"Your light is real. Your reserves are about to match it."},
      C:{name:"The Anxious Architect",gift:"Your systems thinking is extraordinary. Apply it to yourself."},
      D:{name:"The Night Processor",gift:"Your depth of thought is rare. Your nights are about to become yours again."},
    }
  },
  DN: {
    symbol:"◇", name:"The Depleted Nurturer", color:C.sage,
    gift:"Your capacity for love and care changes the people around you. Now let it change you.",
    tagline:"You give everything. You are allowed to take some back.",
    portrait:"You are the one who holds everything together. You feel the emotional temperature of every room before anyone else does. You do this so beautifully that nobody — including you — has noticed your biological reserves have been running on empty. Nobody is checking on the one who checks on everyone. CELA is.",
    why:"Your parasympathetic nervous system has been running at deficit for longer than you know. Secretory IgA — your mucosal immune defence — drops when you give without receiving. Your thyroid slows. Your oxytocin is consumed faster than produced when giving is unidirectional. Your gut absorbs others' emotional stress as physical biological load.",
    trajectory:"Depletion compounds quietly. Immune system signals first — you get sick more easily, recover more slowly. Then the thyroid slows. Then the hormonal cascade follows. The body eventually stops asking gently.",
    solutions:["Eat more — you are almost certainly under-fuelling relative to what you give. Depletion has a caloric dimension no supplement compensates for","One hour this week that belongs only to you — not productive, not caring for anyone. Biological restoration requires genuine receiving","Mineral-rich foods daily — seaweed, quality salt, organ meat. Your adrenals are depleted and minerals are the first direct form of repair"],
    patterns:["Profound capacity for connection — you feel others' pain as your own biological experience","Parasympathetic exhaustion — rest itself no longer restores you","Mucosal immunity compromised — your gut lining shows the cost of giving without receiving"],
    scent:"Rose absolute, neroli, sandalwood — the nervous system remembering it is allowed to rest",
    sound:"528Hz — heart coherence frequency, the sound of being received rather than giving",
    taste:"Mineral-rich bone broth, organ meat, slow-cooked nourishing food — being fed for once",
    gift_exp:"CELA is not here to make you give less. Your capacity for connection is extraordinary. It is here to ensure what you offer comes from fullness rather than from a well running dry.",
    expressions:{
      A:{name:"The Invisible Pillar",gift:"You hold the world up. CELA shows you who holds you."},
      B:{name:"The Empathic Absorber",gift:"Your sensitivity is extraordinary intelligence. Protect it."},
      C:{name:"The Chronic Giver",gift:"Your generosity is one of your greatest gifts. Receive as beautifully as you give."},
      D:{name:"The Quiet Martyr",gift:"You deserve what you give to everyone else. Start there."},
    }
  },
  RR: {
    symbol:"●", name:"The Resilient Root", color:C.fig,
    gift:"You have what most women spend years rebuilding. Now build with it.",
    tagline:"Strong foundations. This is the floor, not the ceiling.",
    portrait:"Your biology is doing something genuinely rare — it is holding. Your nervous system has real resilience. Your gut has real diversity. Your stress response has genuine recovery capacity. In a world where most women are in biological deficit, you have foundations that take years to build.",
    why:"Your HPA axis is balanced. Your gut microbiome carries genuine diversity — the biological foundation of immune function, hormonal balance, and cognitive performance. Your mitochondria are efficient. This is either inherited or earned through conscious living — or both.",
    trajectory:"The risk is not collapse — it is plateau. Stability without intentional direction becomes stagnation. Your biology is positioned for exceptional longevity. The question is whether you will build on this or simply maintain it.",
    solutions:["Begin a longevity protocol — polyphenol-rich foods, 30+ plant species weekly, time-restricted eating for cellular reset","Cognitive enhancement is your next frontier — 40Hz gamma stimulation, BDNF-activating movement, lion's mane for neuroplasticity","Find the edge — your archetype requires genuine challenge to grow. Comfort, for you, is the quiet risk of plateau."],
    patterns:["Genuine biological resilience — your stress response actually recovers","Diverse and stable gut microbiome — the foundation making everything else possible","Mitochondrial efficiency — cellular energy production at a level others lack"],
    scent:"Cypress, juniper, cedarwood — strength, longevity, deep roots",
    sound:"40Hz gamma binaural beats — enhanced cognition, neuroplasticity, peak brain state",
    taste:"Polyphenol-rich foods, 30+ plant species weekly — optimisation not repair",
    gift_exp:"You are standing at the base of something extraordinary with foundations most people spend decades trying to reconstruct. The question is not repair. It is how high you are willing to build.",
    expressions:{
      A:{name:"The Untapped Summit",gift:"Your foundation is extraordinary. The ceiling is waiting."},
      B:{name:"The Conscious Builder",gift:"You know what you have. Now CELA shows you what to build."},
      C:{name:"The Recovered Root",gift:"You rebuilt something most people never find. That changes everything."},
      D:{name:"The Quiet Powerhouse",gift:"Your quiet strength is the rarest thing. It is also just the beginning."},
    }
  },
  FA: {
    symbol:"○", name:"The Foggy Achiever", color:C.sand,
    gift:"Behind the interference is a mind of unusual depth. CELA removes the static.",
    tagline:"The clarity is biological, not personal. And it is coming.",
    portrait:"You know you are capable of more than you are currently producing. You feel it — the sense that your real mind is behind a layer of interference you cannot clear. The fog is not your fault. It is not laziness. It is a microbiome state. And microbiome states, given the right inputs, change.",
    why:"Your gut-brain axis is operating under neuroinflammatory strain. Short-chain fatty acids your microbiome should produce are insufficient and your brain is the primary recipient of that deficit. BDNF — responsible for neuroplasticity and cognitive sharpness — is low. The potential is completely intact. It is running through static.",
    trajectory:"Without intervention, the fog that comes and goes settles into a baseline state. But this is one of the most biologically responsive patterns — the right inputs create rapid, noticeable change in weeks not months.",
    solutions:["Prebiotic foods daily — onion, garlic, leek, asparagus, chicory. Your microbiome needs raw material to produce the fatty acids your brain requires","Remove gluten and dairy for 21 days — not permanently, but as a diagnostic. SIBO and gut permeability are likely contributors","Morning movement before screens — 15 minutes of walking increases BDNF more than any supplement. Before your phone, every day."],
    patterns:["High-capacity mind operating through biological interference","Gut-brain axis disruption — insufficient short-chain fatty acids reaching the brain","Low BDNF — the neuroplasticity protein your cognitive potential requires"],
    scent:"Rosemary, black pepper, eucalyptus — cognitive activation, BDNF stimulation, cerebral circulation",
    sound:"40Hz gamma waves — shown to increase BDNF and reduce neuroinflammatory markers",
    taste:"Prebiotic-rich foods, omega-3 fatty fish, bitter greens for cerebral circulation",
    gift_exp:"Behind the fog is a mind of unusual depth. CELA sees it clearly even when you cannot. The frustration — the gap between your known potential and current output — is accurate perception. It is biologically addressable.",
    expressions:{
      A:{name:"The Brilliant Static",gift:"The mind behind the fog is exceptional. CELA clears the signal."},
      B:{name:"The Intermittent Clarity",gift:"You know what clarity feels like. CELA makes it permanent."},
      C:{name:"The Exhausted Intellectual",gift:"Thinking should not cost this much. It won't much longer."},
      D:{name:"The Forgotten Self",gift:"The version of you before the fog — she is still there. CELA finds her."},
    }
  },
};

const SCAN_QS = [
  {id:"name",block:"Your Identity",type:"text",q:"What is your name?",ph:"First name"},
  {id:"age",block:"Your Identity",type:"text",q:"How old are you?",ph:"Your age"},
  {id:"birth",block:"Your Identity",type:"text",q:"Where were you born?",ph:"Country and region"},
  {id:"lives",block:"Your Identity",type:"text",q:"Where do you live now and how long?",ph:"e.g. Dubai, UAE — 6 years"},
  {id:"mat",block:"Your Identity",type:"choice",q:"Where does your mother's family originate?",sub:"Mitochondrial DNA passes unbroken mother to daughter for thousands of generations.",ch:["Eastern Europe — Poland, Ukraine, Czech, Slovakia, Baltic","Russia & Central Asia — Russia, Kazakhstan, Georgia, Armenia","Western Europe — France, Belgium, Netherlands, Switzerland","Southern Europe — Italy, Spain, Portugal, Greece, Croatia","British Isles — England, Scotland, Ireland, Wales","Germany & Germanic Europe","Scandinavia — Sweden, Norway, Denmark, Finland, Iceland","North Africa — Morocco, Tunisia, Algeria, Libya, Egypt","East Africa — Ethiopia, Kenya, Somalia, Tanzania, Uganda","West Africa — Nigeria, Ghana, Senegal, Ivory Coast, Cameroon","Central & Southern Africa — Congo, South Africa, Zimbabwe, Angola","Middle East — Lebanon, Syria, Jordan, Palestine, Israel","Iraq & Iran","Arabian Gulf — Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, Oman, Yemen","Turkey & Cyprus","South Asia — India, Pakistan, Bangladesh, Sri Lanka, Nepal","Southeast Asia — Vietnam, Thailand, Philippines, Indonesia, Malaysia","East Asia — China, Taiwan, Hong Kong","Japan","Korea","North America — USA, Canada","Indigenous North American — First Nations, Native American, Inuit","Central America & Caribbean — Mexico, Guatemala, Cuba, Jamaica, Haiti","South America — Brazil, Argentina, Colombia, Chile, Peru, Venezuela","Australia & New Zealand — including Aboriginal and Māori heritage","Pacific Islands — Polynesia, Micronesia, Melanesia, Fiji, Samoa, Tonga, Hawaii","Greenland & Arctic peoples","Mixed heritage","I genuinely don't know"]},
  {id:"pat",block:"Your Identity",type:"choice",q:"Where does your father's family originate?",sub:"Your paternal line is half your biology — its land, food, and stress patterns live in you equally.",ch:["Eastern Europe — Poland, Ukraine, Czech, Slovakia, Baltic","Russia & Central Asia — Russia, Kazakhstan, Georgia, Armenia","Western Europe — France, Belgium, Netherlands, Switzerland","Southern Europe — Italy, Spain, Portugal, Greece, Croatia","British Isles — England, Scotland, Ireland, Wales","Germany & Germanic Europe","Scandinavia — Sweden, Norway, Denmark, Finland, Iceland","North Africa — Morocco, Tunisia, Algeria, Libya, Egypt","East Africa — Ethiopia, Kenya, Somalia, Tanzania, Uganda","West Africa — Nigeria, Ghana, Senegal, Ivory Coast, Cameroon","Central & Southern Africa — Congo, South Africa, Zimbabwe, Angola","Middle East — Lebanon, Syria, Jordan, Palestine, Israel","Iraq & Iran","Arabian Gulf — Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, Oman, Yemen","Turkey & Cyprus","South Asia — India, Pakistan, Bangladesh, Sri Lanka, Nepal","Southeast Asia — Vietnam, Thailand, Philippines, Indonesia, Malaysia","East Asia — China, Taiwan, Hong Kong","Japan","Korea","North America — USA, Canada","Indigenous North American — First Nations, Native American, Inuit","Central America & Caribbean — Mexico, Guatemala, Cuba, Jamaica, Haiti","South America — Brazil, Argentina, Colombia, Chile, Peru, Venezuela","Australia & New Zealand — including Aboriginal and Māori heritage","Pacific Islands — Polynesia, Micronesia, Melanesia, Fiji, Samoa, Tonga, Hawaii","Greenland & Arctic peoples","Mixed heritage","I genuinely don't know"]},
  {id:"climate",block:"Your Identity",type:"choice",q:"The climate you currently live in:",ch:["Hot and dry desert — extreme heat (Gulf, Sahara, Arizona, Atacama)","Hot semi-arid — warm and dry (Middle East interior, North Africa coast)","Hot and humid tropical — high heat and humidity (Southeast Asia, Caribbean, Central Africa)","Warm Mediterranean — hot dry summers, mild wet winters (Spain, Italy, Greece, California)","Warm coastal — sea-moderated heat (UAE coast, Florida, Sydney)","Subtropical — warm year-round (southern USA, southern China, Argentina)","Temperate oceanic — mild, wet, overcast (UK, Ireland, Pacific Northwest, New Zealand)","Temperate continental — four seasons, cold winters (Central Europe, Midwest USA, Canada)","Cold continental — harsh winters (Russia, Scandinavia, Poland)","Subarctic and polar — extreme cold (Iceland, northern Canada, Siberia, Greenland)","High altitude — cool regardless of latitude (Andes, Himalayas, Alps)","Monsoon — intense wet and dry seasons (India, Bangladesh, West Africa)","Mixed or highly seasonal"]},
  {id:"fam",block:"Your Lineage",type:"choice",q:"The women in your family line tended toward:",ch:["Extraordinary physical strength and endurance","Deep emotional sensitivity — they felt everything intensely","Quiet depletion — they gave everything and rarely received","Anxious vigilance — always prepared for difficulty","Fierce resilience — they bent but never broke","I don't know enough about them"]},
  {id:"mom",block:"Your Lineage",type:"multiselect",q:"Did your mother experience any of the following?",sub:"Select all you know or suspect.",ch:["Anxiety or chronic worry","Depression or persistent low mood","Hormonal difficulty — PMS, PCOS, difficult menopause","Thyroid condition","Autoimmune condition","Chronic fatigue or low energy","Gut or digestive issues","Difficulty with her weight","Alcohol or substance use","I don't know","None of these"]},
  {id:"mom_sim",block:"Your Lineage",type:"scale",q:"How similar do you feel to your mother — in your nervous system, patterns, body?",mn:"Nothing alike",mx:"I am becoming her"},
  {id:"gma",block:"Your Lineage",type:"open",q:"What did your grandmother or mother cook? What was on the table growing up?",sub:"Your ancestral food system is your biological baseline.",ph:"e.g. Sunday soup every week, fermented things always in the fridge, bread she baked herself..."},
  {id:"pat_line",block:"Your Lineage",type:"open",q:"What do you know of your father's family — their land, their food, what they carried in their bodies?",ph:"e.g. Mediterranean, ate from the land, his mother was fierce, his side had heart disease, I know almost nothing..."},
  {id:"weight",block:"Your Body",type:"choice",q:"Your body's natural weight tendency:",sub:"Not what you want — what it actually does.",ch:["I gain weight easily, especially around my middle","I struggle to gain or maintain weight","My weight fluctuates significantly and unpredictably","I stay relatively stable regardless of what I eat","My body changed dramatically in the last 2-3 years without explanation","My weight is significantly affected by my cycle or hormones"]},
  {id:"cycle",block:"Your Body",type:"choice",q:"Your menstrual cycle — or how it was:",ch:["Regular and manageable — I rarely think about it","Regular but painful — significant cramping or mood changes","Irregular — I never know when it's coming","Extremely heavy — I dread it","Very light or almost absent","I have PCOS, endometriosis, or another condition","I am in perimenopause or postmenopause","I don't have a cycle currently"]},
  {id:"premen",block:"Your Body",type:"choice",q:"The week before your period feels like:",ch:["I barely notice it","Mood shifts — I become someone different","Physical — bloating, pain, heaviness","Both physical and emotional — I dread it","I feel more myself — clearer and connected","I don't menstruate or can't recall"]},
  {id:"preg",block:"Your Body",type:"choice",q:"Have you been pregnant?",ch:["Never","Once — carried to term","More than once","I have experienced pregnancy loss","Both loss and live birth","I am currently pregnant"]},
  {id:"body_ev",block:"Your Body",type:"multiselect",q:"Which of these have significantly affected your body?",ch:["Long-term hormonal contraception — more than 3 years","Long-term antibiotic use","Significant surgery","Eating disorder — past or present","Extended chronic stress — more than one year","Major illness or autoimmune diagnosis","Significant weight change","None of these"]},
  {id:"dx",block:"Your Body",type:"choice",q:"Do you have any diagnosed conditions?",ch:["No diagnosed conditions","Thyroid — hypo or hyperthyroidism","PCOS","Endometriosis","Autoimmune condition","IBS or IBD","Anxiety or depression — formally diagnosed","Diabetes or insulin resistance","Multiple conditions","I suspect something but have no diagnosis"]},
  {id:"home",block:"Your Nervous System",type:"choice",q:"The home you grew up in felt, most of the time:",sub:"Your nervous system was calibrated here. It is still running that original programme.",ch:["Safe and stable — I knew what to expect","Loving but unpredictable — warmth alongside volatility","Tense or anxious — an undercurrent I was always reading","Chaotic — I never knew what was coming","Cold or emotionally absent — functional but not warm","Actively difficult — I was managing something significant early on"]},
  {id:"stress_r",block:"Your Nervous System",type:"choice",q:"When something threatens you, your instinct:",ch:["Fight — I meet it head on","Flight — I avoid, distract, disappear","Freeze — I go still, I disconnect","Fawn — I accommodate, please everyone","Collapse — I shut down","Depends on the situation"]},
  {id:"recover",block:"Your Nervous System",type:"scale",q:"How long to recover after a difficult experience?",mn:"Hours — I shake it off",mx:"Days — I replay it, cannot release it"},
  {id:"sleep",block:"Your Nervous System",type:"choice",q:"How do you sleep?",ch:["Fall asleep easily and wake rested","Fall asleep but wake in the night","Cannot fall asleep — mind stays active","Sleep long hours but wake exhausted","Completely unpredictable","Rely on something to sleep — alcohol, medication, supplements"]},
  {id:"alc",block:"Your Nervous System",type:"choice",q:"Your relationship with alcohol or other ways to decompress:",ch:["I don't drink or use anything","Occasional — social only, easy to skip","Regular — most evenings, part of my routine","I notice I rely on it to decompress or sleep","Trying to reduce but harder than expected","It has been or is a significant issue"]},
  {id:"scent",block:"Your Senses",type:"open",q:"What scent immediately calms you or brings you back to yourself?",sub:"Scent reaches the limbic system faster than any other sense. Your answer is neurological data.",ph:"e.g. my grandmother's kitchen, the sea, fresh bread, a specific perfume, nothing comes to mind..."},
  {id:"sense_r",block:"Your Senses",type:"choice",q:"When overwhelmed, which sense do you instinctively reach for?",ch:["Sound — music or a specific voice","Touch — being held or physical contact","Smell — a specific scent or environment","Taste — eating or drinking something","Sight — a view, colour, visual environment","Silence — complete sensory withdrawal","I don't reach for anything deliberately"]},
  {id:"flavour",block:"Your Senses",type:"choice",q:"Which flavour does your body crave most deeply?",sub:"Not what you think you should want. Cravings are biological signals.",ch:["Bitter — dark chocolate, coffee, strong greens","Sour — fermented foods, citrus, vinegar","Sweet — fruit, honey, sugar","Salty — mineral, savoury, umami","Fatty and rich — cream, oil, cheese","Bland and simple — plain food","Spiced and aromatic — warm spices, herbs"]},
  {id:"music",block:"Your Senses",type:"open",q:"When music moves you — where do you feel it in your body?",ph:"e.g. chest opens, tears come before I understand why, I need to move, I go very still..."},
  {id:"senv",block:"Your Senses",type:"open",q:"Design the sensory environment that makes you feel most yourself — what does it contain?",sub:"Smells, sounds, textures, light, tastes. This becomes your environmental prescription.",ph:"e.g. morning light through linen, coffee smell, wood surfaces, cold air, salt water, amber light only..."},
  {id:"gut",block:"Your Gut",type:"open",q:"What does your gut feel like on a typical day?",sub:"Don't edit this. The raw answer is the data.",ph:"e.g. heavy and sluggish, unpredictable, fine until evening then bloated, barely notice it..."},
  {id:"gut_s",block:"Your Gut",type:"choice",q:"What happens to your gut when you are stressed?",ch:["It shuts down — everything slows or stops","It becomes urgent — loose, cramping, unpredictable","I bloat immediately even without eating","I become nauseous or lose appetite","My gut doesn't seem to respond to stress","It varies — no consistent pattern"]},
  {id:"bloat",block:"Your Gut",type:"choice",q:"How often do you bloat?",ch:["Rarely or never","Once or twice a week","Most days","Every single day","Constantly — regardless of what I eat"]},
  {id:"sym",block:"Your Gut",type:"multiselect",q:"Which of these do you experience regularly?",sub:"Select everything true.",ch:["Skin — acne, eczema, rosacea, redness","Joint pain or morning stiffness","Fatigue that sleep does not fix","Frequent headaches or migraines","Brain fog — thinking through static","Mood crashes without explanation","Hair thinning or loss","Feeling cold when others are not","Weight that will not shift despite effort","Frequent infections — sick more easily than others","Painful or irregular periods","None of these"]},
  {id:"food",block:"How You Live",type:"open",q:"Walk me through what you actually eat in a typical day.",sub:"Honest, not aspirational. CELA is not judging. It is reading.",ph:"e.g. coffee first, nothing until noon, salad at desk, snacking from 4pm, dinner with wine, chocolate before bed..."},
  {id:"crav",block:"How You Live",type:"multiselect",q:"What do you crave most?",ch:["Sweet — chocolate, pastries, anything sugary","Salty — crisps, crackers, processed snacks","Fatty and rich — cheese, fried food, heavy sauces","Carbohydrates — bread, pasta, rice, potatoes","Caffeine — coffee, energy drinks, strong tea","Alcohol — wine, spirits, the ritual of a drink","Nothing — I don't experience strong cravings","Everything — chaotic and intense"]},
  {id:"s_eat",block:"How You Live",type:"choice",q:"When stressed or overwhelmed, you:",ch:["Eat more — food is comfort","Eat less — appetite disappears","Reach for sugar or carbs","Reach for alcohol or wine","Drink more coffee or caffeine","My eating doesn't change"]},
  {id:"ex",block:"How You Live",type:"choice",q:"How often do you move your body intentionally?",ch:["Daily — non-negotiable","4-5 times per week","2-3 times per week","Once a week or less","Rarely — something always stops me","Almost never"]},
  {id:"ex_feel",block:"How You Live",type:"choice",q:"After exercise, you feel:",ch:["Energised and clear — better in every way","Exhausted and depleted","Good in the moment, tired for hours after","Depends on the type of movement","I exercise rarely so I'm not sure"]},
  {id:"drive",block:"Your Psychology",type:"scale",q:"How driven are you to achieve — even when your body asks you to slow down?",mn:"I listen and rest without guilt",mx:"I push through regardless"},
  {id:"give",block:"Your Psychology",type:"scale",q:"In your closest relationships, how often do you put others before yourself?",mn:"Rarely — I prioritise myself",mx:"Almost always — others first"},
  {id:"clar",block:"Your Psychology",type:"scale",q:"How often do you experience genuine mental clarity — sharp and unobstructed?",mn:"Almost never — persistent fog",mx:"Most of the time — clear and focused"},
  {id:"voice",block:"Your Psychology",type:"open",q:"What does your inner voice say to you most often?",sub:"This voice has a biological source. It is not truth. It is pattern.",ph:"e.g. you're not doing enough, who do you think you are, something is wrong and nobody knows..."},
  {id:"pat_q",block:"Your Psychology",type:"choice",q:"Which pattern feels most true to your life right now?",sub:"Trust your first instinct.",ch:["I achieve at a high level but feel the biological cost accumulating silently","I cannot fully rest — I am always on some level of alert","I give so much to others there is nothing left for me","I feel fundamentally stable and want to build higher","I know my potential but something biological is blocking me"]},
  {id:"bsig",block:"What You Want",type:"open",q:"What does your body say to you that you keep ignoring?",sub:"Answer with your first instinct.",ph:"e.g. slow down, you need more sleep, something is wrong, rest, stop..."},
  {id:"tried",block:"What You Want",type:"open",q:"What have you already tried that hasn't worked — and why do you think it didn't?",ph:"e.g. every elimination diet, therapy, supplements I gave up after 3 months..."},
  {id:"yr1",block:"What You Want",type:"open",q:"Where do you want to be in your body, mind, and energy one year from now?",sub:"Be specific. Be honest. Be ambitious. This becomes your north star.",ph:"e.g. wake without dread, feel like myself again, energy that doesn't require willpower..."},
];

function scoreArchetype(a) {
  const s = {IP:0,CC:0,DN:0,RR:0,FA:0};
  const p = a.pat_q||"";
  if(p.includes("biological cost")) s.IP+=6;
  if(p.includes("cannot fully rest")) s.CC+=6;
  if(p.includes("give so much")) s.DN+=6;
  if(p.includes("fundamentally stable")) s.RR+=6;
  if(p.includes("potential but something")) s.FA+=6;
  const dr=Number(a.drive)||5; if(dr>=8)s.IP+=3; if(dr<=3)s.RR+=2;
  const gi=Number(a.give)||5; if(gi>=8)s.DN+=3;
  const cl=Number(a.clar)||5; if(cl<=3)s.FA+=3; if(cl>=8)s.RR+=2;
  const rc=Number(a.recover)||5; if(rc>=8)s.CC+=2;
  const sl=a.sleep||"";
  if(sl.includes("Cannot"))s.CC+=3;
  if(sl.includes("Rely"))s.CC+=2;
  if(sl.includes("easily and wake rested"))s.RR+=2;
  const al=a.alc||"";
  if(al.includes("rely on it"))s.CC+=2;
  if(al.includes("Regular — most evenings"))s.CC+=2;
  const sr=a.stress_r||"";
  if(sr.includes("Fawn"))s.DN+=2;
  if(sr.includes("Fight"))s.IP+=1;
  if(sr.includes("Freeze"))s.FA+=1;
  const gs=a.gut_s||"";
  if(gs.includes("shuts down"))s.CC+=2;
  if(gs.includes("bloat immediately"))s.IP+=2;
  if(gs.includes("doesn't seem"))s.RR+=1;
  const sy=a.sym||[];
  if(sy.includes("Brain fog — thinking through static"))s.FA+=2;
  if(sy.includes("Skin — acne, eczema, rosacea, redness"))s.IP+=2;
  if(sy.includes("Frequent infections — sick more easily than others"))s.DN+=2;
  if(sy.includes("None of these"))s.RR+=2;
  const fw=a.fam||"";
  if(fw.includes("Quiet depletion"))s.DN+=2;
  if(fw.includes("Anxious vigilance"))s.CC+=2;
  if(fw.includes("Fierce resilience"))s.RR+=1;
  return Object.entries(s).sort((x,y)=>y[1]-x[1])[0][0];
}

function scoreExpression(mid, a) {
  if(mid==="IP"){ if(Number(a.drive)>=9)return"A"; if((a.sym||[]).includes("Skin — acne, eczema, rosacea, redness"))return"B"; if(Number(a.clar)<=4)return"C"; return"D"; }
  if(mid==="CC"){ if(Number(a.recover)>=8)return"A"; if(Number(a.give)>=7)return"B"; if((a.stress_r||"").includes("Freeze"))return"C"; return"D"; }
  if(mid==="DN"){ if(Number(a.give)>=9)return"A"; if((a.sense_r||"").includes("Touch"))return"B"; if((a.stress_r||"").includes("Fawn"))return"C"; return"D"; }
  if(mid==="RR"){ if(Number(a.drive)<=4)return"A"; if(Number(a.drive)>=7)return"B"; if((a.body_ev||[]).length>2)return"C"; return"D"; }
  if(mid==="FA"){ if(Number(a.clar)<=2)return"A"; if((a.sleep||"").includes("easily"))return"B"; if(Number(a.drive)>=7)return"C"; return"D"; }
  return"A";
}

function Quiz({onDone}) {
  const [qi, setQi] = useState(0);
  const [ans, setAns] = useState({});
  const [cur, setCur] = useState(null);
  const [multi, setMulti] = useState([]);
  const [fading, setFading] = useState(false);

  const q = SCAN_QS[qi];
  const prog = Math.round((qi / SCAN_QS.length) * 100);

  const isText = q && (q.type === "text" || q.type === "open");
  const canGo = q
    ? q.type === "multiselect" ? multi.length > 0
      : isText ? (typeof cur === "string" && cur.trim().length > 0)
      : cur !== null
    : false;

  const go = () => {
    if (!canGo) return;
    const val = q.type === "multiselect" ? [...multi] : cur;
    const na = { ...ans, [q.id]: val };
    setAns(na);
    setFading(true);
    setTimeout(() => {
      if (qi < SCAN_QS.length - 1) {
        setQi(qi + 1);
        setCur(null);
        setMulti([]);
        setFading(false);
      } else {
        onDone(na);
      }
    }, 250);
  };

  const pick = (v) => {
    if (q.type === "multiselect") {
      const u = multi.includes(v) ? multi.filter(x => x !== v) : [...multi, v];
      setMulti(u);
      setCur(u);
    } else {
      setCur(v);
    }
  };

  if (!q) return null;

  return (
    <>
      <div style={{position:"fixed",top:0,left:0,right:0,height:"2px",background:"rgba(200,136,58,0.1)",zIndex:100}}>
        <div style={{height:"100%",width:`${prog}%`,background:C.amber,transition:"width 0.5s"}}/>
      </div>
      <div style={{position:"fixed",top:0,left:0,right:0,padding:"18px 24px",display:"flex",justifyContent:"space-between",zIndex:99}}>
        <span style={{color:C.amber,fontSize:"11px",letterSpacing:"6px"}}>CELA</span>
        <span style={{color:C.dim,fontSize:"11px"}}>{qi+1} / {SCAN_QS.length}</span>
      </div>
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"80px 24px 48px"}}>
        <div style={{width:"100%",maxWidth:"600px",opacity:fading?0:1,transition:"opacity 0.25s"}} className={fading?"":"fu"}>
          <p style={{color:C.amber,fontSize:"9px",letterSpacing:"4px",marginBottom:"12px",textTransform:"uppercase"}}>{q.block}</p>
          <h2 style={{color:C.cream,fontSize:"clamp(18px,3vw,25px)",fontWeight:300,lineHeight:1.38,marginBottom:q.sub?"10px":"28px"}}>{q.q}</h2>
          {q.sub && <p style={{color:C.grey,fontSize:"14px",fontStyle:"italic",lineHeight:1.6,marginBottom:"24px"}}>{q.sub}</p>}
          <div style={{marginBottom:"28px"}}>
            {q.type === "text" && (
              <input value={cur||""} onChange={e=>setCur(e.target.value)} placeholder={q.ph}
                onKeyDown={e=>e.key==="Enter"&&canGo&&go()} autoFocus
                style={{width:"100%",background:"transparent",border:"none",borderBottom:`1px solid ${C.amber}`,color:C.cream,fontSize:"22px",padding:"12px 0",fontFamily:"'Cormorant Garamond',serif",fontWeight:300,caretColor:C.amber}}/>
            )}
            {q.type === "open" && (
              <textarea value={cur||""} onChange={e=>setCur(e.target.value)} placeholder={q.ph} rows={4} autoFocus
                style={{width:"100%",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(200,136,58,0.22)",borderRadius:"4px",color:C.cream,fontSize:"16px",padding:"16px 18px",fontFamily:"'Cormorant Garamond',serif",fontWeight:300,resize:"none",lineHeight:1.75,caretColor:C.amber}}/>
            )}
            {q.type === "scale" && (
              <div>
                <div style={{display:"flex",gap:"6px",marginBottom:"10px"}}>
                  {[1,2,3,4,5,6,7,8,9,10].map(v=>(
                    <button key={v} onClick={()=>setCur(v)} style={{flex:1,height:"42px",borderRadius:"3px",border:cur===v?`2px solid ${C.amber}`:"1px solid rgba(200,136,58,0.2)",background:cur===v?C.amber:"transparent",color:cur===v?C.bg:C.amber,fontSize:"13px",fontFamily:"'Cormorant Garamond',serif",fontWeight:cur===v?700:400,cursor:"pointer",transition:"all 0.15s"}}>{v}</button>
                  ))}
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <span style={{color:C.dim,fontSize:"11px",maxWidth:"44%",lineHeight:1.3}}>{q.mn}</span>
                  <span style={{color:C.dim,fontSize:"11px",maxWidth:"44%",textAlign:"right",lineHeight:1.3}}>{q.mx}</span>
                </div>
              </div>
            )}
            {(q.type === "choice" || q.type === "multiselect") && (
              <div style={{display:"flex",flexDirection:"column",gap:"7px",maxHeight:"55vh",overflowY:"auto",paddingRight:"4px"}}>
                {(q.ch||[]).map(c=>{
                  const sel = q.type==="multiselect" ? multi.includes(c) : cur===c;
                  return (
                    <button key={c} onClick={()=>pick(c)} style={{background:sel?"rgba(200,136,58,0.1)":"transparent",border:`1px solid ${sel?C.amber:"rgba(200,136,58,0.17)"}`,borderRadius:"4px",padding:"12px 16px",color:sel?C.cream:C.grey,fontSize:"14px",fontFamily:"'Cormorant Garamond',serif",textAlign:"left",cursor:"pointer",transition:"all 0.15s",lineHeight:1.4}}>
                      {q.type==="multiselect"&&sel?"✓ ":""}{c}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <button onClick={go} disabled={!canGo} style={{background:canGo?C.amber:"transparent",border:`1px solid ${canGo?C.amber:"rgba(200,136,58,0.17)"}`,color:canGo?C.bg:C.dim,padding:"15px 40px",borderRadius:"2px",fontSize:"11px",letterSpacing:"4px",fontFamily:"'Cormorant Garamond',serif",fontWeight:600,cursor:canGo?"pointer":"not-allowed",transition:"all 0.3s"}}>
            {qi===SCAN_QS.length-1?"REVEAL MY IDENTITY":"CONTINUE"}
          </button>
        </div>
      </div>
    </>
  );
}


function DeepQuiz({qs, arch, name, C, onDone}) {
  const [qi, setQi] = useState(0);
  const [ans, setAns] = useState({});
  const [cur, setCur] = useState(null);
  const [multi, setMulti] = useState([]);
  const [fading, setFading] = useState(false);

  const q = qs[qi];
  const prog = Math.round(((qi) / qs.length) * 100);

  const isText = q && (q.type === "text" || q.type === "open");
  const canGo = q
    ? q.type === "multiselect" ? multi.length > 0
      : isText ? (typeof cur === "string" && cur.trim().length > 0)
      : cur !== null
    : false;

  const go = () => {
    if (!canGo) return;
    const val = q.type === "multiselect" ? [...multi] : cur;
    const na = { ...ans, [q.id]: val };
    setAns(na);
    setFading(true);
    setTimeout(() => {
      if (qi < qs.length - 1) {
        setQi(qi + 1);
        setCur(null);
        setMulti([]);
        setFading(false);
      } else {
        onDone(na);
      }
    }, 250);
  };

  const pick = (v) => {
    if (!q) return;
    if (q.type === "multiselect") {
      const u = multi.includes(v) ? multi.filter(x => x !== v) : [...multi, v];
      setMulti(u); setCur(u);
    } else {
      setCur(v);
    }
  };

  if (!q) return null;

  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Cormorant Garamond',serif"}}>
      <div style={{position:"fixed",top:0,left:0,right:0,height:"2px",background:"rgba(200,136,58,0.1)",zIndex:100}}>
        <div style={{height:"100%",width:`${prog}%`,background:arch.color,transition:"width 0.5s"}}/>
      </div>
      <div style={{position:"fixed",top:0,left:0,right:0,padding:"18px 24px",display:"flex",justifyContent:"space-between",zIndex:99}}>
        <span style={{color:arch.color,fontSize:"11px",letterSpacing:"6px"}}>CELA · DEEP SCAN</span>
        <span style={{color:"rgba(138,122,106,0.4)",fontSize:"11px"}}>{qi+1} / {qs.length}</span>
      </div>
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"80px 24px 48px"}}>
        <div style={{width:"100%",maxWidth:"600px",opacity:fading?0:1,transition:"opacity 0.25s"}}>
          <p style={{color:arch.color,fontSize:"9px",letterSpacing:"4px",marginBottom:"12px",textTransform:"uppercase"}}>DEEPER QUESTIONS FOR {arch.name.toUpperCase()}</p>
          <h2 style={{color:"#F2EBE0",fontSize:"clamp(18px,3vw,25px)",fontWeight:300,lineHeight:1.38,marginBottom:"28px"}}>{q.q}</h2>
          <div style={{marginBottom:"28px"}}>
            {q.type === "open" && (
              <textarea value={cur||""} onChange={e=>setCur(e.target.value)} placeholder={q.ph} rows={4} autoFocus
                style={{width:"100%",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(200,136,58,0.22)",borderRadius:"4px",color:"#F2EBE0",fontSize:"16px",padding:"16px 18px",fontFamily:"'Cormorant Garamond',serif",fontWeight:300,resize:"none",lineHeight:1.75,caretColor:arch.color,outline:"none"}}/>
            )}
            {q.type === "scale" && (
              <div>
                <div style={{display:"flex",gap:"6px",marginBottom:"10px"}}>
                  {[1,2,3,4,5,6,7,8,9,10].map(v=>(
                    <button key={v} onClick={()=>setCur(v)} style={{flex:1,height:"42px",borderRadius:"3px",border:cur===v?`2px solid ${arch.color}`:"1px solid rgba(200,136,58,0.2)",background:cur===v?arch.color:"transparent",color:cur===v?C.bg:arch.color,fontSize:"13px",fontFamily:"'Cormorant Garamond',serif",fontWeight:cur===v?700:400,cursor:"pointer",transition:"all 0.15s"}}>{v}</button>
                  ))}
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <span style={{color:"rgba(138,122,106,0.4)",fontSize:"11px",maxWidth:"44%",lineHeight:1.3}}>{q.mn}</span>
                  <span style={{color:"rgba(138,122,106,0.4)",fontSize:"11px",maxWidth:"44%",textAlign:"right",lineHeight:1.3}}>{q.mx}</span>
                </div>
              </div>
            )}
            {(q.type === "choice" || q.type === "multiselect") && (
              <div style={{display:"flex",flexDirection:"column",gap:"7px",maxHeight:"55vh",overflowY:"auto"}}>
                {(q.ch||[]).map(c=>{
                  const sel = q.type==="multiselect" ? multi.includes(c) : cur===c;
                  return (
                    <button key={c} onClick={()=>pick(c)} style={{background:sel?"rgba(200,136,58,0.1)":"transparent",border:`1px solid ${sel?arch.color:"rgba(200,136,58,0.17)"}`,borderRadius:"4px",padding:"12px 16px",color:sel?"#F2EBE0":"#8A7A6A",fontSize:"14px",fontFamily:"'Cormorant Garamond',serif",textAlign:"left",cursor:"pointer",transition:"all 0.15s",lineHeight:1.4}}>
                      {q.type==="multiselect"&&sel?"✓ ":""}{c}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <button onClick={go} disabled={!canGo} style={{background:canGo?arch.color:"transparent",border:`1px solid ${canGo?arch.color:"rgba(200,136,58,0.17)"}`,color:canGo?C.bg:"rgba(138,122,106,0.4)",padding:"15px 40px",borderRadius:"2px",fontSize:"11px",letterSpacing:"4px",fontFamily:"'Cormorant Garamond',serif",fontWeight:600,cursor:canGo?"pointer":"not-allowed",transition:"all 0.3s"}}>
            {qi===qs.length-1?"GENERATE MY REPORT":"CONTINUE"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [ans, setAns] = useState({});
  const [archId, setArchId] = useState(null);
  const [exprId, setExprId] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [revPhase, setRevPhase] = useState(0);

  const arch = archId ? ARCHETYPES[archId] : null;
  const expr = arch && exprId ? arch.expressions[exprId] : null;
  const name = ans.name || "You";

  const handleDone = (a) => {
    setAns(a);
    const aid = scoreArchetype(a);
    const eid = scoreExpression(aid, a);
    setArchId(aid);
    setExprId(eid);
    setScreen("calc");
    setTimeout(() => {
      setScreen("reveal");
      setTimeout(() => setRevPhase(1), 600);
      setTimeout(() => setRevPhase(2), 1500);
      setTimeout(() => setRevPhase(3), 2600);
      setTimeout(() => setRevPhase(4), 3800);
      setTimeout(() => setRevPhase(5), 5200);
    }, 3000);
  };

  const W = (content) => (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Cormorant Garamond',serif"}}>
      <style>{GS}</style>
      {content}
    </div>
  );

  if (screen === "landing") return W(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 24px",overflow:"hidden",position:"relative"}}>
      {[260,460,660,860].map((s,i)=>(
        <div key={s} style={{position:"absolute",width:s,height:s,borderRadius:"50%",border:"1px solid rgba(200,136,58,0.06)",left:"50%",top:"50%",animation:`rp ${4+i*0.7}s ease-in-out infinite`,animationDelay:`${i*0.4}s`}}/>
      ))}
      <div style={{position:"relative",textAlign:"center",maxWidth:"560px"}}>
        <p className="fu" style={{color:C.amber,fontSize:"10px",letterSpacing:"10px",marginBottom:"48px"}}>C E L A</p>
        <div className="fu" style={{animationDelay:"0.1s"}}>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(52px,11vw,90px)",color:C.cream,lineHeight:0.92,marginBottom:"8px"}}>Finally understand</h1>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(44px,9vw,76px)",color:C.amber,lineHeight:0.92,marginBottom:"36px"}}>who you actually are.</h1>
        </div>
        <p className="fu" style={{animationDelay:"0.2s",color:C.grey,fontSize:"16px",lineHeight:1.9,marginBottom:"48px",fontWeight:300}}>
          Not a wellness app. Not a personality quiz. The first system that reads your complete biological story — ancestry, body, nervous system, senses — and tells you who you are, why, where you are heading, and what to do about it.
        </p>
        <div className="fu" style={{animationDelay:"0.3s"}}>
          <button onClick={()=>setScreen("disclaimer")} style={{background:"transparent",border:`1px solid ${C.amber}`,color:C.amber,padding:"18px 52px",borderRadius:"2px",fontSize:"11px",letterSpacing:"5px",fontFamily:"'Cormorant Garamond',serif",fontWeight:600,cursor:"pointer",display:"block",margin:"0 auto 14px",transition:"all 0.3s"}}
            onMouseEnter={e=>{e.currentTarget.style.background=C.amber;e.currentTarget.style.color=C.bg;}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=C.amber;}}>
            BEGIN YOUR SCAN · $9
          </button>
          <p style={{color:C.dim,fontSize:"12px",letterSpacing:"2px",marginBottom:"44px"}}>50 questions · 10-12 minutes · Your biological identity revealed</p>
        </div>
        <div className="fu" style={{animationDelay:"0.4s",borderTop:"1px solid rgba(200,136,58,0.12)",paddingTop:"36px"}}>
          <p style={{color:C.amber,fontSize:"9px",letterSpacing:"4px",marginBottom:"16px"}}>WHAT $9 GIVES YOU</p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",textAlign:"left"}}>
            {[["Your biological identity","20 possible portraits — archetype and expression"],["Why you are this way","Biology, ancestry, nervous system explained"],["Where you are heading","Both paths shown — with and without the protocol"],["Your first three moves","Specific, biological, actionable interventions"]].map(([t,d])=>(
              <div key={t} style={{border:"1px solid rgba(200,136,58,0.14)",borderRadius:"4px",padding:"14px"}}>
                <p style={{color:C.cream,fontSize:"13px",fontWeight:600,marginBottom:"4px"}}>{t}</p>
                <p style={{color:C.grey,fontSize:"12px",lineHeight:1.5}}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (screen === "disclaimer") return W(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 24px"}}>
      <div style={{maxWidth:"480px",textAlign:"center"}} className="fu">
        <div style={{width:"1px",height:"60px",background:`linear-gradient(transparent,${C.amber})`,margin:"0 auto 40px"}}/>
        <p style={{color:C.amber,fontSize:"10px",letterSpacing:"5px",marginBottom:"18px"}}>BEFORE WE BEGIN</p>
        <h2 style={{color:C.cream,fontSize:"26px",fontWeight:300,marginBottom:"22px",fontStyle:"italic"}}>A note on what CELA is.</h2>
        <p style={{color:C.grey,fontSize:"15px",lineHeight:1.9,marginBottom:"16px"}}>CELA is a biological intelligence system — not a medical diagnosis, not a clinical assessment, not a substitute for professional care.</p>
        <p style={{color:C.grey,fontSize:"15px",lineHeight:1.9,marginBottom:"36px",fontStyle:"italic"}}>A biological portrait built from your patterns, ancestry, senses, and your own words — designed to give you a depth of self-understanding you have not encountered before. For medical concerns, always consult a qualified practitioner.</p>
        <label style={{display:"flex",alignItems:"flex-start",gap:"14px",cursor:"pointer",marginBottom:"32px",textAlign:"left"}} onClick={()=>setAgreed(!agreed)}>
          <div style={{width:"20px",height:"20px",border:`1px solid ${agreed?C.amber:"rgba(200,136,58,0.3)"}`,borderRadius:"2px",background:agreed?C.amber:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"2px",transition:"all 0.2s"}}>
            {agreed && <span style={{color:C.bg,fontSize:"12px",fontWeight:700}}>✓</span>}
          </div>
          <span style={{color:C.grey,fontSize:"14px",lineHeight:1.7}}>I understand CELA is for biological self-knowledge — not medical advice.</span>
        </label>
        <button onClick={()=>agreed&&setScreen("quiz")} style={{background:agreed?C.amber:"transparent",border:`1px solid ${agreed?C.amber:"rgba(200,136,58,0.2)"}`,color:agreed?C.bg:C.dim,padding:"16px 44px",borderRadius:"2px",fontSize:"11px",letterSpacing:"4px",fontFamily:"'Cormorant Garamond',serif",fontWeight:600,cursor:agreed?"pointer":"not-allowed",transition:"all 0.3s"}}>
          I UNDERSTAND — BEGIN
        </button>
      </div>
    </div>
  );

  if (screen === "quiz") return W(<Quiz onDone={handleDone}/>);

  if (screen === "calc") return W(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
      {[160,300,440,580].map((s,i)=>(
        <div key={s} style={{position:"absolute",width:s,height:s,borderRadius:"50%",border:"1px solid rgba(200,136,58,0.12)",left:"50%",top:"50%",animation:`br ${1.8+i*0.3}s ease-in-out infinite`,animationDelay:`${i*0.25}s`}}/>
      ))}
      <p style={{color:C.amber,fontSize:"11px",letterSpacing:"6px",animation:"br 1.5s ease-in-out infinite",position:"relative"}}>CELA IS READING YOUR STORY</p>
    </div>
  );

  if (screen === "reveal" && arch) {
    const mat = (ans.mat||"").split("—")[0].trim();
    const pat = (ans.pat||"").split("—")[0].trim();
    const gut = ans.gut||"";
    const bs = ans.bsig||"";
    const oy = ans.yr1||"";
    const scent = ans.scent||"";

    return W(
      <div style={{minHeight:"100vh",overflowY:"auto"}}>
        {/* HERO */}
        <div style={{minHeight:"55vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"80px 24px 56px",borderBottom:`1px solid ${C.line}`,position:"relative",overflow:"hidden"}}>
          {revPhase>=1&&[1,2,3].map(i=>(
            <div key={i} style={{position:"absolute",width:380,height:380,borderRadius:"50%",border:`1px solid ${arch.color}`,left:"50%",top:"50%",animation:`rr ${1.8+i*0.25}s ease-out forwards`,animationDelay:`${i*0.15}s`,opacity:0}}/>
          ))}
          <div style={{position:"absolute",width:600,height:600,borderRadius:"50%",background:`radial-gradient(circle,${arch.color}07 0%,transparent 70%)`,left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}/>
          <div style={{position:"relative",textAlign:"center",maxWidth:"560px"}}>
            {revPhase>=1&&<div style={{animation:"si 0.9s cubic-bezier(0.34,1.56,0.64,1) forwards",marginBottom:"20px"}}>
              <span style={{fontSize:"76px",color:arch.color,display:"block"}}>{arch.symbol}</span>
            </div>}
            {revPhase>=2&&<div className="fu">
              <p style={{color:C.grey,fontSize:"11px",letterSpacing:"4px",marginBottom:"10px"}}>{name?`${name.toUpperCase()}, YOU ARE`:"YOU ARE"}</p>
              <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(34px,8vw,62px)",color:arch.color,lineHeight:0.92,letterSpacing:"2px",marginBottom:"8px"}}>{arch.name}</h1>
              {expr&&<p style={{color:C.grey,fontSize:"14px",fontStyle:"italic",marginBottom:"20px"}}>— {expr.name} —</p>}
            </div>}
            {revPhase>=3&&<div className="fu">
              <div style={{border:`1px solid ${arch.color}`,borderRadius:"3px",padding:"14px 20px",marginBottom:"18px",background:`${arch.color}08`}}>
                <p style={{color:C.amber,fontSize:"9px",letterSpacing:"3px",marginBottom:"7px"}}>YOUR GIFT</p>
                <p style={{color:C.cream,fontSize:"16px",fontStyle:"italic",lineHeight:1.5,fontWeight:300}}>{expr?.gift||arch.gift}</p>
              </div>
              <p style={{color:C.grey,fontSize:"14px",fontStyle:"italic"}}>"{arch.tagline}"</p>
            </div>}
          </div>
        </div>

        {/* CONTENT */}
        {revPhase>=4&&(
          <div style={{maxWidth:"660px",margin:"0 auto",padding:"52px 24px 0"}} className="fu">

            {/* WHO YOU ARE */}
            <div style={{marginBottom:"48px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"16px"}}>
                <div style={{width:"24px",height:"1px",background:arch.color}}/>
                <span style={{color:arch.color,fontSize:"9px",letterSpacing:"4px"}}>WHO YOU ARE</span>
              </div>
              <p style={{color:C.cream,fontSize:"17px",lineHeight:2,fontWeight:300,marginBottom:"16px"}}>{name}, you are {arch.name}{expr?` — ${expr.name}`:""}.{" "}{arch.portrait}</p>
              <p style={{color:C.cream,fontSize:"17px",lineHeight:2,fontWeight:300,marginBottom:"16px"}}>{arch.gift_exp}</p>
              {gut&&<div style={{borderLeft:`2px solid rgba(200,136,58,0.3)`,paddingLeft:"16px",marginBottom:"16px"}}>
                <p style={{color:C.amber,fontSize:"9px",letterSpacing:"3px",marginBottom:"7px"}}>IN YOUR OWN WORDS</p>
                <p style={{color:C.grey,fontSize:"15px",fontStyle:"italic",lineHeight:1.8}}>"{gut}"</p>
              </div>}
              {arch.patterns.map((p,i)=>(
                <div key={i} style={{display:"flex",gap:"10px",alignItems:"flex-start",marginBottom:"10px"}}>
                  <span style={{color:arch.color,fontSize:"13px",marginTop:"4px",flexShrink:0}}>◦</span>
                  <p style={{color:C.grey,fontSize:"15px",lineHeight:1.65}}>{p}</p>
                </div>
              ))}
            </div>

            {/* WHY */}
            <div style={{marginBottom:"48px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"16px"}}>
                <div style={{width:"24px",height:"1px",background:C.amber}}/>
                <span style={{color:C.amber,fontSize:"9px",letterSpacing:"4px"}}>WHY YOU ARE THIS WAY</span>
              </div>
              <p style={{color:C.cream,fontSize:"17px",lineHeight:2,fontWeight:300,marginBottom:"16px"}}>{arch.why}</p>
              {(mat||pat)&&<div style={{border:"1px solid rgba(200,136,58,0.15)",borderRadius:"4px",padding:"18px 20px"}}>
                <p style={{color:C.amber,fontSize:"9px",letterSpacing:"3px",marginBottom:"10px"}}>YOUR ANCESTRAL BIOLOGY</p>
                <p style={{color:C.grey,fontSize:"15px",lineHeight:1.75}}>{mat&&`Your maternal line from ${mat}`}{mat&&pat&&pat!==mat?` and paternal line from ${pat}`:""}{!mat&&pat?`Your paternal line from ${pat}`:""} carry a biological baseline calibrated for a specific land and food system over thousands of years. The distance between that original biology and how you live today is one of the most important pieces of data CELA holds about you.</p>
              </div>}
            </div>

            {/* TRAJECTORY */}
            <div style={{marginBottom:"48px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"16px"}}>
                <div style={{width:"24px",height:"1px",background:C.grey}}/>
                <span style={{color:C.grey,fontSize:"9px",letterSpacing:"4px"}}>WHERE YOU ARE HEADING</span>
              </div>
              <p style={{color:C.cream,fontSize:"17px",lineHeight:2,fontWeight:300,marginBottom:"20px"}}>{arch.trajectory}</p>
              <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
                {[
                  {l:"WITHOUT · 3 MONTHS",t:"The pattern deepens. Symptoms become harder to dismiss.",b:false},
                  {l:"WITHOUT · 12 MONTHS",t:"The body stops asking gently. What was manageable becomes pressing.",b:false},
                  {l:"WITH · 30 DAYS",t:"First shifts visible. Something lightens before you can explain it.",b:true},
                  {l:"WITH · 12 MONTHS",t:oy?`You want: "${oy}." This is biologically achievable.`:"The version of yourself your biology is capable of becomes your daily experience.",b:true},
                ].map(({l,t,b})=>(
                  <div key={l} style={{display:"flex",gap:"12px"}}>
                    <div style={{width:"2px",background:b?arch.color:"rgba(200,136,58,0.15)",borderRadius:"2px",flexShrink:0,minHeight:"36px"}}/>
                    <div>
                      <p style={{color:b?arch.color:C.dim,fontSize:"9px",letterSpacing:"3px",marginBottom:"4px"}}>{l}</p>
                      <p style={{color:b?C.cream:C.grey,fontSize:"14px",lineHeight:1.65,fontWeight:300}}>{t}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FIRST THREE MOVES */}
            <div style={{marginBottom:"48px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"16px"}}>
                <div style={{width:"24px",height:"1px",background:arch.color}}/>
                <span style={{color:arch.color,fontSize:"9px",letterSpacing:"4px"}}>YOUR FIRST THREE MOVES</span>
              </div>
              {arch.solutions.map((s,i)=>(
                <div key={i} style={{borderBottom:`1px solid ${C.line}`,padding:"16px 0",display:"flex",gap:"14px"}}>
                  <span style={{color:arch.color,fontSize:"14px",fontWeight:600,flexShrink:0}}>{i+1}.</span>
                  <p style={{color:C.cream,fontSize:"15px",lineHeight:1.75,fontWeight:300}}>{s}</p>
                </div>
              ))}
            </div>

            {/* SENSORY */}
            <div style={{marginBottom:"48px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"16px"}}>
                <div style={{width:"24px",height:"1px",background:arch.color}}/>
                <span style={{color:arch.color,fontSize:"9px",letterSpacing:"4px"}}>YOUR SENSORY MEDICINE</span>
              </div>
              {[{l:"SCENT",v:arch.scent},{l:"SOUND",v:arch.sound},{l:"TASTE",v:arch.taste}].map(({l,v})=>(
                <div key={l} style={{display:"flex",gap:"12px",borderBottom:`1px solid ${C.line}`,padding:"12px 0"}}>
                  <span style={{color:arch.color,fontSize:"9px",letterSpacing:"2px",flexShrink:0,minWidth:"44px",marginTop:"3px"}}>{l}</span>
                  <p style={{color:C.grey,fontSize:"14px",lineHeight:1.65}}>{v}</p>
                </div>
              ))}
              {scent&&<div style={{borderLeft:`2px solid rgba(200,136,58,0.3)`,paddingLeft:"16px",marginTop:"16px"}}>
                <p style={{color:C.amber,fontSize:"9px",letterSpacing:"3px",marginBottom:"7px"}}>YOUR PERSONAL SCENT ANCHOR</p>
                <p style={{color:C.grey,fontSize:"14px",fontStyle:"italic",lineHeight:1.75}}>"{scent}" — use it deliberately. Your limbic system responds before your mind can argue.</p>
              </div>}
            </div>

            {/* PERSONAL NOTE */}
            <div style={{borderLeft:`2px solid ${arch.color}`,paddingLeft:"20px",marginBottom:"48px"}}>
              <p style={{color:C.amber,fontSize:"9px",letterSpacing:"4px",marginBottom:"16px"}}>A NOTE FOR YOU{name?`, ${name.toUpperCase()}`:""}</p>
              <p style={{color:C.cream,fontSize:"16px",lineHeight:2,fontWeight:300,fontStyle:"italic",marginBottom:"14px"}}>You just answered fifty questions that most people would never go near. You described your gut, your mother, your grandmother's kitchen, the voice that runs underneath everything. That matters.</p>
              {bs&&<p style={{color:C.cream,fontSize:"16px",lineHeight:2,fontWeight:300,marginBottom:"14px"}}>Your body has been telling you to "{bs}." You now have the beginning of an explanation — and what to do. The reason is not weakness. It is biology. And biology, given the right conditions, changes.</p>}
              <p style={{color:C.grey,fontSize:"16px",lineHeight:2,fontWeight:300,fontStyle:"italic"}}>{arch.gift_exp}</p>
              <p style={{color:C.grey,fontSize:"16px",fontStyle:"italic",marginTop:"8px"}}>CELA</p>
            </div>
          </div>
        )}

        {/* UNLOCK $19 */}
        {revPhase>=5&&(
          <div style={{maxWidth:"660px",margin:"0 auto",padding:"0 24px 80px"}} className="fu">
            <div style={{border:`1px solid ${arch.color}`,borderRadius:"6px",padding:"32px",textAlign:"center",background:`${arch.color}05`}}>
              <p style={{color:arch.color,fontSize:"10px",letterSpacing:"4px",marginBottom:"10px"}}>THE COMPLETE BIOLOGICAL PORTRAIT</p>
              <h3 style={{color:C.cream,fontSize:"20px",fontWeight:300,fontStyle:"italic",marginBottom:"12px"}}>The full report goes deeper.</h3>
              <p style={{color:C.grey,fontSize:"14px",lineHeight:1.8,marginBottom:"24px"}}>25 additional questions specific to your archetype. Then a complete report — ancestral biology of both lines, every body system mapped, full trajectory, complete protocol, botanical stack, and your biological letter written directly to you.</p>
              <button onClick={()=>setScreen("deep_qs")} style={{background:arch.color,border:"none",color:C.bg,padding:"18px 52px",borderRadius:"2px",fontSize:"11px",letterSpacing:"4px",fontFamily:"'Cormorant Garamond',serif",fontWeight:700,cursor:"pointer",display:"block",width:"100%",maxWidth:"380px",margin:"0 auto 12px",transition:"opacity 0.2s"}}
                onMouseEnter={e=>e.currentTarget.style.opacity="0.85"}
                onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                UNLOCK FULL REPORT — $19
              </button>
              <p style={{color:C.dim,fontSize:"11px",letterSpacing:"2px"}}>20 deeper questions then your complete report</p>
            </div>
          </div>
        )}
      </div>
    );
  }


  // DEEP QUESTIONS SCREEN
  if (screen === "deep_qs" && arch) {
    const deepQs = {
      IP: [
        {id:"d1",type:"open",q:"Describe a typical high-pressure day — what happens in your body from morning to night?",ph:"e.g. wake up already thinking, push through lunch, wall at 4pm, wine to decompress..."},
        {id:"d2",type:"choice",q:"When performing at your highest level, what does your body feel like?",ch:["Alive and electric — I need this state","Tense and driven — good but not comfortable","Focused but I feel the cost underneath","I disconnect from my body entirely in flow","Depends entirely on whether I slept well"]},
        {id:"d3",type:"scale",q:"How often do you experience pain, tension, or inflammation as a background state?",mn:"Rarely — my body feels comfortable",mx:"Almost always — something is always signalling"},
        {id:"d4",type:"open",q:"Where does your body hold stress most visibly — gut, skin, joints, head?",ph:"e.g. gut bloats under pressure, jaw clenches, headaches before deadlines, skin breaks out when depleted..."},
        {id:"d5",type:"choice",q:"How do you relate to rest?",ch:["Rest feels earned — only after producing enough","Rest feels dangerous — something will fall apart","I want rest but cannot access it","I rest well and without guilt","Rest makes me feel worse — I need movement"]},
        {id:"d6",type:"open",q:"What would change in your life if your inflammatory pattern resolved?",ph:"e.g. energy for my personal life, sustain this pace without crashes, feel proud of my body not just output..."},
        {id:"d7",type:"multiselect",q:"Which of these are true for you?",ch:["I get sick the moment a high-pressure period ends","My skin is worse when I'm working hardest","I struggle to sit still or be unproductive","Food becomes an afterthought in performance mode","I take pride in needing less sleep than others","I use exercise as stress management not restoration"]},
        {id:"d8",type:"open",q:"What is the version of yourself you are working toward — in your body specifically?",ph:"e.g. energy that doesn't crash, skin that reflects my effort, a body I am proud to live in..."},
      ],
      CC: [
        {id:"d1",type:"open",q:"Describe what your nervous system feels like at 10pm — be specific.",ph:"e.g. mind still running, body exhausted but wired, can't stop scrolling, needing the wine to finally get there..."},
        {id:"d2",type:"choice",q:"When did you last feel genuinely, completely calm?",ch:["Recently — I access calm regularly","A few months ago","I honestly cannot remember","On holiday sometimes, but it takes days","I'm not sure I know what that actually feels like"]},
        {id:"d3",type:"scale",q:"How much daily energy goes to managing your internal state rather than living your life?",mn:"Very little — I feel regulated most of the time",mx:"Most of it — managing myself is a full-time job"},
        {id:"d4",type:"open",q:"What most reliably activates your nervous system — makes you feel threatened or on alert?",ph:"e.g. conflict, uncertainty, people disappointed in me, loss of control, too many demands at once..."},
        {id:"d5",type:"open",q:"What does your body feel like in the rare moments your nervous system is genuinely at rest?",ph:"e.g. heavy and warm, like I can breathe fully, almost unfamiliar, only on the second week of a holiday..."},
        {id:"d6",type:"multiselect",q:"Which of these are true for you?",ch:["I wake up already thinking or worrying","I feel guilty when not productive","I find it hard to enjoy things while they are happening","I am often waiting for something to go wrong","I feel other people's emotions in my own body","I have been told I am too sensitive or too intense"]},
        {id:"d7",type:"choice",q:"Your relationship with alcohol or decompression tools:",ch:["I don't use alcohol","One glass most evenings — manageable","Two or more most evenings — I notice I need it","I've tried to cut back and found it harder than expected","I use other things — medication, cannabis, food, screens"]},
        {id:"d8",type:"open",q:"What would change in your daily life if your nervous system finally landed?",ph:"e.g. present with my children, stop needing the wine, sleep like a person, stop bracing for what comes next..."},
      ],
      DN: [
        {id:"d1",type:"open",q:"Describe a typical day in terms of what you give and what you receive.",ph:"e.g. morning managing everyone, midday crisis for a friend, evening cooking for family, collapsing at 10pm with nothing left..."},
        {id:"d2",type:"scale",q:"How easy is it for you to ask for help?",mn:"Very easy — I ask without hesitation",mx:"Almost impossible — I would rather do everything myself"},
        {id:"d3",type:"choice",q:"When someone takes care of you — makes you food, gives you a gift — what do you feel?",ch:["Genuinely nourished and grateful","Uncomfortable — I don't know how to receive","Guilty — like I owe them something","Moved but quick to minimise it","I rarely experience this so I'm not sure"]},
        {id:"d4",type:"open",q:"What do you need that you have never directly asked for?",ph:"Be honest. Nobody will see this but CELA."},
        {id:"d5",type:"multiselect",q:"Which of these are true for you?",ch:["I feel guilty when I prioritise myself","I absorb the mood of every room I enter","I get sick as soon as someone stops needing me","I have difficulty identifying what I actually want","I am easier on everyone else than on myself","People come to me in crisis but rarely in celebration"]},
        {id:"d6",type:"open",q:"What does your body feel like at the end of a day where you have given a great deal?",ph:"e.g. completely empty, numb, peaceful in a depleted way, physically heavy, like I've been wrung out..."},
        {id:"d7",type:"choice",q:"Your relationship with your own hunger — physical and emotional:",ch:["I eat well and regularly and feel nourished","I forget to eat or deprioritise my own hunger","Meals for others feel more important than meals for myself","I have a complicated relationship with eating","I nourish others through food but rarely myself"]},
        {id:"d8",type:"open",q:"What would change if you gave from fullness rather than from depletion?",ph:"e.g. present instead of functional, something left for myself, stop resenting the people I love most..."},
      ],
      RR: [
        {id:"d1",type:"open",q:"What does a day where you feel truly at your best look like — be specific?",ph:"e.g. early movement, clear thinking, good food, engaged work, real conversation, sleep that fully restores..."},
        {id:"d2",type:"scale",q:"How intentional are you about building on your stability versus simply maintaining it?",mn:"I mostly maintain — not actively building",mx:"I am actively and deliberately building higher"},
        {id:"d3",type:"choice",q:"Where do you feel most stuck despite having the biological foundation to go further?",ch:["Cognitive performance — I know I can think more clearly","Physical — I want more from my body","Relationships — my emotional range feels limited","Career — I am not challenged enough","Creative expression — I haven't given myself permission","Meaning and purpose — something feels unfinished"]},
        {id:"d4",type:"open",q:"What version of yourself do you know is possible but haven't yet given yourself permission to become?",ph:"e.g. more creative, more visible, more rested, more ambitious, more honest about what I actually want..."},
        {id:"d5",type:"multiselect",q:"Which of these are true for you?",ch:["I sometimes feel guilty for being well when others are not","I underestimate how rare my stability actually is","I have been playing safe when I could go further","I confuse stability with satisfaction","I have not defined what optimisation looks like for me","I sometimes wonder if I am missing something"]},
        {id:"d6",type:"open",q:"What challenge have you been avoiding that your biology is actually ready for?",ph:"Comfort is sometimes the risk."},
        {id:"d7",type:"choice",q:"What does longevity mean to you personally?",ch:["Staying mentally sharp — cognitive longevity is everything","Staying physically strong and capable","Being emotionally present for the people I love","Building something that outlasts me","All of these — I think about all of them","I haven't thought deeply about longevity yet"]},
        {id:"d8",type:"open",q:"What would change if you stopped maintaining and started truly building?",ph:"e.g. take the creative risk, stop waiting for permission, build the thing I have been thinking about for years..."},
      ],
      FA: [
        {id:"d1",type:"open",q:"Describe what the fog actually feels like from the inside — not its effects, the experience itself.",ph:"e.g. thinking through wet concrete, a film between me and my thoughts, I can see the idea but cannot reach it..."},
        {id:"d2",type:"scale",q:"How long have you been experiencing this sense of operating below your own ceiling?",mn:"Less than a year",mx:"More than 5 years — I have adapted around it"},
        {id:"d3",type:"choice",q:"When does your mind feel most clear?",ch:["Morning before eating or screens","On holiday after several days of rest","After exercise — briefly","When genuinely challenged and interested","Rarely — I cannot predict it","I cannot remember feeling consistently clear"]},
        {id:"d4",type:"open",q:"What does your thinking feel like on a good day versus a bad day?",ph:"e.g. good: fast, connected, ideas arrive. Bad: slow, can't hold a thought, everything effortful..."},
        {id:"d5",type:"multiselect",q:"Which of these are true for you?",ch:["I lose words mid-sentence sometimes","I read the same sentence multiple times","My memory is noticeably worse than it used to be","I have difficulty making decisions in the fog","I know I am more intelligent than I am currently expressing","People think I'm not paying attention when I am"]},
        {id:"d6",type:"open",q:"What have you built or achieved despite the fog — what does that tell you about what becomes possible when it lifts?",ph:"e.g. I built a company, raised children, created things — through interference. Imagine without it."},
        {id:"d7",type:"choice",q:"Your relationship with screens and stimulation:",ch:["I use screens heavily — they are constant","I reach for stimulation when the fog gets worse","Reducing screens helped me temporarily","Screens seem neutral — they don't affect me much","I try to limit screens but find it harder than expected"]},
        {id:"d8",type:"open",q:"What would change specifically if the fog lifted permanently?",ph:"e.g. finish the book, make the decision I have been deferring, stop doubting myself, finally perform at my actual level..."},
      ],
    };

    const qs = deepQs[archId] || [];
    return W(
      <DeepQuiz
        qs={qs}
        arch={arch}
        name={ans.name||"You"}
        C={C}
        onDone={(deepAns) => {
          setAns(prev => ({...prev, ...deepAns}));
          setScreen("report");
        }}
      />
    );
  }

  if (screen === "report" && arch) {
    const mat = (ans.mat||"").split("—")[0].trim();
    const pat = (ans.pat||"").split("—")[0].trim();
    const gma = ans.gma||"";
    const pl = ans.pat_line||"";
    const gut = ans.gut||"";
    const bs = ans.bsig||"";
    const oy = ans.yr1||"";
    const scent = ans.scent||"";
    const senv = ans.senv||"";
    const music = ans.music||"";
    const voice = ans.voice||"";
    const tried = ans.tried||"";
    const wt = ans.weight||"";

    const Sec = ({label, children, ac}) => (
      <div style={{marginBottom:"52px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"18px"}}>
          <div style={{width:"24px",height:"1px",background:ac||C.amber}}/>
          <span style={{color:ac||C.amber,fontSize:"9px",letterSpacing:"4px"}}>{label}</span>
        </div>
        {children}
      </div>
    );

    const Pp = ({children, col, style={}}) => (
      <p style={{color:col||C.cream,fontSize:"17px",lineHeight:2,fontWeight:300,marginBottom:"16px",...style}}>{children}</p>
    );

    const Qb = ({label, text, note}) => (
      <div style={{borderLeft:"2px solid rgba(200,136,58,0.3)",paddingLeft:"16px",marginBottom:"18px"}}>
        {label&&<p style={{color:C.amber,fontSize:"9px",letterSpacing:"3px",marginBottom:"7px"}}>{label}</p>}
        <p style={{color:C.grey,fontSize:"15px",fontStyle:"italic",lineHeight:1.8}}>"{text}"</p>
        {note&&<p style={{color:C.grey,fontSize:"13px",lineHeight:1.65,marginTop:"8px"}}>{note}</p>}
      </div>
    );

    return W(
      <div style={{minHeight:"100vh"}}>
        {/* HERO */}
        <div style={{padding:"88px 24px 60px",textAlign:"center",borderBottom:`1px solid ${C.line}`,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",width:700,height:700,borderRadius:"50%",background:`radial-gradient(circle,${arch.color}06 0%,transparent 65%)`,left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}/>
          <p style={{color:C.amber,fontSize:"9px",letterSpacing:"7px",marginBottom:"36px",position:"relative"}}>CELA · COMPLETE BIOLOGICAL IDENTITY REPORT</p>
          <div style={{fontSize:"60px",marginBottom:"18px",position:"relative"}}>{arch.symbol}</div>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(40px,9vw,76px)",color:arch.color,lineHeight:0.92,marginBottom:"10px",position:"relative"}}>{arch.name}</h1>
          {expr&&<p style={{color:C.grey,fontSize:"15px",fontStyle:"italic",marginBottom:"14px",position:"relative"}}>— {expr.name} —</p>}
          <div style={{border:`1px solid ${arch.color}`,borderRadius:"2px",padding:"12px 22px",display:"inline-block",marginBottom:"14px",position:"relative",background:`${arch.color}08`}}>
            <p style={{color:arch.color,fontSize:"14px",fontStyle:"italic"}}>{expr?.gift||arch.gift}</p>
          </div>
          <p style={{color:C.dim,fontSize:"12px",letterSpacing:"2px",position:"relative"}}>{name?`Prepared for ${name}`:""}{ans.birth?` · ${ans.birth}`:""}{ans.age?` · Age ${ans.age}`:""}</p>
        </div>

        <div style={{maxWidth:"700px",margin:"0 auto",padding:"64px 24px 80px"}}>

          <Sec label="01 · IDENTITY — WHO YOU ARE" ac={arch.color}>
            <Pp>{name}, you are {arch.name}{expr?` — ${expr.name}`:""}.{" "}{arch.portrait}</Pp>
            <Pp>{arch.gift_exp}</Pp>
            {gut&&<Qb label="IN YOUR OWN WORDS" text={gut} note="Not a complaint. Your biology communicating in the only language it has."/>}
            {voice&&<Qb label="YOUR INNER VOICE" text={voice} note="This voice has a biological source. It is not truth. It is pattern. Understanding its origin is the beginning of choosing differently."/>}
            {bs&&<Qb label="WHAT YOUR BODY KEEPS TELLING YOU" text={bs} note="Your biology's most precise communication. CELA has built everything that follows around it."/>}
          </Sec>

          <Sec label="02 · ROOTS — WHY YOU ARE THIS WAY">
            <Pp>You carry the biological inheritance of {mat||"your maternal line"}{pat&&pat!==mat?` and ${pat}`:""}.{" "}{gma?`Your grandmother's table — ${gma} — was not nostalgia. It was the biological infrastructure your gut microbiome was calibrated for across generations.`:"The food your ancestors ate calibrated your gut microbiome and stress architecture over thousands of years."}</Pp>
            {pl&&<Pp>From your father's line — {pl} — you carry a second inheritance. A different land, food system, stress architecture. You are the meeting point of two distinct ancestral biologies.</Pp>}
            <Pp>{arch.why}</Pp>
            {wt&&<div style={{border:"1px solid rgba(200,136,58,0.15)",borderRadius:"4px",padding:"16px 18px"}}>
              <p style={{color:C.amber,fontSize:"9px",letterSpacing:"3px",marginBottom:"8px"}}>YOUR WEIGHT PATTERN AS BIOLOGICAL DATA</p>
              <Pp col={C.grey} style={{marginBottom:0}}>{wt} — not a moral statement. A metabolic and hormonal signal.</Pp>
            </div>}
          </Sec>

          <Sec label="03 · YOUR BODY RIGHT NOW" ac={C.grey}>
            {arch.patterns.map((p,i)=>(
              <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start",marginBottom:"14px"}}>
                <span style={{color:arch.color,fontSize:"14px",marginTop:"3px",flexShrink:0}}>◦</span>
                <Pp style={{marginBottom:0}}>{p}</Pp>
              </div>
            ))}
            <Pp>These patterns form a conversation — gut driving nervous system, nervous system driving gut, ancestry shaping how both respond. CELA reads the whole picture.</Pp>
          </Sec>

          <Sec label="04 · YOUR SENSES" ac={arch.color}>
            <Pp>Your senses are not aesthetic preferences. They are your nervous system communicating in the most direct language it has.</Pp>
            {[{l:"SCENT",v:arch.scent},{l:"SOUND",v:arch.sound},{l:"TASTE",v:arch.taste}].map(({l,v})=>(
              <div key={l} style={{display:"flex",gap:"12px",borderBottom:`1px solid ${C.line}`,padding:"12px 0"}}>
                <span style={{color:arch.color,fontSize:"9px",letterSpacing:"2px",flexShrink:0,minWidth:"44px",marginTop:"3px"}}>{l}</span>
                <Pp col={C.grey} style={{marginBottom:0,fontSize:"15px"}}>{v}</Pp>
              </div>
            ))}
            {scent&&<Qb label="YOUR PERSONAL SCENT ANCHOR" text={scent} note="Use it deliberately — morning and before sleep. Your limbic system responds before your mind can argue."/>}
            {music&&<Qb label="WHERE MUSIC LANDS IN YOU" text={music} note="This tells CELA which pathway your nervous system uses most to process emotional information."/>}
            {senv&&<Qb label="YOUR IDEAL SENSORY ENVIRONMENT" text={senv} note="This is your nervous system's prescription. Build it deliberately."/>}
          </Sec>

          <Sec label="05 · TRAJECTORY" ac={arch.color}>
            <Pp>{arch.trajectory}</Pp>
            <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
              {[
                {l:"WITHOUT · 3 MONTHS",t:"The pattern deepens quietly.",b:false},
                {l:"WITHOUT · 6 MONTHS",t:"Biological cost moves from background to foreground. Energy, clarity, resilience decline.",b:false},
                {l:"WITHOUT · 12 MONTHS",t:"The body stops asking gently. What was manageable becomes pressing.",b:false},
                {l:"WITH · 30 DAYS",t:"First shifts visible. Something lightens before you can fully explain it.",b:true},
                {l:"WITH · 90 DAYS",t:"Pattern measurably different. People around you notice before you do.",b:true},
                {l:"WITH · 12 MONTHS",t:oy?`You want: "${oy}." This is biologically achievable. CELA shows you exactly how.`:"The version of yourself your biology is capable of becomes your daily baseline.",b:true},
              ].map(({l,t,b})=>(
                <div key={l} style={{display:"flex",gap:"12px"}}>
                  <div style={{width:"2px",background:b?arch.color:"rgba(200,136,58,0.15)",borderRadius:"2px",flexShrink:0,minHeight:"36px"}}/>
                  <div>
                    <p style={{color:b?arch.color:C.dim,fontSize:"9px",letterSpacing:"3px",marginBottom:"4px"}}>{l}</p>
                    <Pp col={b?C.cream:C.grey} style={{marginBottom:0}}>{t}</Pp>
                  </div>
                </div>
              ))}
            </div>
          </Sec>

          <Sec label="06 · BECOMING — YOUR COMPLETE PROTOCOL">
            {tried&&<Qb label="WHAT YOU'VE ALREADY TRIED" text={tried} note="The things that didn't work are information. They tell CELA what your biology actually needs versus what conventional wellness prescribed."/>}
            {arch.solutions.map((s,i)=>(
              <div key={i} style={{borderBottom:`1px solid ${C.line}`,padding:"16px 0",display:"flex",gap:"14px"}}>
                <span style={{color:arch.color,fontSize:"14px",fontWeight:600,flexShrink:0}}>{i+1}.</span>
                <Pp style={{marginBottom:0}}>{s}</Pp>
              </div>
            ))}
            {[
              {t:"Scent protocol daily",d:`${arch.scent}${scent?` Your anchor: "${scent}" — use morning and before sleep.`:""}`},
              {t:"Sound protocol",d:arch.sound},
              {t:"Taste protocol",d:arch.taste},
              {t:"Movement",d:"Movement that creates parasympathetic activation for your nervous system type — not additional load. The specific kind matters."},
              {t:"Environmental design",d:senv?`"${senv}" — your nervous system's prescription. Build it deliberately.`:"Design your environment for your nervous system — lighting, sound, texture, temperature."},
            ].map(({t,d})=>(
              <div key={t} style={{borderBottom:`1px solid ${C.line}`,padding:"14px 0",display:"flex",gap:"14px"}}>
                <span style={{color:arch.color,fontSize:"14px",flexShrink:0,marginTop:"2px"}}>◦</span>
                <div>
                  <p style={{color:C.cream,fontSize:"14px",fontWeight:600,marginBottom:"5px"}}>{t}</p>
                  <Pp col={C.grey} style={{marginBottom:0,fontSize:"14px"}}>{d}</Pp>
                </div>
              </div>
            ))}
          </Sec>

          {/* LETTER */}
          <div style={{borderTop:`1px solid ${C.line}`,paddingTop:"52px",marginBottom:"56px"}}>
            <p style={{color:C.amber,fontSize:"9px",letterSpacing:"4px",marginBottom:"32px"}}>07 · YOUR BIOLOGICAL LETTER</p>
            <div style={{borderLeft:`2px solid ${arch.color}`,paddingLeft:"22px"}}>
              <Pp style={{fontStyle:"italic",fontSize:"18px"}}>{name},</Pp>
              <Pp>You answered fifty questions honestly. You described your gut, your mother, your grandmother's kitchen, the voice that runs underneath everything, what your body keeps telling you. You went further into yourself than most systems ever ask you to go. That is not nothing.</Pp>
              {bs&&<Pp>Your body has been saying "{bs}." You now have a biological explanation for why — and a specific path. The reason is not weakness. It is biology. And biology, given the right conditions, changes faster than you expect.</Pp>}
              {gma&&<Pp>Your grandmother's table — {gma} — was not just memory. It was the food your gut was designed to receive. That knowledge did not disappear. It is encoded in your biology, waiting for you to return toward it.</Pp>}
              {scent&&<Pp>The scent that brings you back is "{scent}." That is your nervous system telling you what safety smells like. Use it deliberately.</Pp>}
              {voice&&<Pp>The voice that tells you "{voice}" has a biological source. It is not truth. It is pattern. Knowing where it comes from is the beginning of choosing what comes next.</Pp>}
              {oy&&<Pp>You want, in one year, to {oy.toLowerCase()}. This is not a wish. It is a biological direction. And biology, given the right inputs, moves toward it reliably.</Pp>}
              <Pp style={{fontStyle:"italic"}}>You are {arch.name}{expr?` — ${expr.name}`:""}.{" "}{expr?.gift||arch.gift} You have always been this. Now you know why. And knowing why changes everything that comes next.</Pp>
              <p style={{color:C.grey,fontSize:"16px",fontStyle:"italic"}}>CELA</p>
            </div>
          </div>

          {/* SIGNATURE */}
          <div style={{padding:"24px",background:"rgba(200,136,58,0.04)",border:"1px solid rgba(200,136,58,0.12)",borderRadius:"4px",marginBottom:"56px"}}>
            <p style={{color:C.amber,fontSize:"9px",letterSpacing:"4px",marginBottom:"16px"}}>YOUR BIOLOGICAL SIGNATURE</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:"8px"}}>
              {arch.patterns.map((p,i)=>(
                <span key={i} style={{border:`1px solid ${arch.color}`,borderRadius:"2px",padding:"6px 12px",color:arch.color,fontSize:"11px",letterSpacing:"1px"}}>{p.split("—")[0].trim()}</span>
              ))}
            </div>
          </div>

          {/* NEXT MODULES */}
          <div style={{textAlign:"center",borderTop:`1px solid ${C.line}`,paddingTop:"52px"}}>
            <p style={{color:arch.color,fontSize:"10px",letterSpacing:"4px",marginBottom:"10px"}}>THIS IS THE BEGINNING</p>
            <h3 style={{color:C.cream,fontSize:"20px",fontWeight:300,fontStyle:"italic",marginBottom:"12px"}}>Your gut identity is the foundation.</h3>
            <p style={{color:C.grey,fontSize:"15px",lineHeight:1.8,marginBottom:"32px",maxWidth:"460px",margin:"0 auto 32px"}}>Every other layer — psychology, relationships, sexuality, finances, creative mind, cognitive longevity — can now be read through the same depth.</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",maxWidth:"460px",margin:"0 auto"}}>
              {["Psychological Identity · $19","Nervous System Identity · $19","Hormonal Identity · $19","Relationship Identity · $19","Sexual Identity · $19","Financial Identity · $19","Career Identity · $19","Mind Longevity · $29"].map(m=>(
                <div key={m} style={{border:"1px solid rgba(200,136,58,0.14)",borderRadius:"3px",padding:"11px 14px",textAlign:"left"}}>
                  <p style={{color:C.grey,fontSize:"12px",lineHeight:1.4}}>{m}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return W(
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}>
      <p style={{color:C.amber,fontSize:"11px",letterSpacing:"4px"}}>Loading...</p>
    </div>
  );
}

// Deep questions appended after initial file
