window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ TOPICS 1–6 ============ */
POLI.topics.push(
{
id:"social-justice", n:1, date:"Sept. 10", icon:"⚖️",
title:"Social Justice — Hindi Lang Para sa Mahirap",
sub:"'Yung favorite trap ng examiner: akala mo pro-poor dapat ang sagot, pero ang tama ay APPLY THE LAW AS WRITTEN.",
rules:[
 {t:"Social justice provisions are NOT self-executing", c:["Calalang v. Williams"], 
  rule:"Art. II, Secs. 9 & 10 command the State to promote social justice / a just and dynamic social order — pero these are NOT self-executing. You cannot draw substantive rights directly from them. Kailangan ng implementing legislation.",
  xpn:["Kaya kahit i-invoke mo ang social justice sa korte para mag-nullify ng isang police power measure, hindi uubra kung valid naman ang measure (Calalang)."],
  aid:"Mnemonics: <span class='k'>“SOCIAL JUSTICE = PROMISE, HINDI PA RIGHT.”</span> Non-self-executing = needs a law. Parang GCash na may balance pero 'di pa verified — hindi mo pa magagamit.",
  verb:"“These are not self-executing provisions. You cannot draw from them directly substantive rights. There would still need to be in place implementing legislation.”"},

 {t:"Social justice is for ALL — pati mayaman at employer", c:["Calalang v. Williams"],
  rule:"Social justice is NOT just for the poor. Employers and capitalists are also entitled to it. If the employer did nothing wrong, do not punish him just because he is the employer — apply the law.",
  xpn:["LEAN toward labor/employee/poor ONLY if the law is AMBIGUOUS. If the law is clear, they stand on equal footing."],
  aid:"<span class='k'>“CLEAR LAW = NO FAVOR. MALABO = LEAN SA MASA.”</span> Kaya nga sabi ni Magsaysay: “Those who have less in life must have more in law” — pero 'yan ay sa implementation, hindi sa pagbaluktot ng clear text.",
  verb:"“Those who have less in life must have more in law.”"},

 {t:"The classic Laurel definition + Calalang facts", c:["Calalang v. Williams"],
  rule:"Caritelas were banned from Avenida Rizal and relegated to side streets (danger to commuters). Cocheros lost livelihood and invoked social justice. SC UPHELD the ordinance — valid police power: lawful purpose + lawful means.",
  xpn:["Hindi kailangang i-recite ang Laurel definition sa exam (sabi mismo ni Atty.)."],
  aid:"<span class='k'>“CARITELA = TALO.”</span> Nasagasaan ng motor → nasagasaan din ang social justice argument. Police power wins kapag lawful purpose + lawful means.",
  verb:"“Social justice is neither despotism, nor communism, nor atomism, nor anarchy, but the humanization of laws and the equalization of social and economic forces by the State so that justice in its rational and objectively secular conception may at least be approximated.”"}
]},

{
id:"state", n:2, date:"Sept. 10", icon:"🌍",
title:"Elements of a State — People, Territory, Government, Sovereignty",
sub:"Apat na elemento lang 'yan, pero ang daming tanong. 'Yung trick: kung kumpleto ang apat, STATE na — at kapag state na, delikado para sa national unity.",
rules:[
 {t:"The four elements (Montevideo Convention, Sec. 1)", 
  rule:"A state is (1) a community of persons, (2) permanently occupying a fixed territory, (3) possessed of a government organized for political ends, (4) to which the great body of inhabitants render habitual obedience. Equivalent sa Montevideo: people, territory, government, capacity to enter into relations with other states.",
  xpn:["Territory must be defined with PRECISION — to avoid conflicts."],
  aid:"<span class='k'>“PTGS”</span> — <b>P</b>eople, <b>T</b>erritory, <b>G</b>overnment, <b>S</b>overeignty (external manifestation = capacity to contract with other states).",
  verb:"A state is “a community of persons, permanently occupying a fixed territory, possessed of a government organized for political ends, to which the great body of inhabitants render habitual obedience.”"},

 {t:"No fixed number / no fixed area required", 
  rule:"Walang required na population count (Gabon 2M vs China 2B, both states). No fixed area either — “big enough to sustain itself, small enough to be easily administered and defended.”",
  xpn:["Vatican special case: population can be theorized to include all Catholics; territory = anywhere there is a church (Holy See v. Del Rosario — international personality is accorded to the Holy See)."],
  aid:"<span class='k'>“VATICAN EXCEPTION”</span> — Holy See has international personality kahit few acres lang at walang procreation ang mga pari. 😅",
  verb:"“There is no specification as to the area to qualify an entity into a state.”"},

 {t:"Province of North Cotabato v. GRP — MOA-AD and the BJE", c:["Province of North Cotabato v. GRP","Province of Sulu v. Medialdea","Ali v. COMELEC"],
  rule:"The draft MOA-AD would have created the Bangsamoro Juridical Entity (BJE) with ALL FOUR elements: (1) people (datu, sultan, descendants), (2) territory (terrestrial domain, 12nm territorial sea, internal waters), (3) government (enhancement of the existing ARMM), (4) capacity to contract with other states (85% revenue share). SC: it would create an ASSOCIATIVE relationship → paves the way to SECESSION → UNCONSTITUTIONAL.",
  xpn:["Note the constitutional anchors used: Art. II, Sec. 22 (IP rights must be within the concept of NATIONAL UNITY AND DEVELOPMENT); Art. X on local autonomy."],
  xxpn:["Province of Sulu v. Medialdea: the present BARMM is DIFFERENT — the relationship is ASYMMETRIC, walang associative relationship, walang transfer of sovereignty (security, defense, citizenship, foreign affairs stay with the Republic)."],
  aid:"<span class='k'>“BJE = BREAK-UP JUST EVENTUALLY.”</span> Kumpleto ang 4 elements → state na siya → associative relationship → secession. Kaya bagsak. BARMM naman = asymmetric, safe.",
  verb:"History tells us that these associative relationships essentially pave the way for the eventual secession from the Republic."},

 {t:"Self-determination: internal vs external", 
  rule:"Internal self-determination = AUTONOMY (what autonomous regions may exercise). External self-determination = INDEPENDENCE (unconstitutional if granted to an AR).",
  xpn:["Tandaan: the AR is entitled to internal only. The MOA-AD would have paved the way for external → void."],
  aid:"<span class='k'>“INTERNAL = INSIDE (autonomy). EXTERNAL = EXIT (independence).”</span>",
  verb:"The right to self-determination is basically the competence of any state entity to determine its economic, political, social development."}
]},

{
id:"territory", n:3, date:"Sept. 22", icon:"🗺️",
title:"National Territory, UNCLOS & Sabah",
sub:"'Yung pinaka-technical na topic. Pero may 5 components lang ang land territory at 1 formula para sa maritime zones. Chill.",
rules:[
 {t:"Art. I, Sec. 1 + the archipelagic doctrine (internal vs archipelagic waters)", 
  rule:"National territory = the Philippine archipelago, all islands and waters embraced, plus all other territories over which we have sovereignty or jurisdiction (terrestrial, fluvial, aerial, territorial sea, seabed, subsoil, insular shelves, submarine areas). ARCHIPELAGIC DOCTRINE: waters around, between and connecting the islands, regardless of breadth and dimensions, form part of the INTERNAL WATERS.",
  xpn:["Art. XII, Sec. 2(2) calls the SAME waters “archipelagic waters.” Per Magallona, walang difference: parehong waters landward of the baselines, and we exercise BOTH sovereignty and jurisdiction."],
  aid:"<span class='k'>“INTERNAL = ARCHIPELAGIC = LANDWARD OF BASELINE.”</span> Tatlong pangalan, isang dagat. Parang stage name lang. 🎤",
  verb:"“The waters around, between, and connecting the islands of the archipelago, regardless of their breadth and dimensions, form part of the internal waters of the Philippines.”"},

 {t:"How baselines are fixed + the maritime zones", 
  rule:"Fix the OUTERMOST points of the archipelago, connect by straight baselines. From baseline outward: (1) 12nm = TERRITORIAL SEA (sovereignty + jurisdiction); (2) 24nm = CONTIGUOUS ZONE (jurisdiction only — customs, fiscal, immigration, sanitary; bar question: pwede bang isama ang environmental offenses?); (3) 200nm = EEZ (sovereign rights to explore, develop, exploit); (4) CONTINENTAL SHELF — bottom surface to 200nm or to 350nm depending on configuration.",
  xpn:["UNCLOS actually EXPANDED our maritime territory: baselines may now run up to 100nm each, provided 3% of total baselines may extend to 125nm."],
  aid:"<span class='k'>“12 – 24 – 200”</span> = TERRITORIAL <b>SEA</b>, CONTIGUOUS, <b>EEZ</b>. Or: “Sea, Stopper, Sea-zone.” Contiguous zone = pulis lang (enforce), hindi may-ari.",
  verb:"Our maritime jurisdiction, the extent of our maritime jurisdiction, is to be determined from the baselines."},

 {t:"UNCLOS does NOT acquire or lose territory", c:["Magallona v. Ermita"],
  rule:"UNCLOS is merely a formalization of generally accepted principles of international law on maritime rights. It only prescribes the length and contour of baselines and the water-to-land ratio. It has NOTHING to do with acquisition or loss of territory.",
  xpn:["Modes of ACQUIRING territory: discovery, occupation, prescription, cession, accretion, subjugation, completed with annexation. Modes of LOSING: cession, abandonment, dereliction, prescription, erosion, natural causes, subjugation."],
  xxpn:["Even non-signatories are bound (Arigo v. Swift) — UNCLOS is a formalization of generally accepted principles of international law."],
  aid:"<span class='k'>“DOPCASA”</span> for acquisition (Discovery, Occupation, Prescription, Cession, Accretion, Subjugation, Annexation). <span class='k'>“CAD-PENS”</span> for loss (Cession, Abandonment, Dereliction, Prescription, Erosion, Natural causes, Subjugation).",
  verb:"“The UNCLOS has nothing to do with either the acquisition or the loss by states of territory.”"},

 {t:"Five components of our terrestrial domain", 
  rule:"(1) Treaty of Paris (1898); (2) the 1900 amendment adding Cagayan, Sulu, Sibutu; (3) the 1930 US–Great Britain treaty adding Turtle & Mangsee Islands; (4) the ordinance appended to the 1935 Constitution adding Batanes; (5) “those belonging to the Philippines by historic right or legal title.”",
  xpn:["The phrase “by historic right or legal title” was in the 1973 Constitution but was DELETED in 1987 — the 1986 Constitutional Commission resolved that the deletion is NOT an abandonment of the Sabah claim."],
  aid:"<span class='k'>“PARIS – AMEND – BRITAIN – BATANES – HISTORIC.”</span> 5 fingers ng kamay, 'yung pang-lima ang Sabah finger. 🖐️",
  verb:"“Those belonging to the Philippines by historic right or legal title.”"},

 {t:"The Sabah claim survives", c:["Magallona v. Ermita"],
  rule:"Sabah was owned by a Filipino (by historic right), leased to a British company, later subrogated by Malaysia. The owner ceded Sabah to the Philippines in the 1960s; Congress passed two RAs asserting sovereignty. Those two RAs have NEVER been repealed, and RA 9522 (the law challenged in Magallona) makes no reference to Sabah.",
  xpn:["Petitioners' claim that RA 9522 abandoned Sabah: REJECTED."],
  aid:"<span class='k'>“SABAH = NEVER LET GO.”</span> Two laws never repealed = claim lives. Deletion of the phrase ≠ abandonment.",
  verb:"Those two Republic Acts wherein we affirmed our sovereignty over Sabah, they have not been repealed at all, in any manner."},

 {t:"Regime of islands, passage of foreign vessels, and the political question", c:["Magallona v. Ermita"],
  rule:"RA 9522 constituted our regime of islands (Art. 48 UNCLOS) — once established, we continue to exercise sovereignty and jurisdiction over them, including contested ones. As to foreign vessels: passage rights are governed by FIXED principles of international law (innocent passage, freedom of navigation, distress), not by UNCLOS. The wisdom of ratifying the treaty and of passing RA 9522 is a POLITICAL QUESTION.",
  xpn:["“Each time we enter into a treaty, we necessarily shed off a portion of our sovereignty” — that alone does not make it unconstitutional."],
  aid:"<span class='k'>“3 FIXED PASSAGES”</span> — Innocent passage, Freedom of navigation, Arrival at distress. Hindi 'yan binigay ng UNCLOS, 'yan ay pre-existing law.",
  verb:"“The wisdom as to its execution or promulgation of the challenged law cannot be the subject of judicial review.”"},

 {t:"Arigo v. Swift — writ of kalikasan vs. a foreign state", c:["Arigo v. Swift"],
  rule:"A US naval vessel damaged Tubbataha. Petitioners sued; the US invoked immunity, allegedly waived under the VFA. SC: the VFA waiver covers CRIMINAL jurisdiction only — it is not consent to be sued for a writ of kalikasan. Case became moot because the US paid anyway.",
  xpn:["But the substantive basis for liability is still UNCLOS — which binds even non-signatories like the US."],
  aid:"<span class='k'>“VFA WAIVER = CRIMINAL ONLY.”</span> Hindi ka pwedeng mag-writ of kalikasan laban kay Uncle Sam basta-basta.",
  verb:"That is a waiver only as to criminal jurisdiction. Certainly, it should not constitute or be considered as consent to be sued with regard to other actions."}
]},

{
id:"government", n:4, date:"Sept. 22", icon:"🏛️",
title:"Government, Sovereignty & Belligerent Occupation",
sub:"Dito papasok si parens patriae, de jure vs de facto, at ang favorite: anong nangyayari sa mga batas noong Japanese occupation.",
rules:[
 {t:"Government = agency of the State; constituent vs ministrant functions", 
  rule:"Government is the agency through which the State's will is formulated, expressed and realized. Acting within authority = perfect agent; exceeding = ULTRA VIRES. CONSTITUENT functions = the very bonds of society, OBLIGATORY (peace and order, family/person/property relations, dispensing justice, diplomatic ties). MINISTRANT = optional (proprietary pursuits).",
  xpn:["The traditional distinction has been BLURRED by the 1987 Constitution because some traditionally ministrant functions are now public and obligatory — e.g., professional organizations."],
  aid:"<span class='k'>“CONSTITUENT = CORE (required). MINISTRANT = MERYENDA (optional).”</span> Pero ngayon blurred na — 'yung dating sideline, required na.",
  verb:"Government is the agency of the state through which its will is formulated, expressed, and realized."},

 {t:"Direct state action", 
  rule:"If the government PERSISTS in its excesses, it may result in direct state action — replacement of the government (e.g., ouster of the dictator, replacement by the Aquino government).",
  aid:"<span class='k'>“PERSISTENT ULTRA VIRES = PEOPLE POWER.”</span>",
  verb:"Direct state action basically would entail a replacement of government."},

 {t:"Parens patriae — guardian of the welfare of the people", c:["Gov't of the Phil. Islands v. El Monte de Piedad","Cabanas v. Pilapil","Spark v. Quezon City","Soriano v. MTRCB"],
  rule:"The State acts as guardian of the welfare of the people — and this can even OVERRIDE fixed legal principles: (1) El Monte de Piedad: government escheated UNSPENT disaster donations even if it was not a proper party; (2) Cabanas: court set aside the insurance rule “the insured's word is law” and gave the funds to the natural mother, not the designated trustee-uncle.",
  xpn:["Used to UPHOLD: curfew ordinances (Spark v. QC — welfare of the youth); senior citizen/PWD discounts; MTRCB suspension of a prime-time religious program with bad words (Soriano)."],
  aid:"<span class='k'>“PARENS PATRIAE = POGI ANG STATE, PAPEL ANG BATAS.”</span> Four uses: Escheat, Mother, Curfew, MTRCB. <span class='k'>E-M-C-M</span>.",
  verb:"Guardian of the welfare of the people."},

 {t:"De jure vs de facto governments", 
  rule:"DE JURE = has TITLE but not possession of authority. DE FACTO = defective or no title but ACTUALLY in possession of power. But a government, to be truly a government, must have BOTH authority and possession = LEGITIMATE government.",
  xpn:["Three classes of de facto government: (1) by revolution (Cromwell), (2) by secession, (3) by belligerent occupation = government of paramount force."],
  aid:"<span class='k'>“DE JURE = MAY PAPEL. DE FACTO = MAY BARIL.”</span> Legitimate = may papel AT may baril.",
  verb:"De jure is one which has title but does not have possession of authority, while de facto is one which has defective title or no title but is actually in possession of power."},

 {t:"Sovereignty: characteristics; legal vs political sovereign", 
  rule:"Sovereignty = supreme and uncontrollable power inherent in a state by which it is governed = the competence to MAKE the law. Characteristics: permanent, exclusive, comprehensive, absolute, indivisible, imprescriptible, inalienable. LEGAL sovereign = Congress (makes the law). POLITICAL sovereign = the people (Art. II, Sec. 1).",
  xpn:["Because sovereignty is PERMANENT, technically we remained sovereign even under Spain, the US and Japan — what was lost was only the EXERCISE of sovereignty."],
  xxpn:["External sovereignty = INDEPENDENCE. Internal sovereignty = right to self-determination."],
  aid:"<span class='k'>“PE-CA-I-I-I-P”</span> — Permanent, Exclusive, Comprehensive, Absolute, Indivisible, Imprescriptible, Inalienable. <span class='k'>Legal = Congress. Political = People. (L-C, P-P)</span>",
  verb:"Sovereignty is the supreme and uncontrollable power inherent in a state by which that state is governed."},

 {t:"Belligerent occupation: political vs non-political laws", c:["Laurel v. Misa"],
  rule:"POLITICAL laws (Constitution, election laws) of the occupied state are SUSPENDED during occupation. NON-POLITICAL laws (civil code, RPC, code of commerce, utilities) REMAIN effective unless changed by the occupant; changes are valid and survive the occupation, especially if vested rights arose (e.g., taxes paid to the occupying forces cannot be reassessed).",
  xpn:["THE EXCEPTION: TREASON remains effective even if political — per Laurel v. Misa, because “it is at no other point in a citizen's life when his allegiance is more required than during a state of war or military occupation.”"],
  xxpn:["Judicial decisions: political ones lose efficacy upon termination of occupation; non-political ones (e.g., a sum of money judgment) remain valid and enforceable."],
  aid:"<span class='k'>“POLITICAL = PAUSE. NON-POLITICAL = PLAY. TREASON = TRAYDOR, TULOY PA RIN.”</span>",
  verb:"“Even if treason were a political law, it remains effective during a belligerent occupation... because it is at no other point in a citizen's life when his allegiance is more required than during a state of war or a state of military occupation.”"},

 {t:"Jus postliminium (jus postliminii)", 
  rule:"Upon TERMINATION of belligerent occupation, the political laws of the occupied State are AUTOMATICALLY reinstated. No formal announcement or act is needed — restoration operates automatically by operation of jus postliminium.",
  xpn:["Non-political changes (and vested rights) made during occupation survive — that's the difference."],
  aid:"<span class='k'>“POST-LIMINIUM = AUTO-RESTORE.”</span> Parang Ctrl+Z na automatic kapag natapos ang occupation.",
  verb:"The restoration takes effect automatically by operation of the principle of jus postliminium."}
]},

{
id:"immunity", n:5, date:"Sept. 20 & 22", icon:"🛡️",
title:"State Immunity from Suit",
sub:"PINAKA-madaling i-spot kapag may PERA. Ang tanong: kailangan ba ng further affirmative act ng State? Kung oo, immunity ang kalaban mo.",
rules:[
 {t:"The rule and the four rationales", 
  rule:"Art. XVI, Sec. 3: “The State may not be sued without its consent.” Reasons: (1) the State is infallible/incapable of error; (2) suing it impairs the dignity of the State; (3) practical — it would distract the State from sovereign functions; (4) Holmes: the State is the source of law and of rights, so how can a citizen sue the source?",
  xpn:["Conversely, the same provision means the State MAY be sued WITH its consent. Consent is everything."],
  aid:"<span class='k'>“DIPS”</span> — Dignity, Infallibility, Practicability, Source-of-law. Or “DI-PA-SO”. 😄",
  verb:"“The State may not be sued without its consent.” (Art. XVI, Sec. 3)"},

 {t:"Acts jure imperii vs jure gestionis (foreign states)", 
  rule:"JURE IMPERII = sovereign/governmental acts → NO suit without prior consent. JURE GESTIONIS = proprietary/commercial acts → the contract itself is consent, suable. Germany leasing a building to establish its EMBASSY = jure imperii (sovereign objective) → prior consent needed; subleasing segments to Jollibee/McDonald's/Burger King = jure gestionis → implied consent.",
  xpn:["THE ONLY EXCEPTION: JUST COMPENSATION in eminent domain. This is the only act jure imperii where the State may be sued WITHOUT prior consent — to avoid injustice to the property owner."],
  aid:"<span class='k'>“IMPERII = INDI (immune). GESTIONIS = GO (suable).”</span> At ang <span class='k'>one exception: EXPRO = PWEDE WITHOUT CONSENT</span> — dahil 'di mo pwedeng nakawin ang lupa ng tao.",
  verb:"That is the only exception: the only act jure imperii which may allow suits without the need for prior consent of the State."},

 {t:"Who certifies immunity? Only the Secretary of Foreign Affairs", c:["Swiss Legation v. NLRC","China National Machinery v. Santa Maria","Holy See v. Del Rosario","WHO v. Aquino"],
  rule:"For foreign states and their agents, immunity is a QUESTION OF EVIDENCE. Only the SECRETARY OF FOREIGN AFFAIRS may certify that a foreign entity is entitled to immunity. The Solicitor General and the Government Corporate Counsel cannot. The DFA certification is generally conclusive (political question), BUT the Court is NOT precluded from inquiring into its intrinsic validity.",
  xpn:["China Corporation case: Chinese corporation with MOA with North Rail — held to be here in a PRIVATE capacity, not a sovereign agent → no immunity, despite certifications by the SG and Gov't Corporate Counsel."],
  aid:"<span class='k'>“ONLY ONE MOUTH: SFA.”</span> Hindi SG. Hindi GCO. Hindi ambassador. Secretary of Foreign Affairs lang. At hindi rin final — pwede pa rin i-scrutinize ng SC ang validity.",
  verb:"“It is only the Secretary of Foreign Affairs who can certify as to the availability of the claim of sovereign immunity as may be claimed by any state or agent of a foreign state.”"},

 {t:"Suits of citizens against the State: THE MONEY FORMULA", c:["Santiago v. Republic","Garcia v. Chief of Staff","Ruiz v. Cabahug"],
  rule:"You can usually sue a State AGENT (LGU that intrudes on property, Registry of Deeds for cancellation of title, DPWH for revocation of donation) — state immunity is irrelevant. But if there is a MONEY CLAIM, ask: does satisfying the judgment require a FURTHER AFFIRMATIVE ACT by the State (= appropriations)? If YES → it is really a suit against the State → PRIOR CONSENT NEEDED. If Congress already appropriated the funds and the agent simply refuses to pay → suit against the AGENT only.",
  xpn:["Garcia v. Chief of Staff: injured military trainee sued the Chief of Staff. Walang appropriation for damages → further affirmative act needed → suit against the State → consent required.", "Ruiz v. Cabahug: architect of the Veterans Hospital wasn't paid, but the funds were already appropriated → Secretary could have paid → NO prior consent needed."],
  aid:"<span class='k'>“MONEY + NO FUNDS = STATE. MONEY + MAY FUNDS = AGENT.”</span> Tanungin mo lang: kung manalo siya, saan kukunin ang pambayad? Kung kailangan pa ng Congress, State 'yan.",
  verb:"If the money claim would require further affirmative act on the part of the State, then it is a suit against the State, for which prior consent is necessary."},

 {t:"Suits against government agencies: incorporated vs unincorporated", 
  rule:"INCORPORATED (created by special law/charter: GSIS, SSS, SBMA, BCDA) → look at the CHARTER. If the charter says it can sue and be sued, it may be sued. UNINCORPORATED (created under general law, e.g., Admin Code: BOC, CSC, Bureau of Printing) → DETERMINE THE PRIMARY FUNCTION. Primarily governmental = immune; primarily proprietary = suable.",
  xpn:["DUAL-FUNCTION TRAP (Bar 2013): BOC is primarily governmental. Even if sued for a PROPRIETARY act (e.g., arrastre contract services), it remains immune, because its PRIMARY function is governmental. Needs consent pa rin."],
  aid:"<span class='k'>“INCORPORATED = TINGIN SA CHARTER. UNINCORPORATED = TINGIN SA PRIMARY FUNCTION.”</span> At 'yung dual function: <span class='k'>PRIMARY PA RIN ANG BOSS</span> — proprietary act, pero governmental ang primary = immune pa rin.",
  verb:"Given an unincorporated government agency with dual functions, what is the rule? Determine its primary function."},

 {t:"Express consent through GENERAL law: CA 327 and COA's primary jurisdiction", c:["National Electrification v. Morales","Taisei Shimizu v. COA","Euro-Med v. Province of Batangas"],
  rule:"CA 327: money claims against the State must be pursued before COA — this is PRIMARY JURISDICTION, which excludes other courts. Primary jurisdiction CANNOT be waived or estopped (Euro-Med: participating in trial does not estop the LGU). A judgment against the State cannot be immediately executed; it must first be referred to COA.",
  xpn:["TAISEI clarified COA's authority: COA's PRIMARY jurisdiction covers ONLY (a) LIQUIDATED claims and (b) QUANTUM MERUIT. All other claims → go to COURT."],
  xxpn:["When a judgment is referred to COA, COA can only answer TWO things: (1) Are there appropriations? (2) Was the disbursement procedure followed? COA CANNOT reverse the court's findings of fact or law."],
  aid:"<span class='k'>“COA = 2 L'S + 2 QUESTIONS”</span> — Liquidated, at Quantum Meruit (L lang din 😅). Tapos 2 tanong lang: MAY PERA BA? TAMA BA ANG PROCEDURE? Wala nang iba.",
  verb:"“Claims against the state that do not involve liquidated damages or quantum meruit matters — go to court.”"},

 {t:"Express consent through SPECIAL law", c:["Meritt v. Government of the PH Islands"],
  rule:"A special law may allow a specific suit (e.g., Congress passed a law allowing the motorcycle rider hit near PGH to sue the government). WAIVER of immunity must be EXPRESS — a lawyer cannot just manifest a waiver for the State.",
  aid:"<span class='k'>“WAIVER = WRITTEN, WILLING, WALANG PAKIKIALAM.”</span> Hindi pwedeng verbal. Hindi pwedeng implied ng abogado.",
  verb:"Waiver can only be expressed — general law or special law."},

 {t:"Implied consent: complaint (counterclaim) and contract", c:["USA v. Ruiz","USA v. Guinto"],
  rule:"(1) COMPLAINT: if the State sues you, you may counterclaim — filing the complaint is implied consent to the counterclaim. (2) CONTRACT: traditionally the State “descends to the level of an ordinary mortal,” but you must still test the contract's NATURE. Implied consent arises ONLY from JURE GESTIONIS contracts.",
  xpn:["USA v. Ruiz: repair of wards in Subic — still governmental (maintaining a naval base) → no implied consent.", "USA v. Guinto: maintenance of military installations = jure imperii, BUT restaurants and hotel contracts on the first floor = jure gestionis → implied consent as to those."],
  aid:"<span class='k'>“CONTRACT? CHECK CHARACTER FIRST.”</span> Walang automatic consent. At 'yung <span class='k'>EMINENT DOMAIN lang ang imperii na pwedeng kasuhan without consent</span>.",
  verb:"We still have to determine the character and nature of the contract. Implied consent arises only from jure gestionis contracts."},

 {t:"Suability vs. liability — huwag pagulungin", c:["Meritt v. Government of the PH Islands"],
  rule:"SUABILITY is not LIABILITY. Consent to be sued merely opens the door; the plaintiff must still prove liability by evidence. In Meritt, there was express consent (special law), but the State was NOT liable — because under the Civil Code's tort provision, municipal liability arises only if the agent is a SPECIAL agent; the ambulance driver was a regular driver.",
  xpn:["Consent is necessary BOTH for the suit AND for execution/enforcement. No money may be paid out of the Treasury except by appropriation (fiscal order) — otherwise fiscal chaos."],
  aid:"<span class='k'>“SUABLE ≠ SORRY.”</span> Pinapasok ka lang sa pinto, pero kailangan mo pa ring patunayan ang kaso. At para mabayaran: <span class='k'>APPROPRIATION + COA</span>.",
  verb:"There is no admission of liability just because there is consent. Suit is merely allowed, and you can present evidence."}
]},

{
id:"separation", n:6, date:"Oct. 20", icon:"🧩",
title:"Separation of Powers, Checks & Balances",
sub:"Hindi ito 'yung “bawal makialam” lang. Ang totoong tema: BLENDING of powers at kung sino ang pwedeng gumawa ng rules ng procedure.",
rules:[
 {t:"Each branch is co-equal; the Court is only the FINAL interpreter", c:["Fortun v. Arroyo","Angara v. Electoral Commission"],
  rule:"To each branch pertain specific powers which may not be intruded upon. The Judiciary is the final interpreter and arbiter of the law — but the Executive and Legislature also interpret laws. When the Court nullifies acts of the two other branches, it does NOT assert superiority; it AFFIRMS THE SUPREMACY OF THE CONSTITUTION.",
  xpn:["Making a law is not complete without presentment to the President and his action. Martial law / suspension of the privilege is not a unilateral presidential power — it is completed only upon automatic review by Congress."],
  aid:"<span class='k'>“NULLIFY = NOT SUPERIOR, JUST SUPREME.”</span> Ang Constitution ang boss, hindi ang SC.",
  verb:"It does not thereby assert its superiority. Rather, it affirms the supremacy of the Constitution."},

 {t:"Political question doctrine & GADALEJ", 
  rule:"The political question doctrine is rooted in separation of powers. The Court can only nullify for GRAVE ABUSE OF DISCRETION — despotic, capricious, whimsical. A mere error of judgment in the exercise of discretion is NOT reviewable.",
  xpn:["CLC criticism: when the Court disagrees with a ruling, it conveniently labels it GADALEJ. If Congress merely followed precedent, how can that be grave abuse? (Spoiled brat v. HOR) Na-trap siya: “Constitution is whatever the Supreme Court says it is.”"],
  aid:"<span class='k'>“DISCRETION = PWEDE KANG MALI, OK LANG. GADALEJ = MALI NA NGA, WALANG HIYA PA.”</span>",
  verb:"Its authority is only limited to grave abuse of discretion. It must be despotic, capricious, whimsical."},

 {t:"Blending of powers: checks and balances (the budget cycle)", 
  rule:"The powers are NOT strictly separated — they are blended. Illustrations: the budget starts with the Executive (Art. VII, Sec. 22), goes to the House (Art. VI, Sec. 24 — appropriation bills originate exclusively in the House; Senate may amend, even by substitution), department heads appear before Congress (Art. VI, Sec. 22), enrolled bill goes to the President who may veto, Congress may override, and the SC may test constitutionality.",
  xpn:["Art. VI, Sec. 24 only requires that the bill ORIGINATE in the House — it does not mean the House version prevails. Tolentino v. Sec. of Finance: the Senate may amend drastically, even by substitution."],
  aid:"<span class='k'>“E → H → S → P → C → SC.”</span> Executive proposes, House originates, Senate amends, President signs/vetoes, Congress overrides, Supreme Court checks.",
  verb:"So long as it can be shown that the measure originated in the House of Representatives, then the constitutional requirement would have been complied with."},

 {t:"Three tests to determine which branch holds a power", 
  rule:"(1) EXPRESS CONFERMENT — the power belongs to the branch expressly given it (Congress has many non-legislative powers: declaring a state of war, canvassing election returns, concurrence in the replacement VP, concurrence in amnesty, initiating impeachment, creating a constitutional convention). (2) NECESSARY IMPLICATION. (3) The branch's inherent competence.",
  xpn:["Special judicial power: the SC acting as the Presidential Electoral Tribunal, and examining the factual basis for martial law/prorogation of Congress/suspension of the privilege — these are NOT within Art. VIII, Sec. 1."],
  aid:"<span class='k'>“EXPRESS → IMPLIED → INHERENT.”</span> Parang unang tanong mo: sino ang sinabihan?",
  verb:"To each branch of government pertain specific powers which may not be intruded into or encroached upon by each of the other branches."},

 {t:"Doctrine of necessary implication", c:["Angara v. Electoral Commission"],
  rule:"All powers reasonably necessary for the exercise of an expressly granted power are deemed impliedly granted. The fact that a power was not expressly conferred does not mean it is not possessed. Angara: the Electoral Commission could validly promulgate rules of procedure prescribing deadlines for protests, even if the law only said it “decides election contests.”",
  xpn:["The limit: you cannot always imply. The President may APPOINT Supreme Court justices, but cannot REMOVE them (impeachment only). The President appoints judges, but only the SC may discipline/remove them.", "A mayor authorized to grant business permits can revoke them — because that is reasonably necessary."],
  aid:"<span class='k'>“NECESSARY IMPLICATION = NEEDED PARA GUMANA.”</span> Pero <span class='k'>APPROVE, HINDI REMOVE</span> — 'yan ang limit.",
  verb:"All powers necessary to the exercise of the power expressly granted are deemed impliedly granted."}
]}
);
