window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ VISUAL AIDS ============ */
POLI.viz = {

"social-justice":{
 mind:{root:"SOCIAL JUSTICE\nArt. II, Secs. 9–10",branches:[
  {t:"Nature",c:"cyan",kids:["NOT self-executing","Needs implementing legislation","No direct substantive rights"]},
  {t:"Who benefits",c:"gold",kids:["ALL — poor AND rich","Employers too","Capitalists too"]},
  {t:"When to lean pro-poor",c:"red",kids:["ONLY if law is AMBIGUOUS","If clear → apply as written","Equal footing"]},
  {t:"Calalang v. Williams",c:"purple",kids:["Caritelas off Avenida Rizal","Police power upheld","Lawful purpose + lawful means"]},
  {t:"Memory hooks",c:"green",kids:["Laurel definition","Magsaysay: less in life → more in law","Salus populi est suprema lex"]}
 ]},
 flow:{title:"Exam decision tree: “May I invoke social justice to void this measure?”",steps:[
  {t:"Is the measure a valid police power act?",d:"Lawful purpose + lawful means (reasonably necessary, not unduly oppressive).",k:"q"},
  {t:"If YES → social justice CANNOT void it",d:"Police power prevails; the loss of livelihood does not convert a valid act into an invalid one.",k:"no"},
  {t:"If NO → the measure falls on its own",d:"You don't even need social justice — intrinsic invalidity suffices.",k:"yes"},
  {t:"Is the law ambiguous?",d:"Only then may you lean toward labor / the employee / the poor (Magsaysay).",k:"q"},
  {t:"Clear law? → Apply as written",d:"Rich and poor stand on equal footing in terms of the law.",k:"no"}
 ]},
 table:{title:"Quick contrast",headers:["Question","Answer"],rows:[
  ["Self-executing?","No — needs legislation"],
  ["Only for the poor?","No — for ALL"],
  ["Can it nullify valid police power?","No"],
  ["When to favor the poor?","Only if the law is ambiguous"],
  ["Calalang outcome","Ordinance upheld; social justice invoked in vain"]
 ]}
},

"state":{
 mind:{root:"ELEMENTS OF A STATE\nMontevideo Conv. Sec. 1",branches:[
  {t:"1. PEOPLE",c:"cyan",kids:["No fixed number","Gabon 2M / China 2B","Vatican: all Catholics?"]},
  {t:"2. TERRITORY",c:"gold",kids:["Must be PRECISE","Avoid conflicts","Fixed land + sea + air"]},
  {t:"3. GOVERNMENT",c:"green",kids:["Organized for political ends","Habitual obedience","Enhancement of ARMM in MOA-AD"]},
  {t:"4. SOVEREIGNTY",c:"purple",kids:["External = capacity to contract","Internal = autonomy","MOA-AD gave foreign dealings"]},
  {t:"MOA-AD / BJE",c:"red",kids:["All 4 present → state-like","Associative relationship","Paves way to SECESSION → void"]},
  {t:"BARMM today",c:"pink",kids:["Asymmetric relationship","No transfer of sovereignty","Sulu v. Medialdea"]}
 ]},
 flow:{title:"Testing whether an entity is a state (and if it may secede)",steps:[
  {t:"People?",d:"Specified community, no minimum number required.",k:"q"},
  {t:"Territory?",d:"Fixed terrestrial domain, territorial sea, internal waters.",k:"q"},
  {t:"Government?",d:"Organized for political ends, habitually obeyed.",k:"q"},
  {t:"Capacity to deal with other states?",d:"External manifestation of sovereignty — the decisive 4th element.",k:"q"},
  {t:"All four present → state-like entity",d:"An associative relationship with it paves the way for secession → unconstitutional.",k:"no"},
  {t:"Autonomy only?",d:"Internal self-determination (autonomy) is the maximum allowed. External (independence) is void.",k:"yes"}
 ]},
 compares:[{title:"Internal vs External self-determination",left:"INTERNAL = AUTONOMY",right:"EXTERNAL = INDEPENDENCE",
  leftItems:["Allowed for autonomous regions","Determine economic, political, social development within the State","BARMM arrangement"],rightItems:["Not allowed — that is secession","Offends national unity (Art. II, Sec. 22)","What the MOA-AD would have enabled"]}],

},

"territory":{
 mind:{root:"NATIONAL TERRITORY\nArt. I, Sec. 1",branches:[
  {t:"Terrestrial domain (5)",c:"gold",kids:["Treaty of Paris 1898","1900 amendment (Cagayan, Sulu, Sibutu)","1930 US–Britain (Turtle, Mangsee)","1935 Ordinance (Batanes)","Historic right / legal title"]},
  {t:"Archipelagic doctrine",c:"cyan",kids:["Waters around, between, connecting","= INTERNAL waters","= archipelagic waters (Art. XII, Sec. 2)","Landward of baselines"]},
  {t:"Maritime zones",c:"green",kids:["12nm territorial sea","24nm contiguous zone","200nm EEZ","Continental shelf"]},
  {t:"UNCLOS",c:"purple",kids:["Only baselines + water-land ratio","NOT acquisition/loss","Binds non-signatories","Regime of islands (RA 9522)"]},
  {t:"Sabah",c:"red",kids:["Deletion ≠ abandonment","Two RAs never repealed","RA 9522 silent on Sabah","Magallona: no loss"]},
  {t:"Passage rights",c:"pink",kids:["Innocent passage","Freedom of navigation","Arrival at distress"]}
 ]},
 flow:{title:"From baseline outward — the zone ladder",steps:[
  {t:"Fix OUTERMOST points, connect straight baselines",d:"Adapted to the configuration of the archipelago (RA 9522).",k:"q"},
  {t:"0 – 12 nm from baseline",d:"TERRITORIAL SEA — sovereignty + jurisdiction.",k:"yes"},
  {t:"12 – 24 nm",d:"CONTIGUOUS ZONE — jurisdiction only (customs, fiscal, immigration, sanitary).",k:"yes"},
  {t:"Up to 200 nm",d:"EXCLUSIVE ECONOMIC ZONE — sovereign rights to explore, develop, exploit resources.",k:"yes"},
  {t:"Continental shelf",d:"Bottom surface to 200 nm (or up to 350 nm depending on configuration).",k:"yes"},
  {t:"Landward of baseline",d:"Internal / archipelagic waters — sovereignty + jurisdiction.",k:"yes"}
 ]},
 table:{title:"Magallona v. Ermita — the three rejected arguments",headers:["Petitioner's claim","Court's answer"],rows:[
  ["We lost territory to UNCLOS","UNCLOS has nothing to do with acquisition or loss of territory"],
  ["We abandoned Sabah","No — the two RAs remain; RA 9522 does not mention Sabah"],
  ["Foreign vessels gained access","Passage rights rest on fixed international law principles"],
  ["The treaty surrendered sovereignty","Every treaty sheds a portion of sovereignty; the wisdom is a political question"]
 ]}
},

"government":{
 mind:{root:"GOVERNMENT & SOVEREIGNTY",branches:[
  {t:"Government = agency",c:"cyan",kids:["Formulates, expresses, realizes will","Within authority = perfect agent","Excess = ULTRA VIRES"]},
  {t:"Constituent functions",c:"gold",kids:["Bonds of society","OBLIGATORY","Peace/order, justice, diplomacy"]},
  {t:"Ministrant functions",c:"green",kids:["Optional","Proprietary pursuits","Blurred by 1987 Constitution"]},
  {t:"Parens patriae",c:"purple",kids:["El Monte de Piedad (escheat)","Cabanas (mother)","Spark (curfew)","Soriano (MTRCB)"]},
  {t:"De jure / de facto",c:"red",kids:["De jure = title, no possession","De facto = possession, defective title","Revolution / secession / belligerent occupation"]},
  {t:"Sovereignty",c:"pink",kids:["Permanent, exclusive, comprehensive","Legal = Congress","Political = People"]}
 ]},
 flow:{title:"Belligerent occupation — what survives?",steps:[
  {t:"Political laws (Constitution, election laws)",d:"SUSPENDED — as though the exercise of sovereignty is suspended.",k:"no"},
  {t:"EXCEPTION: TREASON",d:"Remains effective — allegiance is most required in war (Laurel v. Misa).",k:"yes"},
  {t:"Non-political laws (Civil Code, RPC, utilities)",d:"REMAIN effective unless changed by the occupant; valid changes survive, especially if vested rights.",k:"yes"},
  {t:"Judicial decisions — political",d:"Lose efficacy upon termination of occupation.",k:"no"},
  {t:"Judicial decisions — non-political",d:"Remain valid and enforceable (e.g., sum of money judgment).",k:"yes"},
  {t:"Termination of occupation",d:"Political laws AUTOMATICALLY restored → JUS POSTLIMINIUM.",k:"yes"}
 ]},
 table:{title:"Parens patriae — the four cases",headers:["Case","What the State did"],rows:[
  ["Gov't v. El Monte de Piedad","Escheated unspent disaster donations although not a proper party"],
  ["Cabanas v. Pilapil","Set aside the insurance rule; funds to the natural mother"],
  ["Spark v. Quezon City","Upheld curfew ordinances for the welfare of the youth"],
  ["Soriano v. MTRCB","Upheld suspension of prime-time religious program with profanity"]
 ]}
},

"immunity":{
 mind:{root:"STATE IMMUNITY\nArt. XVI, Sec. 3",branches:[
  {t:"Rule",c:"cyan",kids:["Cannot be sued without consent","Consent = everything","Four rationales (DIPS)"]},
  {t:"Jure imperii",c:"gold",kids:["Sovereign acts","NO suit w/o consent","Exception: JUST COMPENSATION"]},
  {t:"Jure gestionis",c:"green",kids:["Proprietary acts","Contract = implied consent","Restaurants/hotel in base"]},
  {t:"Foreign states",c:"purple",kids:["Question of EVIDENCE","Only SFA certifies","Court may scrutinize validity"]},
  {t:"Citizens vs State",c:"red",kids:["MONEY = the test","Further affirmative act?","Appropriations"]},
  {t:"Agencies",c:"pink",kids:["Incorporated → charter","Unincorporated → primary function","Dual → primary rules"]},
  {t:"Consent",c:"cyan",kids:["General law (CA 327)","Special law","Complaint/counterclaim","Contract (gestionis only)"]}
 ]},
 flow:{title:"The MONEY formula — is this really a suit against the State?",steps:[
  {t:"Is there a money claim?",d:"If none (e.g., revocation of donation, cancellation of title, injunction) → suit the AGENT; immunity irrelevant.",k:"q"},
  {t:"If yes: does satisfying the judgment require a FURTHER AFFIRMATIVE ACT by the State?",d:"That means: appropriations not yet made.",k:"q"},
  {t:"YES → it is a suit against the State",d:"Prior consent (express or implied) is required; otherwise dismiss.",k:"no"},
  {t:"NO (funds already appropriated; agent simply refuses to pay) → sue the AGENT",d:"The State already acted; the agent could have paid if he wanted to.",k:"yes"},
  {t:"For agencies: incorporated?",d:"Look at the CHARTER — may it be sued?",k:"q"},
  {t:"Unincorporated? → PRIMARY FUNCTION test",d:"Governmental = immune; proprietary = suable. Dual → primary governs.",k:"yes"}
 ]},
 table:{title:"COA's authority over money claims (Taisei)",headers:["Question","COA","Courts"],rows:[
  ["Liquidated claims","PRIMARY jurisdiction","None"],
  ["Quantum meruit","PRIMARY jurisdiction","None"],
  ["All other claims against the State","No — no liquidated/quantum meruit","PRIMARY jurisdiction"],
  ["On a referred judgment: are there appropriations?","YES — COA checks","—"],
  ["On a referred judgment: was disbursement procedure followed?","YES — COA checks","—"],
  ["Can COA reverse findings of fact/law?","NO","Court's findings stand"]
 ]}
},

"separation":{
 mind:{root:"SEPARATION OF POWERS",branches:[
  {t:"Co-equal branches",c:"cyan",kids:["Each has specific powers","No intrusion","Judiciary = final interpreter"]},
  {t:"Nullification",c:"gold",kids:["Not superiority","Affirms supremacy of Constitution","Fortun v. Arroyo"]},
  {t:"Political question",c:"green",kids:["Wisdom = legislature","Court: GADALEJ only","Despotic, capricious, whimsical"]},
  {t:"Checks & balances",c:"purple",kids:["Budget cycle","Sec. 22 appearances","Veto / override / judicial review"]},
  {t:"Blending of powers",c:"red",kids:["Appointment powers shared","Electoral tribunals","Impeachment"]},
  {t:"Necessary implication",c:"pink",kids:["Angara: rules of procedure","Reasonably necessary","Limit: appoint ≠ remove"]}
 ]},
 flow:{title:"Which branch holds the power? (three tests)",steps:[
  {t:"1. Is it EXPRESSLY conferred?",d:"Legislative power, executive power, judicial power — see the text.",k:"q"},
  {t:"2. Is it NECESSARILY IMPLIED?",d:"Angara: everything reasonably necessary to exercise the express power.",k:"q"},
  {t:"3. Is it INHERENT to the branch?",d:"E.g., contempt for courts; appointment inherent in the President.",k:"q"},
  {t:"If a branch acts outside these → encroachment",d:"Remedy: nullification for GADALEJ.",k:"no"},
  {t:"If within → valid",d:"The Court respects the act; presumption of constitutionality applies.",k:"yes"}
 ]},
 table:{title:"Control vs Supervision",headers:["Aspect","CONTROL","SUPERVISION"],rows:[
  ["Power","Examine, review, MODIFY, REVERSE, SUBSTITUTE judgment","Ensure performance per prescribed procedure"],
  ["Who over LGUs","—","The PRESIDENT only (Art. X, Sec. 4)"],
  ["Secretary over LGU","Cannot — that would be control","—"],
  ["Over bureaus/offices","President has control (Art. VII, Sec. 17)","—"]
 ]}
},

"inquiries":{
 mind:{root:"LEGISLATIVE INQUIRIES\nArt. VI, Sec. 21",branches:[
  {t:"1. In aid of legislation",c:"cyan",kids:["Subject = political question","Bengzon: no link → stop","Not a fishing expedition"]},
  {t:"2. Duly published rules",c:"gold",kids:["Publish ≠ promulgate","Official Gazette","Print, not website"]},
  {t:"Congress not continuing",c:"green",kids:["Garcillano: republish","Ong: specific proviso saves it","BARMM: extra gazette"]},
  {t:"3. Rights of persons",c:"purple",kids:["Due process: explain first","Privacy + compelling interest","Self-incrimination: testimonial only"]},
  {t:"Sub judice",c:"red",kids:["Cannot influence pending case","Respect for judiciary"]},
  {t:"Executive privilege",c:"pink",kids:["President only","Cannot hide crime","Default = disclose"]}
 ]},
 flow:{title:"Can the witness refuse?",steps:[
  {t:"Is he an ACCUSED in a criminal case?",d:"Then he may refuse to testify altogether.",k:"yes"},
  {t:"Is he an ordinary WITNESS in a legislative inquiry?",d:"He must OBEY the subpoena and APPEAR.",k:"q"},
  {t:"Invoke the right only per question",d:"As and when an INCRIMINATING question is propounded.",k:"yes"},
  {t:"Test: does the answer tend to lead to prosecution & conviction?",d:"Civil liability (utang) → NOT incriminating.",k:"q"},
  {t:"Double jeopardy or immunity granted?",d:"No penal exposure → the right is unavailable → must answer.",k:"no"},
  {t:"Refuses to appear at all?",d:"Legislative contempt; may be penalized.",k:"no"}
 ]},
 table:{title:"Publication requirements",headers:["Where","Requirement"],rows:[
  ["Impeachment rules (Art. XI, Sec. 3)","PROMULGATION only — website posting acceptable"],
  ["Legislative inquiry rules (Art. VI, Sec. 21)","DULY PUBLISHED — Official Gazette, in print"],
  ["BARMM ordinances","Published in the Bangsamoro Official Gazette (additional)"],
  ["Reckoning of “after publication”","Date of RELEASE FOR CIRCULATION (Veridiano), not cover date"],
  ["Each Congress","Must publish its own inquiry rules (Garcillano)"]
 ]}
},

"oversight":{
 mind:{root:"LEGISLATIVE OVERSIGHT",branches:[
  {t:"1. Scrutiny",c:"cyan",kids:["Art. VI, Sec. 22","Consensual / cooperative","Department heads appear"]},
  {t:"2. Inquiry",c:"gold",kids:["Art. VI, Sec. 21","COERCIVE","Subpoena + contempt"]},
  {t:"3. Legislative veto",c:"red",kids:["APPROVES rules","UNCONSTITUTIONAL","Abakada / Macalintal"]},
  {t:"Three defects",c:"purple",kids:["Separation of powers","Presentment","Pre-empts judicial review"]},
  {t:"Valid JLOC",c:"green",kids:["Coordinates only","Monitors enforcement","Carpio v. Exec. Sec."]},
  {t:"Senate v. Medialdea",c:"pink",kids:["Sec. 21 vs Sec. 22","Resolve internally first","Premature → dismissed"]}
 ]},
 flow:{title:"Is this Joint Legislative Oversight Committee valid?",steps:[
  {t:"What power was given?",d:"Read the enabling law: approve rules? coordinate? recommend?",k:"q"},
  {t:"If it APPROVES or MODIFIES implementing rules → INVALID",d:"Rule-making is enforcement; changes amend the law without presentment.",k:"no"},
  {t:"If it merely COORDINATES / monitors / recommends → VALID",d:"That is scrutiny, not legislative supervision.",k:"yes"},
  {t:"Does it nullify rules in advance?",d:"That pre-empts the Supreme Court's exclusive power → also void.",k:"no"},
  {t:"Any doubt? → Verify the four requisites",d:"(1) express conferment; (2) within the law; (3) proper promulgation; (4) reasonableness.",k:"q"}
 ]},
 table:{title:"Sec. 21 vs Sec. 22",headers:["","Sec. 21 (Inquiry)","Sec. 22 (Scrutiny)"],rows:[
  ["Nature","COERCIVE","Consensual / cooperative"],
  ["Who","Any person / resource person","Heads of departments"],
  ["Requirement","Duly published rules","Written questions 3 days before"],
  ["Executive session","—","When security/public interest requires, President states in writing"],
  ["Subject","In aid of legislation","Any matter pertaining to their departments"]
 ]}
},

"inherent":{
 mind:{root:"INHERENT AUTHORITIES",branches:[
  {t:"Contempt (judicial)",c:"cyan",kids:["Judicial power is coercive","Preserve integrity","Only with adjudication in admin bodies"]},
  {t:"Hold departure (courts)",c:"gold",kids:["Criminal jurisdiction","Arrest → jurisdiction over person","Bail ≠ freedom to travel"]},
  {t:"Watch list orders (DOJ)",c:"red",kids:["No law → invalid delegation","Undue restraint on travel","Genuino v. De Lima"]},
  {t:"PHDO",c:"green",kids:["Court-issued","6 years or more","Travel bond for leave"]},
  {t:"Probable cause",c:"purple",kids:["Executive: prelim investigation","Judicial: warrant","No pre-emption"]}
 ]},
 flow:{title:"Precautionary Hold Departure Order — the checks",steps:[
  {t:"Who issues?",d:"The COURT, upon application by the prosecution (NBI may apply). NOT the DOJ.",k:"q"},
  {t:"When available?",d:"Charges carrying a penalty of at least SIX YEARS.",k:"q"},
  {t:"Can the respondent leave?",d:"Yes — apply for reconsideration/permission, upon posting of a TRAVEL BOND.",k:"yes"},
  {t:"Does it pre-empt the prosecutor?",d:"NO. The investigating prosecutor's probable-cause determination continues.",k:"no"},
  {t:"Why?",d:"Preliminary investigation is EXECUTIVE; probable cause for a warrant is JUDICIAL.",k:"yes"}
 ]},
 table:{title:"Standard of probable cause",headers:["Stage","Standard","Who"],rows:[
  ["Preliminary investigation","Reasonable certainty of conviction","Prosecutor (executive)"],
  ["Warrant of arrest","Probable cause personally determined","Judge (judicial)"],
  ["PHDO","Application by prosecution, order by court","Court"],
  ["Watch list order","NO LEGAL BASIS","DOJ — invalid"]
 ]}
},

"appointments":{
 mind:{root:"POWER OF APPOINTMENT\nArt. VII, Sec. 16",branches:[
  {t:"6 categories",c:"cyan",kids:["1-4 need CA","5th: not provided by law","6th: authorized by law"]},
  {t:"1-4 (with CA)",c:"gold",kids:["Cabinet secretaries","Ambassadors/consuls","Colonels/naval captains","Constitutional officers"]},
  {t:"Regular",c:"green",kids:["While Congress in session","Effective only upon confirmation","Roxas waited"]},
  {t:"Ad interim",c:"purple",kids:["During recess","Immediately effective","PERMANENT, not acting","Lapses on next adjournment"]},
  {t:"Next adjournment",c:"red",kids:["Emergency: regular only","Ad interim: regular OR special","Because CA is alive in any session"]},
  {t:"Datu Abbas",c:"pink",kids:["OICs by President","5th category = inherent","No irrepealable law"]}
 ]},
 flow:{title:"Timeline: ad interim appointment lifecycle",steps:[
  {t:"Congress goes on recess",d:"The Commission on Appointments ceases to be in session.",k:"q"},
  {t:"President makes the ad interim appointment",d:"IMMEDIATELY effective — a permanent appointment.",k:"yes"},
  {t:"Next session opens (regular or special)",d:"The appointment CONTINUES; the CA may now act.",k:"q"},
  {t:"CA confirms",d:"Appointment simply continues.",k:"yes"},
  {t:"CA rejects",d:"Appointment ENDS upon rejection.",k:"no"},
  {t:"CA does nothing & session adjourns",d:"BYPASSED — the appointment lapses by operation of the Constitution.",k:"no"}
 ]},
 table:{title:"Regular vs Ad interim",headers:["Aspect","REGULAR","AD INTERIM"],rows:[
  ["When made","Congress in session","Recess of Congress"],
  ["Effective","Only upon CA confirmation","Immediately"],
  ["Character","Permanent","Permanent (NOT acting)"],
  ["Termination","Rejection","Rejection or next adjournment"],
  ["Example","Roxas as DILG Secretary","Bautista as COMELEC Chair"]
 ]}
},

"localgov":{
 mind:{root:"LOCAL GOVERNMENTS",branches:[
  {t:"Little republics",c:"cyan",kids:["Police power (Sec. 16 LGC)","Eminent domain","Taxation"]},
  {t:"Supervision",c:"gold",kids:["President over LGUs","Sec. 4 & Sec. 16","Not control"]},
  {t:"Ordinance ≤ law",c:"red",kids:["Magtajas (casino)","Batangas CATV (NTC)","100m vs 150m"]},
  {t:"Creation",c:"green",kids:["Law + PLEBISCITE","Province: 250k OR 2,000 sq.km","Operative act = plebiscite"]},
  {t:"HUC",c:"purple",kids:["Entire province votes","Political + economic effects","Del Rosario: PP excluded"]},
  {t:"Districts",c:"pink",kids:["Province = automatic","City = only if 250k at creation","Redistricting: no plebiscite"]},
  {t:"Fiscal autonomy",c:"cyan",kids:["Sec. 5: create revenue","Sec. 6: just share","Sec. 7: national wealth"]}
 ]},
 flow:{title:"Creating or upgrading an LGU — what is required?",steps:[
  {t:"Is a LAW required?",d:"Yes for every creation, division, merger, abolition or boundary change (Art. X, Sec. 10).",k:"q"},
  {t:"Must the LGC criteria be met?",d:"Province: revenue + (250,000 population OR 2,000 sq.km. contiguous).",k:"q"},
  {t:"Is a PLEBISCITE required?",d:"Yes — the operative act; the law alone is not effective.",k:"yes"},
  {t:"Who votes for component city → HUC?",d:"The ENTIRE province, because political supervision and IRA shares are affected.",k:"yes"},
  {t:"Who votes for splitting a province?",d:"All affected — but an existing HUC outside the province's supervision is EXCLUDED.",k:"yes"},
  {t:"Redistricting only?",d:"Law required, but NO plebiscite and no 250k/2,000 sq.km. requirement.",k:"no"}
 ]},
 table:{title:"Numbers you must not mix up",headers:["Rule","Figure"],rows:[
  ["Province population (alternative)","250,000"],
  ["Province contiguous territory (alternative)","2,000 sq. km."],
  ["City → automatic legislative district","250,000 inhabitants AT CREATION"],
  ["Recall window","2nd year of the term"],
  ["Plebiscite requirement","Creation, division, merger, abolition, boundary change"]
 ]}
},

"termlimits":{
 mind:{root:"TERM LIMITS\nArt. VI & X, Sec. 8",branches:[
  {t:"The formula",c:"cyan",kids:["Interruption?","Voluntary?","Counted?","Cut-off rule"]},
  {t:"Involuntary",c:"green",kids:["Succession by law","Recall (new winner)","Election protest ouster","Dismissal"]},
  {t:"Voluntary",c:"red",kids:["Resignation","Running for another office","Renunciation ≠ interruption"]},
  {t:"NOT interruption",c:"pink",kids:["Preventive suspension","Suspension as penalty","Conversion of municipality"]},
  {t:"Recall",c:"gold",kids:["Not a full term","Incumbent continuing = counted","New winner = not counted"]},
  {t:"Scope",c:"purple",kids:["District AND party-list","Board member + reapportionment","Nominees, not parties"]}
 ]},
 flow:{title:"The four-question term-limit drill",steps:[
  {t:"Q1: Was there an interruption?",d:"Did the officer stop serving before finishing the term?",k:"q"},
  {t:"Q2: Was it VOLUNTARY or INVOLUNTARY?",d:"Resignation, running for another office = voluntary. Succession, recall, protest, dismissal = involuntary.",k:"q"},
  {t:"Q3: Is the interrupted term COUNTED?",d:"Voluntary → counted. Involuntary → NOT counted.",k:"q"},
  {t:"Q4: CUT-OFF RULE",d:"After an involuntary interruption, the officer STARTS FRESH.",k:"yes"},
  {t:"Trap: suspension (either kind)",d:"NOT an interruption — title remains, term counts → barred.",k:"no"},
  {t:"Trap: dismissal",d:"Loss of title = interruption, even if later reinstated → eligible.",k:"yes"}
 ]},
 table:{title:"Scenario cheat sheet",headers:["Scenario","Interruption?","Eligible?"],rows:[
  ["VM succeeds as Mayor when Mayor dies","Involuntary","YES"],
  ["Incumbent wins recall","None","YES — but only 2 more"],
  ["New candidate wins recall","Involuntary (for the other)","YES — 3 more"],
  ["Protest ouster 1 month before end","Involuntary","YES"],
  ["Municipality → City","None","NO"],
  ["Reapportionment of district","None","NO"],
  ["Preventive suspension","None","NO"],
  ["Suspension as penalty","None","NO"],
  ["Dismissal then reinstated","Involuntary","YES"]
 ]}
},

"adminlaw":{
 mind:{root:"ADMINISTRATIVE LAW\n= EXPEDIENCY",branches:[
  {t:"Delegation",c:"cyan",kids:["What = Congress","How = delegate","Completeness + Standard"]},
  {t:"Aling TEPLA",c:"gold",kids:["Tariff","Emergency","People","Local","Administrative"]},
  {t:"Rule-making (4)",c:"green",kids:["Authorized","Not ultra vires","Promulgated (+ONAR)","Reasonable"]},
  {t:"If penal",c:"red",kids:["Law makes violation punishable","Law prescribes penalty","Published"]},
  {t:"Adjudication",c:"purple",kids:["Jurisdiction by law","Due process: notice + hearing","Ang Tibay"]},
  {t:"Doctrines",c:"pink",kids:["Primary jurisdiction","Prior resort","Exhaustion","First to acquire wins"]}
 ]},
 flow:{title:"Validating an administrative rule — four gates",steps:[
  {t:"Gate 1: Authorized?",d:"Constitution or law confers rule-making power; power of control lets the President act on a delegate's authority.",k:"q"},
  {t:"Gate 2: Not ultra vires?",d:"The rule may not amend the statute (Fermin: no adding grounds; no shortening periods).",k:"q"},
  {t:"Gate 3: Properly promulgated?",d:"Legislative rules: publish AND register with ONAR. Penal rules: law must define the violation and the penalty.",k:"q"},
  {t:"Gate 4: Reasonable?",d:"Substantive due process + equal protection; not unduly oppressive; substantial distinction.",k:"q"},
  {t:"All four → valid and enforceable",d:"Fails any one → void or unenforceable.",k:"yes"},
  {t:"ONAR exception",d:"JBC is not covered by the Administrative Code (Villanueva) — no ONAR needed.",k:"no"}
 ]},
 table:{title:"Rule types and publication",headers:["Type","Binding on all?","Publication","ONAR"],rows:[
  ["Legislative rule","YES","Required","Required"],
  ["Interpretative rule","NO","Not required","Not required"],
  ["Penal rule","YES","Required","Required + law must define violation & penalty"],
  ["JBC rules","—","—","Not required (not covered by Admin Code)"]
 ]}
},

"powers":{
 mind:{root:"3 FUNDAMENTAL POWERS",branches:[
  {t:"Common traits",c:"cyan",kids:["Inherent","Legislative in character","Compensation duty","Public purpose / common good"]},
  {t:"Police power",c:"gold",kids:["Most pervasive","Life, liberty, property","Destruction, no compensation"]},
  {t:"Eminent domain",c:"green",kids:["Public use","Just compensation","Even private delegates"]},
  {t:"Taxation",c:"purple",kids:["Money","Converted to services/infra","Uniform & equitable"]},
  {t:"Delegation",c:"red",kids:["Police & tax: gov't only","ED: private corps OK","More Power v. PECO"]},
  {t:"Validity",c:"pink",kids:["Lawful purpose","Lawful means","Not unduly oppressive"]}
 ]},
 flow:{title:"Classify the taking → determine compensation",steps:[
  {t:"What was taken?",d:"Money → taxation. Property for use → eminent domain. Property for destruction → police power.",k:"q"},
  {t:"If TAXATION",d:"No direct compensation; the State converts it into services and infrastructure.",k:"yes"},
  {t:"If EMINENT DOMAIN",d:"Public use + JUST COMPENSATION determined by the courts. Even for the same public use (More Power).",k:"yes"},
  {t:"If POLICE POWER (destruction)",d:"No compensation; no conversion needed. Dilapidated building, firebreak demolition.",k:"yes"},
  {t:"Limit on all three",d:"Substantive due process + equal protection: not unduly oppressive (Banana Planters: 3 months = oppressive).",k:"no"}
 ]},
 table:{title:"Side-by-side",headers:["","Police","Eminent Domain","Taxation"],rows:[
  ["Taking","Property, liberty, life","Property","Money"],
  ["Purpose","Public welfare / destruction","Public use","Public purpose"],
  ["Compensation","None (altruistic feeling)","Just compensation","Services / infrastructure"],
  ["Delegate","Government only","Even private corps","Government only"]
 ]}
},

"economics":{
 mind:{root:"ECONOMIC PROVISIONS\nArt. XII",branches:[
  {t:"Qualified corp",c:"cyan",kids:["60% Filipino","60% must be VOTING","Control test","Grandfather rule"]},
  {t:"Natural resources",c:"gold",kids:["Owned by State","Non-alienable except agri","25 + 25 years","60-40 Filipino corp"]},
  {t:"Pars 4 & 5",c:"green",kids:["FOREIGN corps allowed","Technical/financial assistance","Large-scale only","President + law + notify Congress"]},
  {t:"Lands",c:"purple",kids:["4 classifications","Regalian doctrine","Native title","Ancestral domain = private"]},
  {t:"Aliens",c:"red",kids:["Cannot own private land","Condo unit 40%","No implied trust","Hereditary succession only"]},
  {t:"Public utilities",c:"pink",kids:["60-40","50 years, non-exclusive","Subject to amendment/repeal","Delegable franchise"]}
 ]},
 flow:{title:"Foreign participation — allowed or not?",steps:[
  {t:"What activity?",d:"Practice of profession / natural resources / public utility / retail / land ownership.",k:"q"},
  {t:"Practice of a profession",d:"Natural persons only (Maynilad). For LAW, Congress cannot open it — SC's exclusive power.",k:"no"},
  {t:"Natural resources — development/utilization",d:"Filipino citizens or 60%-Filipino corporations only (pars. 1–3).",k:"no"},
  {t:"Natural resources — technical/financial assistance, large-scale",d:"FOREIGN corporations allowed — but only per pars. 4–5: by law, President signs, notify Congress.",k:"yes"},
  {t:"Water as source of POWER",d:"Foreign corporations allowed (hydroelectric). Water supply/irrigation → Filipino only.",k:"yes"},
  {t:"Land ownership",d:"No — except hereditary succession and 40% of condominium units.",k:"no"}
 ]},
 table:{title:"Alienable public lands",headers:["Holder","Lease","Own"],rows:[
  ["Private corporation / association","25 yrs + 25 yrs, max 1,000 has","Cannot own"],
  ["Filipino citizen","Max 500 has","Max 12 has (purchase/homestead/grant)"],
  ["Former natural-born (RA 8179)","—","Urban 1,000 sqm / Rural 1 hectare"],
  ["Aliens","No","No (except condo units up to 40%)"]
 ]}
},

"environment":{
 mind:{root:"ENVIRONMENT & FAMILY",branches:[
  {t:"Ecology right",c:"cyan",kids:["Fundamental right","Self-executing (Oposa)","Facial challenge allowed"]},
  {t:"Writ of Kalikasan",c:"gold",kids:["Actual/potential degradation","Gov't or private","2+ provinces/cities","Substantial evidence"]},
  {t:"Precautionary principle",c:"green",kids:["Inconclusive science","Most cost-effective","BT Talong"]},
  {t:"Continuing mandamus",c:"purple",kids:["Enforce judgment","MMDA v. Manila Bay","Not intrusion"]},
  {t:"Family & youth",c:"red",kids:["Art. II, Secs. 12 & 13","Unborn from conception","Parental authority"]},
  {t:"Privacy (3)",c:"pink",kids:["Situational","Informational","Decisional"]}
 ]},
 flow:{title:"Writ of Kalikasan — four requirements",steps:[
  {t:"1. Allegation of ACTUAL or POTENTIAL degradation",d:"Mere fear without proof is insufficient.",k:"q"},
  {t:"2. Caused by government OR private parties",d:"Either respondent type is covered.",k:"q"},
  {t:"3. Affects MORE THAN ONE province or city",d:"At least two — this is the jurisdictional threshold.",k:"q"},
  {t:"4. Substantial evidence",d:"Not speculation. Prove it.",k:"q"},
  {t:"All four → writ may issue",d:"Continuing mandamus may follow to enforce.",k:"yes"},
  {t:"Scientific uncertainty?",d:"Precautionary principle: choose the most cost-effective precautionary measure.",k:"yes"}
 ]},
 table:{title:"Imbong v. Ochoa — what survived?",headers:["Provision","Status"],rows:[
  ["Family planning seminar for marriage license","VALID — no compulsion to use any method"],
  ["48-hour pro bono service for PhilHealth","VALID — no involuntary servitude; incentive only"],
  ["Spouse may undergo RH procedure w/o other's consent","VOID — family is a basic autonomous social institution"],
  ["Minors may undergo RH methods w/o parental consent","VOID — defeats parental authority (Sec. 13)"]
 ]}
},

"elections":{
 mind:{root:"ELECTION LAW",branches:[
  {t:"Jurisdiction",c:"cyan",kids:["Regional/Provincial/City = COMELEC","Municipal = RTC","Barangay = MTC","ET for members"]},
  {t:"HRET trigger",c:"gold",kids:["Valid proclamation","Proper oath","Assumption into office","Reyes v. COMELEC"]},
  {t:"Sec. 68",c:"red",kids:["Disqualification","Election offenses","Permanent residence","Until proclamation day"]},
  {t:"Sec. 78",c:"green",kids:["Deny due course / cancel","Deliberate false material representation","25 days from COC"]},
  {t:"Effects",c:"purple",kids:["68 = de jure","78 = de facto","Mangudadatu: successor","No “second placer”"]},
  {t:"Substitution",c:"pink",kids:["Death, disqualification, withdrawal","Same party","Midday of election day","Void COC = no substitution"]},
  {t:"Nuisance",c:"cyan",kids:["Mockery, not poverty","Single-seat: transfer vote","Multi-seat: no transfer"]}
 ]},
 flow:{title:"Choosing the remedy and the deadline",steps:[
  {t:"Ground: vote buying / overspending / permanent residence?",d:"SEC. 68 — file anytime from COC until PROCLAMATION DAY (whole day).",k:"q"},
  {t:"Ground: deliberate false material representation in the COC?",d:"SEC. 78 — within 25 DAYS from filing of the COC; decide 15 days before election.",k:"q"},
  {t:"Too late for both?",d:"OEC Art. 253 quo warranto: 10 days from proclamation (ineligibility/disloyalty).",k:"q"},
  {t:"Member of Congress already?",d:"HRET 15 days from ASSUMPTION (protest & quo warranto); SET 30/15 from assumption; PET 30/10 from proclamation.",k:"q"},
  {t:"All deadlines missed?",d:"RULE 66 quo warranto by the SOLICITOR GENERAL, within 1 YEAR from DISCOVERY (Republic v. Sereno).",k:"yes"},
  {t:"Eligibility is continuing",d:"Citizenship and other qualifications may be raised anytime — that is why Rule 66 survives.",k:"yes"}
 ]},
 table:{title:"Sec. 68 vs Sec. 78",headers:["","Sec. 68","Sec. 78"],rows:[
  ["Nature","Petition for disqualification","Deny due course / cancel COC"],
  ["Grounds","Election offenses; permanent residence abroad","Only: deliberate false material representation"],
  ["Deadline","COC filing → proclamation day","25 days from COC filing"],
  ["Effect if in office","De jure officer until ousted","De facto; COC void ab initio"],
  ["Succession","Lawful succession","Mangudadatu: statutory successor applies too"]
 ]}
},

"partylist":{
 mind:{root:"PARTY-LIST\nRA 7941",branches:[
  {t:"3 types",c:"cyan",kids:["National = regions","Regional = provinces","Sectoral = marginalized"]},
  {t:"Nominees",c:"gold",kids:["National: member only","Regional: member only","Sectoral: member OR advocate","4 must remain qualified"]},
  {t:"Allocation 1",c:"green",kids:["20% of House seats","2% = 1 guaranteed seat","Denominator = all party-list votes","Araro: no subtraction"]},
  {t:"Allocation 2",c:"purple",kids:["Votes ÷ total × remaining seats","Rank high to low","Max 2 more = 3 cap","Fill as much as possible"]},
  {t:"Vacancies",c:"pink",kids:["Next nominee in list of 5","No special election","Exhausted? Submit new names"]},
  {t:"Changes",c:"red",kids:["Change of affiliation = forfeit","6 months before election = ineligible","Albano: “loser” rule void"]}
 ]},
 flow:{title:"Party-list seat allocation in four moves",steps:[
  {t:"Move 1: Count total seats for party-list",d:"20% of the House. New districts automatically create new party-list seats — no new law needed.",k:"q"},
  {t:"Move 2: Identify the TWO-PERCENTERS",d:"At least 2% of total votes cast for ALL party-lists → 1 guaranteed seat each.",k:"yes"},
  {t:"Move 3: Second allocation for remaining seats",d:"For each party: (votes ÷ total votes) × remaining seats. Rank products highest to lowest.",k:"q"},
  {t:"Move 4: Award remaining seats in that order",d:"Each party capped at 3 total. Fill as many seats as possible.",k:"yes"},
  {t:"Note: sub-2% parties may still win",d:"The 2% threshold is not a fixed requirement for representation.",k:"yes"},
  {t:"Note: vacancies",d:"Next nominee; if the list of 5 is exhausted, the party submits additional names.",k:"yes"}
 ]},
 table:{title:"Who may be nominated",headers:["Type","Nominee must be"],rows:[
  ["National party","Bona fide member"],
  ["Regional party","Bona fide member"],
  ["Sectoral party","Bona fide member OR non-member with track record of advocacy"],
  ["Party-list itself","Need NOT show a track record (Abang Lingkod)"]
 ]}
},

"incompatible":{
 mind:{root:"INCOMPATIBLE & FORBIDDEN\nArt. VI, Sec. 13",branches:[
  {t:"Term vs Tenure",c:"cyan",kids:["Term = entitlement","Tenure = actual incumbency","Resignation ends tenure only"]},
  {t:"Incompatible",c:"gold",kids:["Contrariety of interest","Legislator + executive","Accept → FORFEIT seat"]},
  {t:"Forbidden",c:"red",kids:["Created during THIS term","Or emoluments increased","APPOINTIVE only","Lasts the whole TERM"]},
  {t:"Executives",c:"green",kids:["Art. VII, Sec. 13","L-E-P-N requisites","Keep first office (unlike legislators)"]},
  {t:"Nepotism",c:"purple",kids:["4th civil degree","No Assistant Secretaries","Rank ≠ position"]},
  {t:"Prohibited appointments",c:"pink",kids:["2 months before election","Temporary exec + judiciary","Sign-send-receive-accept"]}
 ]},
 flow:{title:"Is the appointment/acceptance valid?",steps:[
  {t:"Is the officer a LEGISLATOR?",d:"Then Art. VI, Sec. 13 applies: incompatible (forfeit seat) vs forbidden (barred during the term).",k:"q"},
  {t:"Is the office APPOINTIVE and created in THIS term?",d:"FORBIDDEN — barred even if he resigns; the bar runs for the whole TERM.",k:"no"},
  {t:"Is the office ELECTIVE?",d:"NOT a forbidden office — he may run. (Only appointive offices can be forbidden.)",k:"yes"},
  {t:"Is it merely INCOMPATIBLE?",d:"He may accept, but forfeits his seat immediately.",k:"yes"},
  {t:"Is the officer an EXECUTIVE (Sec. 13)?",d:"Only if L-E-P-N: Law authorizes, Ex officio, Primary relationship, No additional salary.",k:"q"},
  {t:"Is the officer a CONSTITUTIONAL COMMISSIONER?",d:"NO other office, period (Art. IX-A, Sec. 2) — even if by law, ex officio, unpaid.",k:"no"}
 ]},
 table:{title:"Consequences differ",headers:["Officer","If he takes the other office"],rows:[
  ["Legislator (Art. VI, Sec. 13)","Forfeits his SEAT; keeps the new office"],
  ["Executive (Art. VII, Sec. 13)","The HOLDING is unconstitutional; he keeps his FIRST office"],
  ["Constitutional Commissioner","Absolutely barred — no exceptions"]
 ]}
},

"judicialpower":{
 mind:{root:"JUDICIAL POWER",branches:[
  {t:"4 requisites",c:"cyan",kids:["Actual case","Locus standi","Earliest opportunity","Avoidance"]},
  {t:"Locus standi",c:"gold",kids:["Direct injury = as-applied","Facial = public rights","Fundamental rights"]},
  {t:"Presumption",c:"green",kids:["Laws presumed valid","Free expression: presumed void","Strict scrutiny"]},
  {t:"Effects of void law",c:"purple",kids:["Norton: no right, no office","Retroacts","Operative fact exception"]},
  {t:"Operative fact",c:"red",kids:["Fairness & equity","Malabang, Luisita, DAP","Not Planters"]},
  {t:"Relative constitutionality",c:"pink",kids:["Valid then, invalid now","Circumstances changed","CBEA v. BSP"]},
  {t:"JBC",c:"cyan",kids:["Supervision only","Ombudsman disciplines","One cluster for all vacancies"]}
 ]},
 flow:{title:"Four requisites, with the escape hatches",steps:[
  {t:"Requisite 1: Actual case or controversy?",d:"May be relaxed for transcendental importance, paramount public interest, capable of repetition yet evading review.",k:"q"},
  {t:"Requisite 2: Locus standi?",d:"Direct injury (as-applied) — or a facial challenge for fundamental rights / overbreadth / vagueness.",k:"q"},
  {t:"Requisite 3: Raised at the earliest opportunity?",d:"Criminal: anytime. Civil: if necessary for the decision. Jurisdiction: anytime EXCEPT estoppel (Tijam).",k:"q"},
  {t:"Requisite 4: Constitutional avoidance",d:"Decide on a non-constitutional ground if one exists (Zandueta).",k:"q"},
  {t:"If a law is struck down → Norton retroacts",d:"But operative fact doctrine may limit effects to the prospective.",k:"no"},
  {t:"Which operative-fact cases?",d:"Malabang, Hacienda Luisita, Araullo (DAP). NOT Planters (solutio indebiti).",k:"yes"}
 ]},
 table:{title:"Periods for deciding cases (Art. VIII, Sec. 15)",headers:["Court","Period"],rows:[
  ["Supreme Court","24 months from submission"],
  ["Lower collegiate courts","12 months (unless reduced by the SC)"],
  ["All other lower courts","3 months"],
  ["Sandiganbayan","May be reduced (90 days per 2001 rule)"],
  ["Effect of delay","Does NOT oust jurisdiction; disciplinary only"]
 ]}
},

"concom":{
 mind:{root:"CONSTITUTIONAL COMMISSIONS",branches:[
  {t:"Terms",c:"cyan",kids:["7 years, no reappointment","First: 7-5-3","Successors: full 7","Vacancy: unexpired portion"]},
  {t:"No acting",c:"gold",kids:["No temporary designation","Permanent only"]},
  {t:"Promotion",c:"green",kids:["Accidental vacancy only","Enough remaining years","Funa v. Villar"]},
  {t:"CSC discipline",c:"purple",kids:["30 days = final","More = appeal","Removal: affirmed first"]},
  {t:"Preventive suspension",c:"red",kids:["Not punitive","90 / 60 / 90 / 6 months","No charge, no suspension"]},
  {t:"Back salaries",c:"pink",kids:["Reversed = pay","Exonerated after lawful = none","Absolute exoneration only","No 5-year cap"]},
  {t:"COA",c:"cyan",kids:["No exemption","Public funds = covered","MECO, PAGCOR"]}
 ]},
 flow:{title:"Back salaries — check in this order",steps:[
  {t:"Was the preventive suspension REVERSED?",d:"Then back salaries are due — the suspension was unlawful.",k:"yes"},
  {t:"Was it a LAWFUL suspension pending investigation?",d:"Then NO back salaries, even if later exonerated.",k:"no"},
  {t:"Was it a suspension pending APPEAL?",d:"Two conditions must concur: (1) ABSOLUTE exoneration; (2) the period of suspension was UNJUSTIFIED.",k:"q"},
  {t:"Was the penalty merely LESSENED?",d:"NO back salaries — the time out counts as service of the lesser penalty.",k:"no"},
  {t:"Was there absolute exoneration + unjustified period?",d:"FULL back salaries — the old 5-year cap no longer applies.",k:"yes"}
 ]},
 table:{title:"Maximum preventive suspension",headers:["Law","Period"],rows:[
  ["Civil service rules (general)","90 days"],
  ["Local Government Code","60 days"],
  ["Anti-Graft and Corrupt Practices Act","90 days"],
  ["Ombudsman","6 months"]
 ]}
},

"appropriations":{
 mind:{root:"POWER TO APPROPRIATE",branches:[
  {t:"Implied limits",c:"cyan",kids:["Public purpose","Determinate/determinable","“Not less than” = void"]},
  {t:"Process",c:"gold",kids:["President proposes (Sec. 22)","House originates (Sec. 24)","Senate may substitute","GAA"]},
  {t:"Sec. 25(1)",c:"green",kids:["No increase","Unprogrammed = OK"]},
  {t:"Sec. 25(2)",c:"purple",kids:["Anti-rider","Must relate to an item","Garcia v. Mata"]},
  {t:"Sec. 25(5)",c:"red",kids:["No transfer","Savings only","Within office","Augment, not create"]},
  {t:"Sec. 29",c:"pink",kids:["No payment w/o appropriation","No sectarian use","Special funds"]},
  {t:"DAP",c:"cyan",kids:["Not savings","Start of year","No Treasurer cert","President legislated"]}
 ]},
 flow:{title:"Is the transfer/augmentation valid? Four checkpoints",steps:[
  {t:"Checkpoint 1: Are these SAVINGS?",d:"Not just unspent amounts — savings require completion, abandonment or unfilled positions.",k:"q"},
  {t:"Checkpoint 2: Is the transfer WITHIN the same office/branch?",d:"DND → DepEd OK. Malacañang → Senate/COMELEC = cross-border = VOID.",k:"q"},
  {t:"Checkpoint 3: Does it AUGMENT an existing item?",d:"Not create a new project and not improve beyond the deficiency.",k:"q"},
  {t:"Checkpoint 4: Is there authority BY LAW?",d:"Separate law, not merely a provision inside the GAA (Gonzales v. Macaraig).",k:"q"},
  {t:"All four → valid",d:"Any failure → unconstitutional.",k:"yes"},
  {t:"Impoundment?",d:"Requires BOTH discarding and not spending. Prior congressional authority needed.",k:"no"}
 ]},
 table:{title:"The Sec. 25 provisions at a glance",headers:["Provision","Rule","Key case"],rows:[
  ["25(1)","Congress cannot increase the President's appropriations","Budget hearings"],
  ["25(2)","Anti-rider; related to a specific item","Garcia v. Mata; Gonzales"],
  ["25(3)","Same procedure for Congress's own budget","Sub rosa prevention"],
  ["25(4)","Special appropriations: purpose + National Treasurer certification","Art. VII, Sec. 10 exception"],
  ["25(5)","No transfer; savings; augment; within office","Araullo; Nazareth"],
  ["25(6)","Discretionary funds: public purpose + vouchers","Arroyo v. Aquino"],
  ["25(7)","Re-enacted GAA if no new GAA","Fiscal continuity"]
 ]}
},

"encroach":{
 mind:{root:"LEGISLATIVE ENCROACHMENT\nINTO JUDICIAL POWER",branches:[
  {t:"PDAF (6 grounds)",c:"red",kids:["Separation of powers","Invalid delegation","Presentment","Partial veto impaired","Local autonomy","Sec. 14(3)"]},
  {t:"RA 6770 Sec. 14",c:"gold",kids:["Par. 1: INEFFECTIVE","Exercise of jurisdiction","Ancillary writs","Par. 2: UNCONSTITUTIONAL","No consultation/concurrence"]},
  {t:"Condonation",c:"green",kids:["Pascual: born","Carpio-Morales: killed","April 12, 2016 cut-off","Gonzaga: re-election before cutoff","Vergara: same body politic"]},
  {t:"Practice of law",c:"purple",kids:["SC exclusive (Art. VIII, Sec. 5(5))","Bar results immutable","Plea bargaining","LEB vs academic freedom"]},
  {t:"Just compensation",c:"pink",kids:["Judicial determination","Neither Congress nor DAR","Land Bank may only recommend"]}
 ]},
 flow:{title:"Condonation doctrine — the three-factor test",steps:[
  {t:"Step 1: Was the administrative offense committed BEFORE a re-election?",d:"The misconduct must be on a prior term.",k:"q"},
  {t:"Step 2: Did the re-election happen BEFORE April 12, 2016?",d:"That is the finality date of Carpio-Morales. The key element per Gonzaga (2023).",k:"q"},
  {t:"Step 3: Same body politic?",d:"Not necessarily the same position — Vergara allows mayor → district representative, same electorate.",k:"q"},
  {t:"All met → condonation applies",d:"The complaint is barred. Note: Malapitan required the complaint to be filed before the cutoff too — Gonzaga relaxed the filing date.",k:"yes"},
  {t:"Re-election after April 12, 2016?",d:"NO condonation — the doctrine is abandoned prospectively.",k:"no"}
 ]},
 table:{title:"The condonation timeline",headers:["Date/Case","Rule"],rows:[
  ["1959 — Pascual","Condonation born (American concept)"],
  ["2015 — Carpio-Morales","Doctrine ABANDONED; prospective"],
  ["2016 — Crebello","Reckoning moves to FINALITY: April 12, 2016"],
  ["2021 — Malapitan","All three factors before April 12, 2016"],
  ["2023 — Gonzaga","Key element: RE-ELECTION before April 12, 2016 (filing date relaxed)"],
  ["Vergara","Re-election need not be to the same position — same constituency suffices"]
 ]}
}

};
