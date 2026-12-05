window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ TOPICS 13–17 ============ */
POLI.topics.push(
{
id:"adminlaw", n:13, date:"Nov. 10", icon:"🛠️",
title:"Administrative Law — Delegation, Rule-Making, Adjudication",
sub:"Isang salita lang ang buod: EXPEDIENCY. At 'yung apat na requisites ng valid rule-making — memorize mo 'yun, 'yun ang laman ng exam.",
rules:[
 {t:"Delegation to administrative bodies: discretion vs. enforcement", c:["Pelaez v. Auditor General"],
  rule:"“Potestas delegata non delegari potest” — what has been delegated cannot be further delegated. The discretion as to WHAT THE LAW SHALL BE belongs only to Congress and cannot be delegated. The discretion as to HOW THE LAW SHALL BE ENFORCED can be lawfully delegated. TWO TESTS (concurrent, per Pelaez): (1) COMPLETENESS TEST — the law must be complete when it leaves Congress; (2) SUFFICIENT STANDARD TEST — the law must provide a standard to guide the delegate, so the delegation is not “a license for the delegate to run riot.”",
  xpn:["Invalid delegations: Belgica (P.D. 910 — Malampaya Fund for “such other purposes as may be hereafter directed by the President”; P.D. 1869 — Presidential Social Fund as he may determine). Ynot: confiscated carabeef to be disposed “as the officer may see fit” — discretion both dangerous and generous."],
  aid:"<span class='k'>“COMPLETE + STANDARD = CONCURRENT.”</span> Parang exam: kumpleto ang instructions (complete) at may grading rubric (standard). Kung kulang ang rubric, “run riot” ang delegate. 🐒",
  verb:"The discretion as to what the law shall be belongs only to Congress and cannot be delegated. The discretion as to how the law shall be enforced can be the subject of a lawful delegation."},

 {t:"Permissible delegations: ALING TEPLA", c:["Akbayan v. Aquino"],
  rule:"VALID delegates: (T) TARIFF powers — Art. VI, Sec. 28(2); (E) EMERGENCY powers — Art. VI, Sec. 23(2); (P) PEOPLE at large (initiative & referendum); (L) LOCAL governments; (A) ADMINISTRATIVE bodies.",
  xpn:["The tariff clause complies with BOTH tests: “within specified limits” & “subject to such limitations” = completeness; “within the framework of the national development program of the Government” = standard. This is also called the FLEXIBILITY CLAUSE in taxation."],
  xxpn:["Akbayan: even for a tariff treaty (JPEPA), if it is a TREATY, executive privilege (diplomatic negotiations) prevails over Congress's tariff authority."],
  aid:"<span class='k'>“ALING TEPLA”</span> — <b>T</b>ariff, <b>E</b>mergency, <b>P</b>eople, <b>L</b>ocal, <b>A</b>dministrative. Sabihin mo lang: “Aling Tepla, pwede ka bang mag-delegate?” 😄",
  verb:"Mnemonic: Aling TEPLA — Tariff powers, Emergency powers, People at large, Local governments, and Administrative bodies."},

 {t:"Emergency powers: Art. XII, Sec. 17 vs. Art. VI, Sec. 23(2)", c:["David v. Arroyo","Araneta v. Dinglasan","Ang Nars Party-List v. Executive Secretary"],
  rule:"Art. XII, Sec. 17 speaks of the emergency powers of the STATE (take over or direct operation of privately-owned public utilities/businesses affected with public interest). Art. VI, Sec. 23(2) is the more popular one: in times of war or other national emergency, Congress may BY LAW authorize the President, for a LIMITED PERIOD and subject to restrictions, to exercise powers necessary and proper to carry out a declared national policy. NOT SELF-EXECUTING — there must be a law.",
  xpn:["DAVID v. ARROYO: Gloria's proclamation arrogated emergency powers (searches, seizures, closing broadcast stations) → VOID. A proclamation does not confer powers; Art. XII, Sec. 17 refers to the STATE, not the President. Do not equate State with President."],
  xxpn:["THREE WAYS EMERGENCY POWERS TERMINATE: (1) expiration of the limited period; (2) sooner withdrawal by RESOLUTION of Congress; (3) if neither, upon the NEXT ADJOURNMENT of Congress. The 2nd is the ONE instance where a mere RESOLUTION operates as a law (to avoid the Araneta absurdity — a vetoed repealing bill would need 2/3 to override)."],
  aid:"<span class='k'>“3 TERMINATIONS: PERIOD, RESOLUTION, ADJOURNMENT.”</span> At <span class='k'>“STATE ≠ PRESIDENTE.”</span> 'Yan ang buong David v. Arroyo.",
  verb:"That provision speaks of emergency powers that the State may exercise. Do not equate the State with the President. For the President to exercise these powers, there has to be a prior law."},

 {t:"“Next adjournment” and regular vs. special sessions", c:["Araneta v. Dinglasan"],
  rule:"Art. VI, Sec. 15: regular session begins on the FOURTH MONDAY OF JULY. Special session: the President may call one AT ANY TIME (political question). During a REGULAR session Congress may legislate on ANYTHING (subject only to organic limitations). During a SPECIAL session, Congress is LIMITED to the subject for which the President called it.",
  xpn:["Consequence: during a regular session Congress can repeal emergency powers; during a special session it CANNOT, because that is outside the call."],
  xxpn:["For EMERGENCY POWERS, “next adjournment” = adjournment of the next REGULAR session (even if a special session intervened). For AD INTERIM APPOINTMENTS, it may be the intervening special session."],
  aid:"<span class='k'>“SPECIAL SESSION = ISANG AGENDA LANG.”</span> Parang meeting na may agenda: 'di ka pwedeng mag-raise ng ibang topic. 📋",
  verb:"During a special session, Congress is limited to the subject for which the President called the special session."},

 {t:"Ang Nars: only BILLS can become laws", c:["Ang Nars Party-List v. Executive Secretary"],
  rule:"A joint resolution CANNOT become a law even if it went through three readings, was printed and distributed, and was presented to the President. Only BILLS are subject to Art. VI, Sec. 26(2) and to the rule on presentment. Congress's internal rules cannot change this — Congress can change its own rules.",
  xpn:["Non-legislative powers are exercised through RESOLUTIONS: declaring a state of war, confirming a VP replacement, concurrence in a treaty, concurring in amnesty, proposing constitutional amendments."],
  aid:"<span class='k'>“BILL = LAW. RESOLUTION = RESOLUTION.”}</span> Kahit i-dress up mo pa ng 3 readings, hindi magiging law ang resolution.",
  verb:"Only bills can become laws."},

 {t:"Quasi-legislative power: the FOUR requisites", 
  rule:"A valid administrative rule requires: (1) the rule-making power must be AUTHORIZED (by the Constitution or by law); (2) the rule must NOT BE ULTRA VIRES (beyond the delegated authority); (3) the rule must be PROPERLY PROMULGATED (and published/registered, if it is a legislative rule); (4) the rule must be REASONABLE.",
  xpn:["Categories of rules: LEGISLATIVE rules (binding on all, need publication) and INTERPRETATIVE rules (no publication needed)."],
  aid:"<span class='k'>“A-U-P-R”</span> — <b>A</b>uthorized, not <b>U</b>ltra vires, <b>P</b>romulgated, <b>R</b>easonable. Parang APE-R. 🦍",
  verb:"The requisites: the rule-making power must be authorized; the administrative rule must not be ultra vires; it must be properly promulgated; and it must be reasonable."},

 {t:"First requisite — who can make the rules? Power of control (Araneta v. Gatmaitan)", c:["Araneta v. Gatmaitan","Villena v. Secretary of Interior","Manalang-Demigillo v. TIDCORP"],
  rule:"A law expressly gave the CABINET SECRETARY the power to make rules on trawl fishing, but the PRESIDENT promulgated them. VALID — basis: the power of CONTROL (Art. VII, Sec. 17) and the QUALIFIED POLITICAL AGENCY principle / ALTER EGO DOCTRINE (Villena): the act of the subordinate is presumptively the act of the principal, unless revoked or reprobated by the principal. Whatever the Cabinet Secretary can do, the President can do with greater efficacy.",
  xpn:["Note the REVERSE application: normally qualified political agency validates the act of the SUBORDINATE. Here, it validated the act of the PRINCIPAL against authority expressly given to the subordinate."],
  xxpn:["Manalang-Demigillo: Cabinet Secretaries sitting as ex officio TIDCORP directors is valid under Art. VII, Sec. 13 — related functions, ex officio, no additional salary."],
  aid:"<span class='k'>“ALTER EGO = ANINO.”}</span> Kung kaya ng secretary, kaya rin ng presidente — mas malakas pa nga. Pero pwede i-revoke ng principal.",
  verb:"Citing Villena v. Secretary of Interior, the act of the subordinate is presumptively the act of the principal, unless revoked or reprobated or voided by the principal."},

 {t:"Second requisite — ULTRA VIRES (the COMELEC traps)", c:["Fermin v. COMELEC","Republic Act No. 7941 (Party-List Act)","Buenafe v. Marcos"],
  rule:"An administrative rule cannot AMEND the law. FERMIN Issue 1: COMELEC added a THIRD ground (non-registration as a voter) to the two grounds for disqualification under Sec. 68 (election offenses; permanent residence abroad) → ULTRA VIRES. FERMIN Issue 2: COMELEC added “but not later than 5 days from the deadline for filing the COC” to the Sec. 78 25-day period → ULTRA VIRES, it shortened the period by as much as 20 days.",
  xpn:["RA 7941: substitution of party-list nominees is allowed only on THREE grounds — death, permanent incapacity, withdrawal of the nominee or his nomination. COMELEC added a FOURTH (false substitution / withdrawal of the party's nomination) → UNCONSTITUTIONAL."],
  xxpn:["CLC kwento: Chairman Brillantes admitted the “5 days” addendum stayed in the rules to reduce their workload — and even the SC has been misled into citing it (Buenafe v. Marcos)."],
  aid:"<span class='k'>“RULES CANNOT AMEND THE LAW.”}</span> Tatlong grounds lang sa substitution: <span class='k'>D-P-W</span> — Death, Permanent incapacity, Withdrawal. Kung magdagdag ang COMELEC = ultra vires.",
  verb:"COMELEC Rules cannot amend law."},

 {t:"Third requisite — proper promulgation: ONAR registration", 
  rule:"For LEGISLATIVE rules (binding on all), mere publication is NOT enough — the rule must also be FILED with the Office of the National Administrative Register (ONAR) at the UP Law Center. Otherwise, it is UNENFORCEABLE — even if published, even if known and followed for 15 years (no estoppel).",
  xpn:["PENAL RULES have SPECIAL requisites: (1) the law must make violation of the RULE punishable (not just violation of the law); (2) the law must PRESCRIBE the imposable penalty; (3) the rule must be published. LTFRB's P1-million-per-month fine on Uber had no legal basis — “hindi imbento lang.”"],
  xxpn:["JUDGE VILLANUEVA v. JBC EXCEPTION: the ONAR requirement applies only to administrative bodies covered by the Administrative Code. The JBC is an independent entity NOT covered — so its rules need not be registered."],
  aid:"<span class='k'>“PUBLISH + ONAR = ENFORCEABLE.”</span> Walang ONAR, walang bisa — parang OR na 'di rehistrado. 🧾 At sa penal rules: <span class='k'>“LAW MUST SAY: BAWAL AT MAGKANO.”</span>",
  verb:"Even published rules must be registered in the ONAR. Failing this, despite publication, the rule not registered with the ONAR shall be unenforceable."},

 {t:"Fourth requisite — reasonableness (due process & equal protection)", c:["GMA v. SEC"],
  rule:"Reasonableness is tested under SUBSTANTIVE DUE PROCESS and the EQUAL PROTECTION CLAUSE: does it promote the public interest in general rather than a particular class? Is the method reasonably necessary and not unduly oppressive? Equal protection guarantees EQUALITY AMONG EQUALS, not absolute equality. Discrimination is allowed if there is a VALID CLASSIFICATION and a SUBSTANTIAL DISTINCTION (which depends on the purpose of the law).",
  xpn:["Generics Law illustration: requiring a full-time PHARMACIST is reasonable (consumer protection). Requiring a full-time LAWYER would be unreasonable.", "GMA v. SEC: 1/4 of 1% fee on increases in authorized capital stock is fine — but on a ₱10B increase it becomes unreasonable / unduly oppressive."],
  aid:"<span class='k'>“PHARMACIST = OK. LAWYER = LOL.”}</span> At <span class='k'>“EQUAL PROTECTION = EQUAL AMONG EQUALS.”}</span>",
  verb:"Equal Protection Clause does not guarantee equality, but only equality among equals."},

 {t:"Quasi-judicial power: jurisdiction + due process", c:["Simon v. CHR","Cariño v. CHR","Guevarra v. COMELEC","Bedol v. COMELEC"],
  rule:"Two segments: (1) there must be JURISDICTION (conferred by law — follow what the law says); (2) there must be DUE PROCESS (notice + hearing; hearing need not be trial-type — quasi-judicial proceedings may be summary, decided on position papers). Source of the quasi-judicial power of ALL THREE constitutional commissions: Art. IX-A, Sec. 6 (each Commission en banc may promulgate its own rules of procedure, provided they do not diminish, increase or modify substantive rights).",
  xpn:["CHR: has NO quasi-judicial power (Cariño), cannot issue cease-and-desist orders or injunctions (Simon). It may only adopt its own internal rules of procedure.", "NCIP: has authority over disputes within the SAME indigenous community; disputes between DIFFERENT indigenous cultural communities go to the COURTS."],
  aid:"<span class='k'>“JURISDICTION + DUE PROCESS.”}</span> At <span class='k'>“CHR = CHISMIS LANG (walang adjudication).”}</span> Cease-and-desist = walang powers.",
  verb:"A writ of injunction or cease-and-desist order partakes of the character of an ancillary competence, basically belonging to courts and, when properly delegated, to quasi-judicial bodies."},

 {t:"Ang Tibay rights and their limits", c:["Ang Tibay v. CIR","Santos v. Guo","Estrada v. Ombudsman","GSIS v. CA"],
  rule:"Ang Tibay lays down the cardinal requirements of administrative due process — including that quasi-judicial bodies must STATE THE FACTS AND THE LAW in their decisions. Review of a preliminary investigation is by RULE 65 (certiorari), NOT Rule 43, because a preliminary investigation is not a quasi-judicial proceeding.",
  xpn:["Ang Tibay rights do NOT apply to preliminary investigations (Santos v. Guo) — a PI only determines probable cause; there is no final and conclusive adjudication of the parties' rights.", "Estrada v. Ombudsman: failure to furnish the counter-affidavits of co-respondents violated his Ang Tibay rights."],
  aid:"<span class='k'>“PI = PROBABLE CAUSE LANG, HINDI PANALO.”}</span> Kaya Rule 65, hindi Rule 43. At <span class='k'>“QUASI-JUDICIAL = MAY PANALO. PI = WALA.”}</span>",
  verb:"In a quasi-judicial proceeding, there is a final and conclusive pronouncement or adjudication as to the rights of the parties. Nothing of that sort happens in a preliminary investigation."},

 {t:"Primary jurisdiction and prior resort", c:["Euro-Med Laboratories v. Province of Batangas"],
  rule:"Rationale: EXPEDIENCY — the administrative body has greater expertise. If there is a concurrence of jurisdiction between an administrative body and a court, the ADMINISTRATIVE BODY PREVAILS. When resort is made to it, it acquires PRIMARY JURISDICTION. Primary jurisdiction CANNOT be the subject of ESTOPPEL OR WAIVER.",
  xpn:["Euro-Med: Province of Batangas participated in the RTC trial, but COA still had primary jurisdiction over the money claim → refile with COA. Estoppel does not lie."],
  xxpn:["COMPLICATION — two or more administrative bodies with concurrent jurisdiction: WHICHEVER ACQUIRES JURISDICTION FIRST RETAINS IT to the final conclusion (e.g., DepEd/CHED/BOR vs. Ombudsman; CSC vs. Ombudsman for teachers). The Ombudsman may deputize and adopt the adjudication."],
  aid:"<span class='k'>“FIRST COME, FIRST SERVE.”}</span> At <span class='k'>“PRIMARY JURISDICTION = WALANG ESTOPPEL.”}</span> Kahit umattend sila ng trial, hindi 'yon waiver.",
  verb:"Primary jurisdiction cannot be the subject of estoppel or waiver."},

 {t:"Exhaustion of administrative remedies", c:["Angeles v. Gaite","Moran v. Office of the President"],
  rule:"Rooted in the power of CONTROL (Art. VII, Sec. 17). If the law provides appellate remedies within the executive branch, you must EXHAUST them; going to court mid-way gets the case dismissed for failure to state a cause of action.",
  xpn:["BUT the power of control is NOT absolute in this context: Angeles v. Gaite & Moran v. Office of the President — exhaustion is required ONLY WHEN SO REQUIRED BY LAW, because a law or even a rule of court can provide otherwise. (E.g., if the law says you may go to court from the Secretary's decision, you need not go all the way to the President.)"],
  aid:"<span class='k'>“EXHAUST MUNA — PERO KUNG SABI NG LAW, DERETSO NA.”}</span> Ang rule of control, in this sense, is not absolute.",
  verb:"The doctrine of exhaustion of administrative remedies should be observed only when so required under the law because law or even a rule of court can provide otherwise."}
]},

{
id:"powers", n:14, date:"Nov. 12", icon:"💪",
title:"The Three Fundamental Powers of the State",
sub:"Police power, eminent domain, taxation. Pareho silang inherent at legislative in character — ang pinagkaiba ay subject, purpose, at compensation.",
rules:[
 {t:"Inherent, legislative in character, with a concomitant duty of compensation", 
  rule:"All three are INHERENT in the State (no need for express conferment; any constitutional mention is a LIMITATION on their exercise). All three are LEGISLATIVE in character — e.g., expropriation by an LGU must be through an ORDINANCE, never a resolution. All three carry a CONCOMITANT DUTY to provide equivalent compensation for the rights surrendered.",
  xpn:["The basic justification for all three: the COMMON GOOD / public purpose. Balance: the Bill of Rights tempers them — sometimes the BOR wins, sometimes the State prevails. There is no fixed winner."],
  aid:"<span class='k'>“INHERENT + LEGISLATIVE + COMPENSATION = ALL THREE.”}</span> At <span class='k'>“ORDINANCE, HINDI RESOLUTION.”}</span>",
  verb:"Inherent in the state; there is no need for express conferment in law or constitution. If any in the Constitution, it will only prescribe limitations of its exercise."},

 {t:"WHO may exercise them (delegation)", c:["More Power v. Panay Electric"],
  rule:"POLICE POWER and TAXATION may be delegated only to GOVERNMENT agents/officers (LGUs via LGC Sec. 16; the President via EOs). EMINENT DOMAIN may be delegated even to PRIVATE or QUASI-PUBLIC corporations (MERALCO for electric posts, PLDT for underground cables) — provided there is public interest.",
  xpn:["More Power v. Panay Electric: a new franchisee may expropriate the distribution assets. Expropriation of property ALREADY DEVOTED TO PUBLIC USE is allowed — even for the same public use — because the property will still be for public use."],
  aid:"<span class='k'>“ED = PWEDENG PRIVATE. POLICE/TAX = GOV'T LANG.”}</span> At <span class='k'>“PUBLIC USE PA RIN = PWEDE I-EXPROPRIATE ULIT.”}</span>",
  verb:"Who can be delegates of the power of eminent domain? Can be delegated even to private corporations, quasi public corporations."},

 {t:"PURPOSE of the taking — the key differentiator", 
  rule:"TAXATION: taking of MONEY; the government must convert it into something wholesome (infrastructure, services). EMINENT DOMAIN: taking of PROPERTY for PUBLIC USE — must be converted to public use (school, park). POLICE POWER: taking for the purpose of DESTRUCTION — no need to convert to something wholesome, and NO compensation needed.",
  xpn:["Dilapidated building about to collapse → may be demolished; no compensation. American case: the mayor blew up two apartment buildings to stop a fire from spreading; the owner of the last building demanded just compensation — NO, because the purpose of the taking was destruction by necessity."],
  aid:"<span class='k'>“TAX = PERA. ED = LUPA. POLICE = GIBO.”}</span> Pag giba, wala nang bayad — 'yun ang point.",
  verb:"Police power — taking for purely purposes of destruction. This would already satisfy the requirements of police power. There would not be necessarily a conversion of the thing taken to something wholesome."},

 {t:"COMPENSATION — what each requires", 
  rule:"TAXATION: tangible compensation (infrastructure, services). EMINENT DOMAIN: JUST COMPENSATION. POLICE POWER: if a right is surrendered, the State need not return anything tangible — it is enough that the person has the altruistic feeling of having contributed to the community.",
  xpn:["Small Landowners Association: agrarian reform is eminent domain, and payment may be in government BONDS (not cash) because there was a greater POLICE POWER objective — giving landless farmers land."],
  aid:"<span class='k'>“POLICE = FEELING. ED = PERA (JUST COMP). TAX = PROJECT.”}</span> 😄",
  verb:"Police power — if there be surrender of rights, the state does not need to return something tangible for compensation."},

 {t:"Police power used as the umbrella for the other two powers", c:["Lutz v. Araneta","Osmeña v. Orbos","Small Landowners v. DAR"],
  rule:"Police power is the “most demanding” — it can use taxation and eminent domain as mere INSTRUMENTS to attain its goals. Lutz: sugar stabilization fund (taxation) to keep the sugar industry viable. Osmeña v. Orbos: oil price stabilization fund to keep oil players afloat. Small Landowners: agrarian reform (eminent domain) to achieve a police power objective.",
  xpn:["Police power is the most PERVASIVE (covers property, liberty and life), the most DEMANDING, and the least limited. Taxation covers only property rights."],
  aid:"<span class='k'>“POLICE = BOSS. TAX & ED = EMPLEADO.”}</span> Ginagamit sila para sa mas malaking goal.",
  verb:"Most demanding: can use the other 2 fundamental powers as mere instruments for attainment of police power goals."},

 {t:"Intrinsic validity of a police power measure", c:["Banana Planters v. Mosqueda"],
  rule:"To exercise police power, you need a LAW that is INTRINSICALLY VALID: (1) LAWFUL PURPOSE, and (2) LAWFUL MEANS — which requires both that the means are REASONABLY NECESSARY to achieve the objective AND that even if reasonably necessary, the means are NOT UNDULY OPPRESSIVE.",
  xpn:["Banana Planters: banning aerial spraying is for a valid environmental purpose and land methods are less dangerous, BUT it was UNDULY OPPRESSIVE — because of the costs and because the plantation owners were given only 3 months to convert. Unconstitutional."],
  aid:"<span class='k'>“PURPOSE + MEANS (NECESSARY & NOT OPPRESSIVE).”}</span> 'Yung 3 months na deadline ang pumatay sa batas — hindi ang purpose.",
  verb:"Lawful purpose; lawful means — reasonably necessary for the achievement of the objective AND even if reasonably necessary, the means must not be unduly oppressive."},

 {t:"Substantive due process: laws are oppressive but not necessarily unconstitutional", 
  rule:"All laws are “oppressive” in the sense that they suppress some rights — that alone does not make them unconstitutional. A law is void under substantive due process only when it is UNDULY oppressive. Deprivation of property requires due process; the test is reasonableness.",
  xpn:["Lung Center v. Quezon City: property tax exemption of the Lung Center was upheld on the basis of the charitable character of the institution — tax exemptions for charitable/religious/educational institutions (Art. VI, Sec. 28(3)) must be ACTUALLY, DIRECTLY AND EXCLUSIVELY used for those purposes."],
  aid:"<span class='k'>“LAHAT OPPRESSIVE. KONTI LANG UNDULY.”}</span>",
  verb:"All laws are oppressive in the sense that they contain or suppress our rights."}
]},

{
id:"economics", n:15, date:"Nov. 12 & 17", icon:"🏭",
title:"Economic Provisions (Art. XII) & Lands of the Public Domain",
sub:"Dito ang 60-40, ang Regalian doctrine, at ang classic trap: ED delays to aliens. 'Yung “qualified Philippine corporation” — madalas tanungin.",
rules:[
 {t:"“Effectively controlled by Filipinos” is NOT self-executing", c:["Espina v. Zamora","Ichong v. Fernandez"],
  rule:"Art. II, Sec. 19 (“a self-reliant and independent national economy effectively controlled by Filipinos”) is only a GUIDELINE for legislation, not a source of substantive rights. The Retail Trade Liberalization Act allowing foreigners was upheld: the presence of foreign capital does not make the economy not independent — foreign investments boost the economy.",
  xpn:["Ichong v. Fernandez (retail trade nationalization) was upheld as valid police power, but that law has since been repealed."],
  aid:"<span class='k'>“FILIPINO FIRST = GUIDELINE, HINDI BATAS.”}</span>",
  verb:"The Court said this is not self-executing. It is not a source of substantive rights, it is only a guideline for legislation."},

 {t:"Qualified Philippine corporation: 60-40, and the 60% must be VOTING shares", c:["Gamboa v. Teves","Roy v. SEC","Narra Nickel v. Redmond"],
  rule:"A qualified Philippine corporation is at least 60% Filipino-owned. GAMBOA/ROY: the 60% Filipino shares must be VOTING shares — only then do Filipinos have CONTROL. NARRA NICKEL: in determining compliance, apply the CONTROL TEST; the GRANDFATHER RULE may also apply; the registered Filipino shareholder must have full beneficial use of the shares.",
  xpn:["Asked TWICE in the Political Law Bar. This is a must-know. The 40% foreign equity is allowed but cannot control."],
  aid:"<span class='k'>“60 MUST BE VOTING.”}</span> Walang kwenta ang 60% kung non-voting — parang 60% ng sinehan pero wala kang remote. 📺",
  verb:"60% shares in the names of PH shareholders must be voting shares. This is the only way that Filipinos can have control over the corporation."},

 {t:"Natural resources: State ownership, and the 4th & 5th paragraph difference", c:["Ocampo v. Arroyo","La Bugal v. Ramos","Resident Marine Mammals v. Reyes"],
  rule:"Art. XII, Sec. 2: all lands of the public domain, waters, minerals, coal, petroleum, other mineral oils, forces of potential energy, fisheries, forests/timber, wildlife, flora and fauna, and other natural resources are OWNED BY THE STATE. Except agricultural lands, they cannot be alienated. Exploration, development and utilization are under the FULL CONTROL AND SUPERVISION of the State — directly, or via co-production, joint venture, or production-sharing agreements with Filipino citizens or corporations at least 60% Filipino-owned, for 25 years renewable for another 25.",
  xpn:["PARAGRAPHS 1–3: State control; agreements only with QUALIFIED FILIPINO corporations. PARAGRAPHS 4–5: the PRESIDENT may enter into agreements with FOREIGN-OWNED corporations, but only for (a) technical or financial assistance, (b) LARGE-SCALE exploration/development of minerals, petroleum and mineral oils, (c) according to terms provided by LAW, and he must NOTIFY CONGRESS within 30 days."],
  xxpn:["OCAMPO v. ARROYO: the President CANNOT enter into a treaty with a foreign STATE for the exploration/development/utilization of our natural resources — his treaty-making power does not extend that far. Only with qualified LOCAL corporations.", "WATER RIGHTS: for irrigation, water supply, fisheries, industrial uses (other than development of water power) → Filipinos/qualified corps only. BUT water as a source of POWER (hydroelectric) → foreign corporations are allowed.", "SERVICE CONTRACTS: potentially constitutional if compliant with paragraphs 4 & 5 (La Bugal; Resident Marine Mammals). In those cases they failed compliance."],
  aid:"<span class='k'>“1-3 = FILIPINO. 4-5 = PRESIDENT + FOREIGN + LAW + NOTIFY.”}</span> At <span class='k'>“TUBIG PARA SA LAKAS = FOREIGN OK. TUBIG PARA SA TUBIG = FILIPINO ONLY.”}</span> 💧⚡",
  verb:"The president, despite his treaty making authority, is bereft of power to enter into stipulations covering exploration, development, and utilization of natural resources with foreign states."},

 {t:"Lands of the public domain: 4 classifications & the Regalian doctrine", c:["Cruz v. DENR","Pasig Rizal v. Republic"],
  rule:"Four classifications: (1) agricultural, (2) forest or timber, (3) mineral lands, (4) national parks. REGALIAN DOCTRINE: whatever is not private is presumed owned by the State. EXCEPTION: NATIVE TITLE — land held by the claimant since time immemorial (Pasig Rizal v. Republic).",
  xpn:["ANCESTRAL DOMAIN is NOT public domain — it is PRIVATE PROPERTY reserved for indigenous cultural communities (Cruz v. DENR).", "Lands of the public domain may be RECLASSIFIED by presidential proclamation or DENR certification that the land is no longer for public use — after which it may be conveyed; but before conveyance, ANOTHER DENR certification is required that it remains no longer for public use."],
  aid:"<span class='k'>“AFMN”</span> — Agricultural, Forest, Mineral, National park. At <span class='k'>“REGALIAN = STATE. EXCEPT: NATIVE TITLE + ANCESTRAL DOMAIN.”}</span>",
  verb:"Regalian Doctrine: whatever is not private is presumed to be owned by the State. Exception: native title."},

 {t:"Alienable lands & the 1,000 / 500 / 12 hectare limits", 
  rule:"Alienable lands of the public domain are limited to AGRICULTURAL lands. Private corporations/associations may hold alienable public lands only by LEASE, for 25 years renewable for 25 more, not exceeding 1,000 hectares. Citizens may lease not more than 500 hectares, or ACQUIRE not more than 12 hectares by purchase, homestead or grant.",
  xpn:["Only agricultural lands of the public domain may be alienated. Forest/timber, mineral lands and national parks may not."],
  aid:"<span class='k'>“CORP = 1,000 LEASE ONLY. CITIZEN = 500 LEASE, 12 OWN.”}</span> Tandaan: 'yung 12 hectares, yun lang ang pwedeng maging SA'YO.",
  verb:"Alienable lands of the public domain shall be limited to agricultural lands."},

 {t:"Art. XII, Sec. 7 — aliens cannot own private land (and its nuances)", c:["Corporation v. Pulido","Keppel v. PNOC"],
  rule:"Save by HEREDITARY SUCCESSION, no private lands shall be transferred or conveyed except to individuals, corporations or associations QUALIFIED to acquire or hold lands of the public domain. Basic rule: aliens cannot own or register real property in their own name.",
  xpn:["NUANCE 1 — CONDOMINIUM ACT: foreigners may own CONDOMINIUM UNITS so long as the land and the condominium corporation are owned by a qualified Filipino corporation; foreign ownership of units may be up to 40% (40 of 100 units).", "NUANCE 2 — AFAM + Filipina spouse: the foreigner who paid for the house but registered it in the Filipina's name CANNOT claim it via implied trust. “Basta alien ka, you cannot register real property in your name.”", "NUANCE 3 — an ordinance granting foreign investors the right to buy/register real property is UNCONSTITUTIONAL, even as a “thank you” for 5 years of investment.", "NUANCE 4 — if an alien sells the land to a Filipino, past registration is IMMATERIAL; what counts is who is the registered owner at the point of conflict."],
  xxpn:["CORPORATION v. PULIDO: a 50-year lease renewable for another 50 years at the LESSEE's option, where all acts of dominion passed to the foreign lessee, is UNCONSTITUTIONAL — it grants indirect dominion to aliens.", "KEPPEL v. PNOC: remanded, but only to determine the citizenship of the lessee."],
  aid:"<span class='k'>“ALIEN = HINDI PWEDENG MAY-ARI. CONDO UNIT = PWEDE (40%).”}</span> At <span class='k'>“IMPLIED TRUST? WALA. LOL.”}</span> 😅",
  verb:"Save in cases of hereditary succession, no private lands shall be transferred or conveyed except to individuals, corporations, or associations qualified to acquire or hold lands of the public domain."},

 {t:"Art. XII, Sec. 8 — former natural-born citizens (now RA 8179)", c:["RA 8179 (Foreign Investment Act)"],
  rule:"A natural-born citizen who lost Philippine citizenship may be a transferee of private lands, subject to limitations provided by law. Implemented by the FIA: urban land up to 1,000 sq.m.; rural land up to 1 hectare.",
  xpn:["ONLY former NATURAL-BORN citizens. A naturalized Filipino who later became a naturalized American (and thereby renounced) CANNOT avail of it."],
  aid:"<span class='k'>“1,000 SQM BAHAY. 1 HECTARE BUKID. NATURAL-BORN LANG.”}</span>",
  verb:"A natural-born citizen of the Philippines who has lost his Philippine citizenship may be a transferee of private lands, subject to limitations provided by law."},

 {t:"Public utilities: franchise rules (Art. XII, Sec. 11)", c:["RCPI","Hontiveros-Baraquel v. Toll Regulatory Board"],
  rule:"No franchise/certificate/authorization for a public utility except to Filipino citizens or corporations at least 60% Filipino-owned; it cannot be EXCLUSIVE in character nor for more than 50 years; it is subject to amendment, alteration or repeal by Congress when the common good requires. All executive and managing officers must be Filipino citizens; foreign participation in the governing body is limited to their proportionate share in capital.",
  xpn:["Franchises are contracts between the State and the holder, and would ordinarily be protected by the NON-IMPAIRMENT clause — BUT Sec. 11 expressly provides that they are subject to alteration/amendment/repeal. So the non-impairment protection is expressly removed.", "The franchising authority of Congress CAN be delegated (RCPI; Hontiveros-Baraquel) — hence the LTFRB and Certificates of Public Convenience."],
  aid:"<span class='k'>“60-40, 50 YEARS, HINDI EXCLUSIVE, PWEDENG BAGUHIN.”}</span> At <span class='k'>“FRANCHISE = CONTRACT PERO PWEDENG AMEND.”}</span>",
  verb:"Neither shall any such franchise or right be granted except under the condition that it shall be subject to amendment, alteration, or repeal by the Congress when the common good so requires."},

 {t:"Monopolies, BSP, foreign loans & the Anti-Dummy Law", c:["Geo Samar v. DOTC"],
  rule:"Art. XII, Sec. 19: the State shall regulate or prohibit monopolies when public interest requires; combinations in restraint of trade are not allowed. A business monopoly is NOT necessarily unconstitutional. Sec. 20: Congress shall establish an independent central monetary authority (BSP); the majority of the governing board must come from the PRIVATE SECTOR and must be natural-born Filipinos.",
  xpn:["GEO SAMAR: bundling the capital and resources of several companies to meet a huge bid requirement is NOT an illegal monopoly or combination in restraint of trade — perfectly normal for corporations to group together."],
  xxpn:["Sec. 21 (FOREIGN LOANS): may only be incurred IN ACCORDANCE WITH LAW and the regulation of the monetary authority; must be on the basis of PRIOR STATUTORY AUTHORITY, and upon the prior recommendation of the BSP. Bills increasing the public debt must originate in the House. Sec. 22: circumvention is punishable — enforced by the ANTI-DUMMY LAW."],
  aid:"<span class='k'>“MONOPOLY ≠ AUTO-ILLEGAL.”}</span> At <span class='k'>“FOREIGN LOAN = LAW + BSP RECOMMENDATION.”}</span>",
  verb:"Business monopoly is not necessarily unconstitutional."},

 {t:"GOCCs by special charter, private corps by general law (Art. XII, Sec. 16)", 
  rule:"Congress shall NOT, except by GENERAL LAW, provide for the formation, organization or regulation of PRIVATE corporations. But GOVERNMENT-OWNED OR CONTROLLED CORPORATIONS may be created or established by SPECIAL CHARTERS in the interest of the common good and subject to the test of ECONOMIC VIABILITY.",
  xpn:["This is the anchor for the Leeman v. Gordon problem: a special law creating an entity may indicate a GOCC — but the Court will still look at the FUNCTIONS."],
  aid:"<span class='k'>“PRIVATE = GENERAL LAW (SEC). GOCC = SPECIAL CHARTER.”}</span>",
  verb:"Government-owned or controlled corporations may be created or established by special charters in the interest of the common good and subject to the test of economic viability."},

 {t:"Filipino First & cooperatives", 
  rule:"Art. XII, Sec. 12: preferential use of FILIPINO LABOR, DOMESTIC MATERIALS and LOCALLY PRODUCED GOODS. Sec. 13: trade policy based on EQUALITY AND RECIPROCITY. Sec. 15: Congress shall create an agency to promote cooperatives as instruments of social justice and economic development.",
  xpn:["The cooperative provision addresses a real failure of land reform: giving land to a farmer without capital leads to borrowing from the former hacendero, non-payment, and return to tenancy."],
  aid:"<span class='k'>“FILIPINO FIRST: LABOR, MATERIALS, GOODS.”}</span> At <span class='k'>“COOP = SOLUSYON SA TENANCY.”}</span>",
  verb:"The State shall promote the preferential use of Filipino labor, domestic materials and locally produced goods."}
]},

{
id:"environment", n:16, date:"Nov. 17", icon:"🌱",
title:"Environment, Family, Youth & Privacy",
sub:"Oposa, writ of kalikasan, precautionary principle, at ang Imbong v. Ochoa traps. Madaling puntos dito — 'wag lang i-overthink.",
rules:[
 {t:"Right to a balanced and healthful ecology — self-executing and fundamental", c:["Oposa v. Factoran","MMDA v. Concerned Residents of Manila Bay"],
  rule:"Art. II, Secs. 15 & 16: the State shall protect and advance the right of the people to a balanced and healthful ecology. These are FUNDAMENTAL RIGHTS, which is why a FACIAL challenge is allowed. Per Oposa, they are also SELF-EXECUTING.",
  xpn:["CLC reality check: “this is meaningless naman” — you still need implementing laws to get real relief. But we cannot disregard the Court's statement that they are self-executing."],
  xxpn:["MMDA v. Concerned Residents: the Court issued a CONTINUING MANDAMUS / continuing writ of execution to enforce environmental laws. This is not intrusion into executive enforcement — the Court is enforcing its own judgment."],
  aid:"<span class='k'>“ECOLOGY = FUNDAMENTAL = FACIAL CHALLENGE OK.”}</span> At <span class='k'>“CONTINUING MANDAMUS = JUDGMENT ENFORCEMENT.”}</span>",
  verb:"While we recognize the right to health and balanced and healthful ecology, these are fundamental rights. For which reason, the facial challenge was accepted by the Courts."},

 {t:"Writ of Kalikasan — the 3 requisites and substantial evidence", 
  rule:"Source: Art. VIII, Sec. 5(5) — the SC's power to promulgate rules for the enforcement of constitutional rights. Requisites: (1) allegation of ACTUAL OR POTENTIAL environmental degradation; (2) caused by GOVERNMENT OR PRIVATE PARTIES; (3) the degradation affects MORE THAN ONE (at least two) PROVINCES OR CITIES. Requirement of proof: SUBSTANTIAL EVIDENCE — mere speculation is not enough.",
  xpn:["Illustration: a water company laid out pipes; residents feared seepage would endanger the water supply, but presented no proof → petition DISMISSED, no writ.", "West Condominium Tower: the whole building was closed due to gas leaks in the basements."],
  aid:"<span class='k'>“1-DEGRADATION, 2-WHO, 3-TWO PROVINCES.”}</span> At <span class='k'>“SUBSTANTIAL EVIDENCE, HINDI CHISMIS.”}</span>",
  verb:"Substantial evidence is required. Mere speculation cannot be basis for the granting of this writ."},

 {t:"The precautionary principle (2019 Bar)", c:["ISAAA v. Greenpeace Southeast Asia (BT Talong)"],
  rule:"If there are INCONCLUSIVE SCIENTIFIC FINDINGS on an environmental issue, the State is justified in pursuing the MOST COST-EFFECTIVE methods to address the environmental degradation — i.e., stay on the side of caution. Applied in the BT Talong (genetically modified eggplant) case: the writ was issued, then withdrawn when the production stopped (moot).",
  xpn:["Only 10 pages of the decision were legal, per CLC — the rest was science. 😅"],
  aid:"<span class='k'>“PAG MALABO, PILIIN ANG SAFE.”}</span> Parang umuulan: kung hindi mo sure kung uulan, mag-payong ka na. ☔",
  verb:"If there were inconclusive scientific findings on the environmental issue, the State would be justified in pursuing the most cost effective methods to address the environmental degradation."},

 {t:"Family & youth: Imbong v. Ochoa", c:["Imbong v. Ochoa"],
  rule:"Art. II, Sec. 12: the State recognizes the sanctity of family life and equally protects the life of the MOTHER and the life of the UNBORN FROM CONCEPTION. Sec. 13: vital role of the youth in nation-building. Imbong upheld: (1) the mandatory family planning seminar for marriage license applicants — NO compulsion to use any method, hence no religious freedom violation; (2) the 48-hour pro bono service for PhilHealth accreditation — NOT involuntary servitude, because there is no compulsion and the accreditation is merely an INCENTIVE.",
  xpn:["TWO PROVISIONS STRUCK DOWN: (1) a provision allowing EITHER SPOUSE to undergo an RH procedure without the other's consent — violates the family as a basic autonomous social institution and Art. XV, Sec. 1 (mutual decision of spouses); (2) a provision allowing MINORS to undergo further RH methods WITHOUT PARENTAL CONSENT — defeats the primary and natural right of parents in rearing the youth."],
  aid:"<span class='k'>“SEMINAR OK. BONDSERVISYO OK. SECRET SPOUSE = NO. SECRET MINOR = NO.”}</span>",
  verb:"There is no compulsion for you to adopt or apply any of the methods that would be discussed in the class — therefore, no intrusion on religious freedom."},

 {t:"Abortifacients vs. contraception", 
  rule:"Life begins at CONCEPTION — the moment the egg meets the sperm and a zygote is (can be) formed. Any method that PREVENTS THE MEETING of egg and sperm is allowed. Any method, drug or procedure that EXPELS a FORMED ZYGOTE from the womb is abortion — still illegal.",
  xpn:["This is the constitutional basis: “equally protect the life of the mother and the life of the unborn from conception.”"],
  aid:"<span class='k'>“PREVENT OK. EXPEL = ABORTION.”}</span> Dalawang P: <b>P</b>revent = pwede. <b>E</b>xpel = bawal.",
  verb:"Any method or procedure that prevents the meeting of the egg and the sperm — that's okay. But any method, drug, or procedure that expels a formed zygote from the womb, that is abortion, and that is still illegal."},

 {t:"Three categories of privacy", c:["Vivares v. St. Theresa's College"],
  rule:"Per J. Puno's speech in Vivares: (1) SITUATIONAL/LOCATIONAL privacy — Art. III, Sec. 2 (persons, houses, papers, effects); (2) INFORMATIONAL privacy — Art. III, Sec. 3(1) (papers and effects; communication and correspondence); (3) DECISIONAL privacy — relevant to Art. II, Secs. 12 & 13, and it is the newest contentious category (e.g., social media).",
  xpn:["The right to marry has been recognized as a fundamental right (Capiz Cadin v. Brent), but the same-sex marriage challenge failed in Falcis v. Civil Registrar."],
  aid:"<span class='k'>“S-I-D”</span> — <b>S</b>ituational, <b>I</b>nformational, <b>D</b>ecisional. Tatlong pinto ng privacy. 🚪",
  verb:"There are three categories of privacy: situational/locational privacy, informational privacy, and decisional privacy."}
]},

{
id:"elections", n:17, date:"Nov. 17 & 19", icon:"🗳️",
title:"Election Law — Eligibility, Disqualification & COCs",
sub:"Pinaka-marabang topic. Sec. 68 vs. Sec. 78, ang “de jure vs de facto” effect, at ang second-placer rule na MALI ang tawag.",
rules:[
 {t:"Who has jurisdiction over contests", 
  rule:"COMELEC: exclusive ORIGINAL jurisdiction over contests relating to elections, returns and qualifications of ELECTIVE REGIONAL, PROVINCIAL and CITY officials. APPELLATE jurisdiction over MUNICIPAL officials decided by RTC (courts of general jurisdiction) and BARANGAY officials decided by MTC (courts of limited jurisdiction).",
  xpn:["Electoral tribunals: SET (Senate), HRET (House), PET (President/VP) — sole judges of contests relating to the election, returns and qualifications of their respective Members."],
  aid:"<span class='k'>“REGIONAL-PROVINCIAL-CITY = COMELEC. MUNICIPAL = RTC. BARANGAY = MTC.”}</span>",
  verb:"For provincial, city and regional officials — COMELEC. Other officials, municipal officials — RTC. Barangay — MTC."},

 {t:"When does HRET/SET jurisdiction begin? (Reyes v. COMELEC)", c:["Reyes v. COMELEC","BOAC v. COMELEC","Limkaichong v. COMELEC"],
  rule:"THREE CUMULATIVE requisites before one becomes a MEMBER and the electoral tribunal's exclusive jurisdiction is triggered: (1) VALID PROCLAMATION, (2) TAKING OF A PROPER OATH, (3) ASSUMPTION INTO OFFICE. If any is missing, the ET's jurisdiction is never activated and COMELEC retains jurisdiction to enforce its disqualification resolution.",
  xpn:["REYES: proclamation was VOID (it violated a final COMELEC En Banc resolution cancelling her COC that was never restrained by a Supreme Court TRO); her initial oath was IMMATERIAL (no vacancy yet — the term only began June 30; cannot assume an office not yet vacant); her second oath was not a PROPER oath (must be before the SPEAKER in OPEN SESSION — and it was the outgoing Speaker)."],
  xxpn:["CLC finds this absurd: by June 30 there is no Speaker yet because Congress convenes on the fourth Monday of July. But the doctrine stands.", "Limkaichong: an UNPROMULGATED decision is not a decision. A press release before promulgation is meaningless — the Justices may still change their minds."],
  aid:"<span class='k'>“P-O-A”</span> — <b>P</b>roclamation, <b>O</b>ath, <b>A</b>ssumption. Kulang ang isa, COMELEC pa rin ang boss.",
  verb:"Acquiring membership status requires three cumulative prerequisites: a valid proclamation, the taking of a proper oath of office, and valid assumption into office."},

 {t:"Current ET deadlines (changed because of Reyes)", 
  rule:"HRET: election protest/quo warranto within 15 DAYS from JUNE 30; if assumption into office happened later, 15 days from ASSUMPTION. SET: election protest within 30 days from assumption; quo warranto within 15 days from assumption. PET: election protest within 30 days from PROCLAMATION; quo warranto within 10 days from PROCLAMATION (unchanged).",
  xpn:["This is an exam-friendly table. The PET deadlines did NOT change."],
  aid:"<span class='k'>“HRET 15 (assumption). SET 30/15 (assumption). PET 30/10 (proclamation).”}</span>",
  verb:"HRET — within 15 days from assumption into office. SET — 30 days (protest) and 15 days (quo warranto) from assumption into office. PET — 30 days and 10 days from proclamation."},

 {t:"Eligibility is a CONTINUING requirement; you must also show NO disqualifications", c:["Chua v. COMELEC","Marcos v. Robredo"],
  rule:"Eligibility for an elective office must be possessed at the time of election/assumption into office, and it is a CONTINUING requirement. Possession of qualifications is NOT enough — the candidate must also show that he has NONE of the disqualifications.",
  xpn:["Congress has the continuing power to legislate ADDITIONAL disqualifications."],
  aid:"<span class='k'>“QUALIFIED ≠ ELIGIBLE.”}</span> Kailangan may qualifications AT walang disqualifications.",
  verb:"Possession of qualification is not enough. The candidate must show that he has none of the disqualifications."},

 {t:"Statutory disqualifications: OEC Sec. 12 & LGC Sec. 40", 
  rule:"OEC Sec. 12: declared insane or incompetent by competent authority; or sentenced by FINAL JUDGMENT for subversion, insurrection, rebellion, or any offense with a penalty of more than 18 months, or a crime involving moral turpitude — unless given plenary pardon or amnesty. Removed after 5 years from service of sentence. LGC Sec. 40: (a) final judgment for moral turpitude or an offense punishable by 1 year or more, within 2 years after serving sentence; (b) removed from office as a result of an administrative case; (c) convicted by final judgment for violating the oath of allegiance; (d) DUAL CITIZENSHIP; (e) FUGITIVES from justice in criminal or non-political cases; (f) PERMANENT RESIDENTS abroad; (g) insane or feeble-minded.",
  xpn:["LGC Sec. 40 applies only to LOCAL elective positions; OEC Sec. 12 applies to all elective officials."],
  aid:"<span class='k'>“LGC 40 = M-A-O-D-F-P-I”</span> — Moral turpitude, Admin removal, Oath violation, Dual citizenship, Fugitive, Permanent resident, Insane.",
  verb:"The following persons are disqualified from running for any elective local position: those sentenced by final judgment for an offense involving moral turpitude... those removed from office as a result of an administrative case... those with dual citizenship... fugitives from justice... permanent residents in a foreign country... and the insane or feeble-minded."},

 {t:"OEC Sec. 68 vs. Sec. 78 — the great distinction", c:["Blanco v. COMELEC","Aratilla v. COMELEC","Lonzanida v. COMELEC","Jalosjos v. COMELEC"],
  rule:"SEC. 68 = a petition for DISQUALIFICATION. Grounds (CLC's 2 categories): (1) ELECTION OFFENSES — vote buying, overspending, terrorism to enhance candidacy, prohibited contributions, violations of specified sections; and (2) PERMANENT RESIDENCE ABROAD. It is an administrative/quasi-judicial proceeding — nothing criminal about it. SEC. 78 = a petition to DENY DUE COURSE or CANCEL a COC, with only ONE ground: a DELIBERATE FALSE MATERIAL REPRESENTATION as to eligibility in the COC.",
  xpn:["Blanco: a Sec. 68 disqualification in 1994 applies ONLY to that election. It does not carry over to 1997 — UNLESS the offense was pursued as a CRIMINAL case, in which case the disqualification extends.", "Aratilla: if the false representation is about RESIDENCE (e.g., green card), the challenger has a CHOICE — file under Sec. 68 or Sec. 78.", "The “age 55 vs. 65” illustration: not material if she is qualified either way, and there was no deliberate intent to deceive. Marcos v. COMELEC: good faith error in residence is not Sec. 78 material misrepresentation. Lonzanida (3 consecutive terms) and Jalosjos (perpetual disqualification from a sex-offense conviction) = MATERIAL misrepresentations."],
  aid:"<span class='k'>“68 = DISQUALIFY (acts). 78 = DECEIVE (lies).”}</span> At <span class='k'>“SA 78, KAILANGAN DELIBERATE.”}</span> Honest mistake = hindi 78. 🤥",
  verb:"Section 68 — a petition for disqualification. Section 78 — petition to deny due course/cancel COC, only one ground: deliberately making a false, material misrepresentation as to eligibility."},

 {t:"COMELEC divisions and the En Banc", c:["Jalosjos v. COMELEC (2012)"],
  rule:"Art. IX-C, Sec. 3: the COMELEC may sit EN BANC or in TWO DIVISIONS; all election cases shall be heard and DECIDED IN DIVISION, and MOTIONS FOR RECONSIDERATION shall be decided by the Commission EN BANC. This is a JURISDICTIONAL requirement — you cannot go directly to the En Banc.",
  xpn:["EXCEPTION (Jalosjos 2012): when the En Banc received a CERTIFIED COPY of a judgment carrying the dispositive portion announcing PERPETUAL ABSOLUTE DISQUALIFICATION, it acted in its ADMINISTRATIVE capacity (not quasi-judicial), in line with its power to enforce and administer election laws. Valid."],
  aid:"<span class='k'>“DIVISION = DECIDE. EN BANC = MR.”}</span> Pero kung may final judgment na, administrative lang ang En Banc — pwede.",
  verb:"All such election cases shall be heard and decided in division, provided that motions for reconsideration of decisions shall be decided by the Commission en banc."},

 {t:"Substitution of candidates", c:["Serafin v. COMELEC","Federico v. COMELEC","Tagolino v. HRET"],
  rule:"Sec. 77 OEC: substitution is allowed where a candidate DIES, WITHDRAWS, or is DISQUALIFIED. Deadline: until MIDDAY of election day. The substitute must be from the SAME POLITICAL PARTY (or, if independent, must have the same surname). Grounds: death, permanent incapacity, withdrawal of the candidate.",
  xpn:["FEDERICO: the COMELEC may prescribe deadlines with DIFFERENT grounds for the late period before election day — in the LATE substitution window, only TWO grounds remain (death and disqualification); WITHDRAWAL is no longer allowed. Mrs. Sanchez's substitution for her husband (death) was VALID; the second substitution for municipal mayor (by reason of her withdrawal) was NOT — even if death was the proximate cause.", "TAGOLINO: Richard Gomez's COC was void ab initio under Sec. 78, so he was NEVER a candidate — Lucy Torres's substitution was INVALID, because there can only be substitution based on a VALID COC. Her first term was nullified → involuntary interruption → she gets 3 consecutive terms."],
  aid:"<span class='k'>“D-D-W”</span> — Death, Disqualification, Withdrawal. Pero sa LATE window: <span class='k'>D-D lang</span> (walang W). At <span class='k'>“VOID COC = WALANG CANDIDATE = WALANG SUBSTITUTION.”}</span>",
  verb:"There can only be substitution based on a valid COC."},

 {t:"Nuisance candidates & the vote-for-nuisance rule", c:["Marquez v. COMELEC","Dela Cruz v. COMELEC","Martinez v. COMELEC"],
  rule:"Sec. 69 OEC: the COMELEC may motu proprio or upon verified petition refuse to give due course to or cancel a COC where it is shown that the COC was filed to put the election process in MOCKERY or DISREPUTE, to cause CONFUSION by similarity of names, or under circumstances showing NO BONA FIDE INTENTION to run. Ground: mockery of elections is the most prominent.",
  xpn:["MARQUEZ v. COMELEC: lack of money / financial incapacity is NOT a valid ground to declare someone a nuisance candidate — that effectively imposes a PROPERTY QUALIFICATION for public office. Neither is not belonging to a major political party."],
  xxpn:["A vote cast for a properly disqualified NUISANCE candidate is NOT a stray vote — it is counted in favor of the BONA FIDE candidate of the same surname. This STILL applies under automated elections (Dela Cruz v. COMELEC; Martinez) because ballots are already printed when the disqualification comes out.", "BUT the rule applies only to SINGLE-SEAT positions. In MULTI-SEAT positions (e.g., city councilor, 10 seats for 15 candidates), if the voter already voted for Ramos A and also shaded Ramos B, you do NOT credit Ramos B's vote to Ramos A — that would give one ballot two votes for the same candidate."],
  aid:"<span class='k'>“NUISANCE = MOCKERY, HINDI MAHIRAP.”}</span> At <span class='k'>“SINGLE-SEAT = TRANSFER. MULTI-SEAT = HINDI.”}</span>",
  verb:"Declaring someone a nuisance candidate due to financial incapability is effectively imposing a property qualification for holding elective public office."},

 {t:"Deadlines: Sec. 68 & Sec. 78", 
  rule:"Sec. 68: may be filed ANYTIME from the filing of the COC until the DAY OF THE PROCLAMATION. Sec. 78: within 25 DAYS from the filing of the COC, and shall be decided not later than 15 days before the election.",
  xpn:["“Day of proclamation” means the whole day: if the proclamation was at 1:00 PM and the petition was filed at 5:00 PM of the SAME DAY, it is still seasonably filed.", "The 25-day period under Sec. 78 has been LIBERALLY RELAXED by the Court in several cases — e.g., weather disturbances/typhoons that closed the local COMELEC registrar's office in remote areas."],
  aid:"<span class='k'>“68 = HANGGANG PROCLAMATION DAY. 78 = 25 DAYS FROM COC.”}</span> Buong araw ang proclamation day — kahit 5PM pa.",
  verb:"As long as it was filed on the day of the proclamation — even if the proclamation ceremony itself has already concluded — it is still considered filed on the day of proclamation."},

 {t:"Effects of disqualification: de jure vs de facto, and Mangudadatu", c:["Ejercito v. COMELEC","Mangudadatu v. COMELEC"],
  rule:"SEC. 68: if the petition is adjudicated AFTER the candidate has taken office, he is a DE JURE officer until ousted — so LAWFUL SUCCESSION takes place (e.g., the Vice-Governor succeeds). SEC. 78: the COC is VOID AB INITIO, so the person was never a candidate — he is a DE FACTO officer. EJERCITO also gave the AGGREGATE RULE on overspending: you do not look only at the candidate's personal expenses — you AGGREGATE the contributions of the political party, supporters, and the value of radio/TV airtime.",
  xpn:["MANGUDADATU: for LOCAL elective officials, or wherever a SUCCESSIONAL ORDER IS PRESCRIBED BY LAW, the person who takes over is ALWAYS the statutory or constitutional successor — REGARDLESS of whether the disqualification is under Sec. 68 or Sec. 78. This discarded the old distinction."],
  xxpn:["For LEGISLATIVE seats (no statutory succession): the qualified candidate who obtained the HIGHEST NUMBER OF VALID VOTES assumes office. DO NOT call him the “second placer” — B was never a candidate, so who was second? Alternatively, a special election may be called under Art. VI, Sec. 9."],
  aid:"<span class='k'>“68 = DE JURE (succession). 78 = DE FACTO (never a candidate).”}</span> Pero <span class='k'>“MANGUDADATU = SUCCESSOR PA RIN.”}</span> At <span class='k'>“WALANG SECOND PLACER.”}</span>",
  verb:"Under Section 68, they were a de jure officer (until ousted). Under Section 78, they were merely a de facto officer."},

 {t:"Quo warranto as the catch-all remedy", c:["Republic v. Sereno","Limkaichong v. HRET"],
  rule:"If you MISS all the deadlines (Sec. 68 — proclamation day; Sec. 78 — 25 days; OEC Art. 253 — 10 days from proclamation; HRET — 15 days from assumption; SET — 10 or 15 days from assumption; PET — 10 days from proclamation), you may STILL challenge ineligibility. Because eligibility (e.g., citizenship) is a CONTINUING qualification. Remedy: RULE 66 quo warranto, filed by the SOLICITOR GENERAL, within ONE YEAR from DISCOVERY of the ineligibility (Republic v. Sereno).",
  xpn:["Limkaichong: a challenge to a sitting House member's natural-born citizenship filed BEYOND the HRET deadline may still prosper under Rule 66."],
  aid:"<span class='k'>“LATE? RULE 66. SOLGEN. 1 YEAR FROM DISCOVERY.”}</span> 'Yung citizenship, hindi nag-expire — parang ghosting, laging pwede pa. 👻",
  verb:"The remedy in your challenge against the ineligible candidate or officer, it will be under Rule 66 on quo warranto. It would have to be filed by the Solicitor General... within one year from the discovery of the ineligibility."}
]}
);
