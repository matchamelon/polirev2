window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ TOPICS 7–12 ============ */
POLI.topics.push(
{
id:"inquiries", n:7, date:"Oct. 22", icon:"🔎",
title:"Legislative Inquiries (Art. VI, Sec. 21)",
sub:"Tatlong limitation lang: (1) in aid of legislation, (2) duly published rules, (3) respect the rights of persons. Pero 'yung #2 ang may pinaka-maraming trap.",
rules:[
 {t:"Sec. 21 is a LIMITATION, not a conferment; subject of inquiry is a political question", c:["Bengzon v. Senate Blue Ribbon"],
  rule:"Art. VI, Sec. 21 does not grant the power — it limits it. Three limitations: (1) “in aid of legislation”, (2) “in accordance with its duly published rules of procedure”, (3) “the rights of persons appearing in or affected by such inquiries shall be respected.” The determination of the SUBJECT of the inquiry is a POLITICAL QUESTION.",
  xpn:["BUT Bengzon: if the resolution shows NO substantial connection to any pending or proposed legislation, the Court will stop the inquiry. Senate investigated the sale of Bejo Romualdez's shares while forfeiture proceedings were pending in the Sandiganbayan — “nag-Marites lang.”"],
  aid:"<span class='k'>“AID – PUBLISH – RESPECT”</span> = <b>A</b>P<b>R</b>. At ang test: <span class='k'>“ANONG BILL ANG MAHE-HELP NITO?”</span> Kung wala, umepal lang ang Senate.",
  verb:"This provision is not there by way of conferment; rather, it specifies the limitations of the power of the congress."},

 {t:"“Duly published” rules: publication vs promulgation", 
  rule:"Do not confuse PUBLICATION with PROMULGATION. For impeachment rules (Art. XI, Sec. 3) mere promulgation suffices — even posting on the website. But Sec. 21 EXPRESSLY requires PUBLICATION for legislative inquiry rules. Publication = printed in the Official Gazette, with a 15-day period (Civil Code, Art. 2).",
  xpn:["No law yet recognizes posting on the OG website as publication — so publication must be in the printed Official Gazette."],
  xxpn:["People v. Veridiano: the reckoning point for “after publication” is the RELEASE FOR CIRCULATION, not the date on the cover. An April 1970 issue actually released in October 1970 took effect from OCTOBER."],
  aid:"<span class='k'>“IMPEACH = PROMULGATE. INQUIRY = PUBLISH.”</span> At <span class='k'>“VERIDIANO = RELEASE DATE, HINDI COVER DATE.”</span> Parang milk tea: expiration = actual bottling, hindi 'yung date na naka-print.",
  verb:"“Publication must be printed in the Official Gazette.”"},

 {t:"Congress is NOT a continuing body — each Congress must publish its own inquiry rules", c:["Garcillano v. House of Representatives","Ong v. Senate"],
  rule:"The 20th Congress CANNOT simply apply the inquiry rules published by the 19th Congress, even if unchanged and even if the general rules say “these rules shall remain effective until amended.” GARCILIANO: every Congress must publish its own rules on legislative inquiries. REASON: no constitutional requirement for the rules of procedure of either House to be published — that is merely their own call. But Sec. 21 specifically requires publication of INQUIRY rules in each Congress.",
  xpn:["ONG v. SENATE EXCEPTION: if the proviso is placed specifically in the INQUIRY rules themselves (e.g., “These rules on legislative investigation shall, after publication, remain effective unless changed”), then a later Congress may use them WITHOUT new publication."],
  aid:"<span class='k'>“GENERAL PROVISO = NO. SPECIFIC PROVISO = GO.”</span> 'Yung proviso na naka-attach sa buong Rules = hindi tumatagos sa susunod na Congress. 'Yung proviso na naka-attach sa Rule 17 lang = tumatagos. 📌",
  verb:"The 20th Congress has to publish it during the 20th Congress because the Congress is not a continuing body."},

 {t:"BARMM ordinances need publication in the Bangsamoro Official Gazette", c:["Ali v. COMELEC"],
  rule:"For effectivity, BARMM ordinances have the FURTHER requirement of publication in the Bangsamoro Official Gazette. Bagong requirement — be mindful.",
  aid:"<span class='k'>“BARMM = EXTRA GAZETTE.”</span>",
  verb:"Insofar as the ordinances there in the BARMM are concerned, for effectivity, there is further requirement that these ordinances be published in the Bangsamoro Official Gazette."},

 {t:"Right #1: due process for resource persons", c:["Ong v. Senate"],
  rule:"Before citing a resource person for contempt for false or evasive testimony, the Senate must give them an OPPORTUNITY TO EXPLAIN why the testimony is not false or evasive. Due process applies in legislative investigations.",
  aid:"<span class='k'>“BEFORE YOU CONTEMPT, LET THEM EXPLAIN.”</span> Notice + chance to explain, kahit sa Senado.",
  verb:"You give them an opportunity to explain why the testimony is not false, why they are not actually evasive."},

 {t:"Right #2: privacy is not absolute — compelling state interest", c:["Morfe v. Mutuc"],
  rule:"Reasonable expectation of privacy exists (Enrico locks the bathroom door), BUT it is tempered by COMPELLING STATE INTEREST (police with an arrest warrant can break the door down). In legislative inquiries, the compelling state interest is LEGISLATION and ACCOUNTABILITY — kaya SALN, ITR and AFS may be demanded.",
  xpn:["Privacy of bank deposits is NOT constitutional — it is only STATUTORY, so Congress can repeal it."],
  aid:"<span class='k'>“PRIVACY = MAY DOOR, PERO MAY SUSI DIN ANG STATE.”</span> Compelling interests: <span class='k'>L-A</span> — Legislation, Accountability.",
  verb:"Any reasonable expectation of privacy is actually tempered with a compelling state interest, which may result in a disregard of the privacy."},

 {t:"Right #3: self-incrimination covers TESTIMONIAL compulsion only", c:["Office of the Court Administrator v. Judge Yu"],
  rule:"Art. III, Sec. 17 protects only against TESTIMONIAL compulsion. It does NOT cover documentary or object evidence — DNA, blood samples, urine specimens, documents.",
  xpn:["In legislative investigations, an ORDINARY WITNESS cannot outright refuse to appear. He must OBEY the subpoena, appear, and invoke the right only as to INCRIMINATING QUESTIONS as and when propounded. Contrast: an ACCUSED in a criminal case may refuse to testify altogether."],
  xxpn:["“Incriminating” = tends to lead to prosecution and possible conviction for a CRIMINAL offense. A mere civil liability (utang) is not incriminating.", "NOT available when there is DOUBLE JEOPARDY (already served sentence) or when the witness has been granted IMMUNITY (state witness)."],
  aid:"<span class='k'>“TESTIMONY ONLY. APPEAR MUNA, OBJECT LATER.”</span> At <span class='k'>“UTANG ≠ INCIMINATING. MURDER = INCIMINATING — PERO KUNG NAKULONG NA, WALA NA.”</span>",
  verb:"The application of this right would only be with respect to incriminating questions as and when they are propounded."},

 {t:"Concepts Congress must respect: sub judice and executive privilege (basics)", 
  rule:"SUB JUDICE: anything that may tend to influence the decision in a pending case is off-limits to either chamber — basic respect for the judiciary, rooted in separation of powers. EXECUTIVE PRIVILEGE: the President's prerogative to withhold information from the public, Congress, and even the judiciary; NOT constitutionally conferred but grounded on tradition.",
  xpn:["Three hard rules: (1) executive privilege CANNOT be invoked to shield criminal wrongdoing; (2) only the PRESIDENT holds it (not the VP or Cabinet Secretaries); (3) the President MAY extend it to his alter egos — but only via specific, categorical, case-to-case assertions."],
  aid:"<span class='k'>“HINDI PANGTATAGO NG KRIMEN.”</span> At <span class='k'>“ISANG TAO LANG ANG MAY PRIVILEGE: PRESIDENTE.”</span> Cabinet = extension lang, hindi origin.",
  verb:"You cannot invoke executive privilege for purposes of shielding any person from criminal wrongdoing. It cannot be invoked to hide crime."},

 {t:"Senate v. Ermita: the default must be DISCLOSURE", c:["Senate v. Ermita","Neri v. Senate"],
  rule:"Gloria's EO required officials NOT to appear without her prior approval — the default was “NO unless I say yes.” UNCONSTITUTIONAL: it created an IMPLIED privilege. The correct default is: “YOU APPEAR unless I say no.” Any doubt as to whether the privilege is properly claimed is resolved IN FAVOR OF DISCLOSURE.",
  xpn:["The presidential “no” cannot be a BLANKET no. It must be SPECIFIC, case-to-case, and CATEGORICAL. Hence the later Neri v. Senate: a special letter addressed to the specific committee."],
  aid:"<span class='k'>“DEFAULT = SUMIPOT.”</span> At <span class='k'>“DOUBT = DISCLOSE.”</span> 'Yung “no” dapat specific at categorical — hindi 'yung “basta, ayoko.”",
  verb:"If you are presented with a situation where there arises doubt as to whether or not the privilege is properly claimed, you resolve the doubt in favor of disclosure."},

 {t:"Four categories of executive privilege", c:["Senate v. Ermita","Neri v. Senate"],
  rule:"(1) INFORMER'S privilege — identity of sources of information leading to criminal prosecution. (2) PRESIDENTIAL COMMUNICATIONS privilege — the MOST COMPREHENSIVE; covers the President's decision-making, military intelligence, national security, closed-door cabinet meetings. (3) DELIBERATIVE PROCESS privilege — the Cabinet's deliberative body decision-making. (4) DIPLOMATIC NEGOTIATIONS privilege — treated as a SEPARATE category in Neri because of its importance.",
  xpn:["Categories 2 & 3 were asked in the 2010 Bar. The 2nd is the most comprehensive; the 3rd is narrower."],
  aid:"<span class='k'>“I-P-D-D”</span> — <b>I</b>nformer, <b>P</b>residential communications, <b>D</b>eliberative, <b>D</b>iplomatic. Or “IP DD” = “I Protect Diplomatic Deals.” 😎",
  verb:"The presidential communications privilege, recognized as the most comprehensive among all of these categories."},

 {t:"Three factors qualifying the presidential communications privilege", c:["Binamira v. Garrucho","Ruben Tiu v. People"],
  rule:"(1) It pertains to QUINTESSENTIAL, NON-DELEGABLE presidential powers — perfect embodiment of a presidential function. Best examples: TREATY-MAKING, APPOINTING power (Binamira v. Garrucho), PARDONING power (Ruben Tiu v. People). (2) OPERATIONAL PROXIMITY RULE — information arising from dealings with those the President works closely with (Cabinet Secretaries, Generals) is privileged. (3) NOT ABSOLUTE — if the information is URGENT and there is NO OTHER SOURCE, disclosure can be compelled.",
  xpn:["Illustration for factor 3: two chambers about to declare a state of war need military intelligence on the ground, and there is no other source → privilege yields."],
  aid:"<span class='k'>“Q-O-U”</span> — <b>Q</b>uintessential, <b>O</b>perational proximity, <b>U</b>rgent & no other source (this last one DEFEATS the privilege).",
  verb:"If the information required from the President would be urgent in character, and further, if there were showing that there would be no other source of the information, then even if it were covered under the presidential communications privilege, this privilege can be set aside."},

 {t:"Judicial privilege / deliberative process privilege", c:["Agcaoili v. Fariñas"],
  rule:"Congress MAY summon judges of lower courts (including CA justices). BUT they cannot be asked questions connected with the exercise of their JUDICIAL functions — that is the extent of judicial privilege.",
  xpn:["Supreme Court Justices: parliamentary courtesy and separation of powers mean they are practically never compelled. If they appear (e.g., Sereno impeachment), it is VOLUNTARY and on the basis of a CONSENSUS of the entire Court — never an individual act."],
  aid:"<span class='k'>“PWEDENG IPATAWAG, HINDI PWEDENG ITANONG ANG JUDGMENT.”</span> Appear = yes. Discuss your decision = no.",
  verb:"They cannot be asked questions connected with their exercise of their judicial functions. That is the extent of the coverage of the so-called judicial privilege."},

 {t:"Historical confidentiality", c:["Neri v. Senate"],
  rule:"Information on negotiations leading to a treaty is protected by the diplomatic negotiations privilege. Even AFTER the treaty is revoked on the ground of REBUS SIC STANTIBUS (unforeseen change in circumstances), disclosure still CANNOT be compelled — HISTORICAL CONFIDENTIALITY. Even a SUCCEEDING President cannot be compelled to disclose the previous President's negotiations.",
  aid:"<span class='k'>“TREATY TAPOS, SECRET PA RIN.”</span> Revoked man o bagong presidente, 'yung historical confidentiality ang bahala.",
  verb:"Upon revocation of the treaty on the basis of that concept, pwede na bang i-disclose ang information? The answer there is no. And the reason: historical confidentiality."},

 {t:"Gudani v. Senga: NOT executive privilege — Commander-in-Chief", c:["Gudani v. Senga"],
  rule:"A general was subpoenaed by the House and willing to testify on Maguindanao fraud. On the eve of his testimony, Gloria ordered him not to testify. SC UPHELD the order — but NOT on executive privilege. It was a valid MILITARY INSTRUCTION under the President's Commander-in-Chief powers, considered reasonable under the circumstances.",
  xpn:["The ruling did NOT preclude the House from pursuing other judicial reliefs to compel the general. The House simply stopped, so it became moot."],
  aid:"<span class='k'>“GUDANI = COMMANDER-IN-CHIEF, HINDI EXECUTIVE PRIVILEGE.”</span> 'Wag mo i-mislabel. Ito ang classic trap sa exam.",
  verb:"This has nothing to do with executive privilege, but it has everything to do with the performance by the President of her functions as Commander-in-Chief."}
]},

{
id:"oversight", n:8, date:"Oct. 22", icon:"👁️",
title:"Legislative Oversight & the Legislative Veto",
sub:"Tatlong klase: scrutiny, inquiry, supervision (legislative veto). 'Yung pangatlo lang ang unconstitutional — at 'yun ang madalas na tanong.",
rules:[
 {t:"Definition and the three classes", c:["Abakada Guro Party-List v. Purisima","Macalintal v. COMELEC"],
  rule:"Legislative oversight is the inherent authority of Congress to follow up on the implementation of laws to come up with better legislation — monitoring bureaucratic compliance, checking excesses in the use of funds and property, determining the need for streamlining. THREE CLASSES: (1) SCRUTINY, (2) INQUIRY, (3) LEGISLATIVE SUPERVISION (a.k.a. legislative veto).",
  xpn:["SCRUTINY = Art. VI, Sec. 22 (department heads appear, consensual/cooperative, upon approval of the President; written questions 3 days before; executive session when required). INQUIRY = Art. VI, Sec. 21 (coercive)."],
  aid:"<span class='k'>“S-I-S”</span> — <b>S</b>crutiny (Sec. 22, consensual), <b>I</b>nquiry (Sec. 21, coercive), <b>S</b>upervision (legislative veto, void).",
  verb:"The court explained there are three classes of legislative oversight: scrutiny, inquiry, and legislative supervision — otherwise referred to as legislative veto."},

 {t:"Senate v. Medialdea: resolve internally first (premature)", c:["Senate v. Medialdea"],
  rule:"Executives (Duque et al.) stopped attending the Pharmally hearings after Medialdea said the President directed them to focus on the pandemic. Senate sued to compel. SC DISMISSED the petition as PREMATURE: under the Senate's own rules, it must first settle among itself whether it is proceeding under Sec. 21 (inquiry, coercive) or Sec. 22 (scrutiny, consensual).",
  xpn:["Both Sec. 21 and Sec. 22 are constitutional — precisely because both are now expressly recognized in the Constitution."],
  aid:"<span class='k'>“SEC 21 = COERCE. SEC 22 = COOPERATE.”</span> At <span class='k'>“AYUSIN MUNA SA BAHAY BAGO MAG-SUMBONG SA SC.”</span>",
  verb:"You cannot go to the Supreme Court unless and until you take this up and decide the matter among yourselves."},

 {t:"Legislative veto is unconstitutional (three reasons)", c:["Abakada Guro v. Purisima","Macalintal v. COMELEC"],
  rule:"Both laws delegated rule-making to an administrative officer (Sec. of Finance under the Attrition Law; COMELEC under the Overseas Absentee Voters Act) and gave a JOINT LEGISLATIVE OVERSIGHT COMMITTEE the power to APPROVE the implementing rules. VOID for three reasons: (1) violation of separation of powers — rule-making is ENFORCEMENT, an executive function; (2) violation of the rule on PRESENTMENT — the committee's changes effectively amended the law without a bill presented to the President; (3) the committee PRE-EMPTED the Supreme Court's exclusive power to nullify the rules.",
  xpn:["Do NOT automatically condemn a Joint Legislative Oversight Committee! If it merely COORDINATES, monitors and recommends improvements (Carpio v. Executive Secretary, PNP law), it is VALID scrutiny — not legislative supervision."],
  aid:"<span class='k'>“APPROVE RULES = VOID. COORDINATE LANG = VALID.”</span> Tatlong dahilan: <span class='k'>SOPRES-C</span> — Separation of powers, Presentment, Pre-emption of judicial power.",
  verb:"The court noted that the change that was done by the committee invariably constituted effectively an amendment of the law itself."}
]},

{
id:"inherent", n:9, date:"Oct. 27", icon:"🔨",
title:"Inherent Authorities of Congress & Courts",
sub:"Contempt, hold departure, at ang precautionary hold departure order. 'Yung PHDO, hindi pa tinatanong sa bar — magandang pang-exam.",
rules:[
 {t:"Contempt power", 
  rule:"The most basic inherent power of the JUDICIARY. Judicial power is coercive, so there must be authority to punish for contempt — to ensure continuing respect for courts and to preserve their integrity and independence.",
  xpn:["Administrative bodies can exercise contempt power ONLY in connection with the exercise of their QUASI-JUDICIAL functions (Guevarra v. COMELEC)."],
  xxpn:["BEDOL EXCEPTION: COMELEC en banc was canvassing (superficially ministerial) but the contempt arose from an investigation that partook of a quasi-judicial character → contempt upheld."],
  aid:"<span class='k'>“CONTEMPT = ONLY WITH ADJUDICATION.”</span> Tanungin mo: may quasi-judicial ba? Kung wala, walang contempt.",
  verb:"Judicial power is coercive, therefore, there must be that authority to punish for contempt."},

 {t:"Hold departure: DOJ watch list orders are INVALID", c:["Genuino v. De Lima","Arroyo v. De Lima"],
  rule:"Gloria, facing joint preliminary investigation by DOJ and COMELEC, was stopped at immigration through a WATCH LIST ORDER issued by Sec. De Lima. SC: the DOJ is an administrative body; there was NO LAW authorizing it to issue watch list orders. In political law → INVALID DELEGATION (no law to execute). In Bill of Rights → UNDUE RESTRAINT on the right to travel. Key: at that stage they were only RESPONDENTS in a preliminary investigation — the court had not yet acquired jurisdiction over their persons by arrest.",
  xpn:["COMELEC does NOT have exclusive authority to prosecute election offenses — that has always been statutory only. Present statute provides JOINT preliminary investigation by COMELEC and DOJ (Dino v. COMELEC)."],
  aid:"<span class='k'>“WALANG BATAS, WALANG WATCH LIST.”</span> Dalawang anggulo: invalid delegation + undue restraint on travel.",
  verb:"SC held it is an INVALID DELEGATION because there was no prior law for execution by way of promulgation of administrative rule or regulation."},

 {t:"Precautionary Hold Departure Order (PHDO)", 
  rule:"To address the gap, the SC devised the PHDO: issued by COURTS (not DOJ/NBI), upon application by the prosecution, to restrict the movement of RESPONDENTS in preliminary investigations. Available only for charges carrying a penalty of at least SIX YEARS. The respondent may seek reconsideration and leave for valid reasons (appointment, conference, medical) upon posting of a TRAVEL BOND.",
  xpn:["MOST IMPORTANT: the PHDO is NOT a pre-emption of the investigating prosecutor's continuing authority to determine probable cause. Probable cause in preliminary investigation (reasonable certainty of conviction) is an EXECUTIVE determination; probable cause for the issuance of a warrant is JUDICIAL."],
  aid:"<span class='k'>“PHDO = 6 YEARS, COURT-ISSUED, BOND FOR TRAVEL.”</span> At <span class='k'>“HINDI NITO KINAKAIN ANG PROSECUTOR.”</span> Walang intrusion sa executive competence.",
  verb:"In no way shall an issuance of the Precautionary Hold Departure Order by any court upon application be considered as a preemption of the continuing authority of the investigating prosecutor to determine probable cause for filing."}
]},

{
id:"appointments", n:10, date:"Oct. 27 & Nov. 5", icon:"📜",
title:"Power of Appointment (Art. VII, Sec. 16)",
sub:"Anim na kategorya, pero APAT lang ang kailangan ng confirmation. At 'yung “next adjournment” — iba ang ibig sabihin depende sa provision.",
rules:[
 {t:"Six categories; only the FIRST FOUR need Commission on Appointments confirmation", c:["Sarmiento v. Mison","Arcilla v. Mison","Calalang v. Carague","Bautista v. Salonga"],
  rule:"(1) Heads of executive departments; (2) ambassadors, other public ministers and consuls; (3) officers of the AFP from the rank of colonel or naval captain; (4) other officers whose appointments are vested in the President by the Constitution; (5) all other officers whose appointments are not otherwise provided for by law; (6) those whom he may be authorized by law to appoint. ONLY 1–4 require CA confirmation.",
  xpn:["NLRC Commissioner → does NOT require confirmation (Calalang v. Carague) — 5th category.", "Commissioner on Human Rights → does NOT require confirmation (Bautista v. Salonga) — 6th category."],
  aid:"<span class='k'>“4 LANG ANG CA.”</span> Cabinet, Ambassadors, Colonels, Constitutional. The rest = 5th (by default, inherent) or 6th (by law).",
  verb:"SC clarified that of the six categories, only the first four require confirmation by the Commission on Appointments."},

 {t:"Lista v. Soriano vs. Caballero v. Sandiganbayan (the Coast Guard trap)", c:["Lista v. Soriano","Caballero v. Sandiganbayan"],
  rule:"Ramos transferred the Philippine Coast Guard from the AFP to the DOTC (civilian). LISTA: because the 3rd category exists to check appointment power over the AFP, PCG promotions NO LONGER need CA confirmation.",
  xpn:["CABALLERO: Lista did NOT say PCG personnel ceased to be soldiers. For purposes of the ARTICLES OF WAR, they remain under the Armed Forces — so court-martial jurisdiction still applies."],
  aid:"<span class='k'>“LISTA = NO CONFIRMATION. CABALLERO = STILL SOLDIERS.”</span> Dalawang magkaibang tanong: appointment vs. military jurisdiction.",
  verb:"They only said in Lista that there is no more confirmation for appointments in the Philippine Coast Guard. But all personnel remain armed forces and remain subject to the Articles of War."},

 {t:"Regular vs ad interim appointments (both PERMANENT)", c:["Matibag v. Benipayo"],
  rule:"REGULAR appointment — made while Congress is IN SESSION; NOT immediately effective; becomes effective only upon CA confirmation. AD INTERIM appointment — made during a RECESS; IMMEDIATELY effective; continues until disapproved by the CA or until the next adjournment. Both are PERMANENT appointments — an ad interim appointment is NOT an acting appointment.",
  xpn:["The CA is an ADJUNCT of Congress: when Congress is in session, the CA is alive and can confirm or reject."],
  xxpn:["If the CA REJECTS → appointment ends. If the CA does NOTHING and Congress adjourns → the confirmation is BYPASSED and the ad interim appointment lapses."],
  aid:"<span class='k'>“REGULAR = WAIT FOR YES. AD INTERIM = YES AGAD.”</span> At <span class='k'>“AD INTERIM ≠ ACTING.”</span> Both permanent.",
  verb:"An ad interim appointment is not an acting appointment. It is a permanent appointment."},

 {t:"“Next adjournment” means different things!", 
  rule:"For EMERGENCY POWERS (Art. VI, Sec. 23(2)): “next adjournment” ALWAYS refers to the adjournment of the next REGULAR session. For AD INTERIM APPOINTMENTS (Art. VII, Sec. 16(2)): it may refer to the adjournment of the next REGULAR session OR of an INTERVENING SPECIAL session.",
  xpn:["REASON: if Congress is in session — whether regular or special — the Commission on Appointments is alive and could have acted on the appointment. So a missed special session cuts the ad interim appointment."],
  aid:"<span class='k'>“EMERGENCY = REGULAR ONLY. AD INTERIM = REGULAR OR SPECIAL.”</span> Kasi sa ad interim, pwede namang magpulong ang CA kahit special session.",
  verb:"Art. VI, Sec. 23(2) — always refers to the adjournment of the next regular session. Art. VII, Sec. 16(2) — can refer either to the adjournment of the next regular session or to the adjournment of an intervening special session."},

 {t:"Datu Abbas Kida v. Senate: officers-in-charge for a one-year gap", c:["Datu Abbas Kida v. Senate","Sema v. COMELEC"],
  rule:"When ARMM elections were synchronized with the 2010 national elections, there was a one-year gap (2009–2010). Congress could NOT extend/hold over the incumbent ARMM officials by law — the 3-year term is constitutional (Art. X, Sec. 8) and can only be changed by amendment. SC: the PRESIDENT may appoint OFFICERS-IN-CHARGE. Basis: 6th category (authorized by law) — and even without express conferment, the 5TH category, which formalizes the rule that the appointing power is INHERENT in the President.",
  xpn:["Creating a province/city/etc. requires a LAW plus a PLEBISCITE. But amendments to the organic law of an autonomous region need a new plebiscite ONLY if they change the POLITICAL STRUCTURE."],
  xxpn:["SEMA v. COMELEC (must know): the ARMM legislature could validly create MUNICIPALITIES AND BARANGAYS, but NOT PROVINCES AND CITIES — because provinces and cities are potentially legislative districts, and only CONGRESS can create legislative districts. This has not been altered."],
  aid:"<span class='k'>“5TH CATEGORY = INHERENT.”</span> At <span class='k'>“SEMA: MUNI-BARANGAY PWEDE. PROVINCE-CITY HINDI.”</span> Kasi district 'yan — Congress lang ang pwedeng gumawa ng district. (Pero sa Ali, parang binale-wala ito — 'yun ang reklamo ni Caloy.)",
  verb:"The fifth category is the formalization on the basic principle that the power of appointment is inherent in the President."},

 {t:"Congress cannot pass an irrepealable law", c:["Datu Abbas Kida v. Senate"],
  rule:"The amendatory ARMM law required a 2/3 vote of all members of Congress, voting separately, for any future amendment. UNCONSTITUTIONAL — imposing a higher majority gives the law the character of an irrepealable law. Rooted in the fact that Congress is NOT a continuing body: the 19th Congress cannot bind future Congresses.",
  xpn:["The OSG argued it could still be repealed; SC: even if repealable, requiring a greater vote still makes it irrepealable in character."],
  aid:"<span class='k'>“2/3 = FOREVER = VOID.”</span> Walang Congress ang pwedeng mag-sabi ng “no takebacks” sa susunod na Congress.",
  verb:"Even if it can be repealed, the fact that a greater vote is required gives it a character of an irrepealable law. Therefore, unconstitutional."}
]},

{
id:"localgov", n:11, date:"Oct. 27", icon:"🏘️",
title:"Local Governments, Plebiscites & Legislative Districts",
sub:"Dito lumalabas ang OR-vs-AND na trap, ang HUC plebiscite, at ang 250k rule para maging district ang city.",
rules:[
 {t:"LGUs are little republics; general supervision, not control", c:["Mangune v. Ermita","SJS v. Atienza"],
  rule:"LGUs exercise the three fundamental powers: police power (general welfare clause, Sec. 16 LGC), eminent domain (shared/delegated; even barangays may expropriate), and taxation. The PRESIDENT exercises GENERAL SUPERVISION over LGUs (Art. X, Sec. 4) and over autonomous regions (Art. X, Sec. 16). CONTROL = modify/reverse/substitute judgment. SUPERVISION = ensure performance per prescribed procedure. Control is BIGGER than supervision.",
  xpn:["SJS v. Atienza: the Energy Secretary cannot override Manila's ordinance dismantling the Pandacan oil depots — that would be CONTROL, and even the President has only SUPERVISION."],
  xxpn:["Decentralization is NOT devolution of power — only devolution of ADMINISTRATION (Mangune v. Ermita). LGUs are NOT exempt from COA."],
  aid:"<span class='k'>“CONTROL = PWEDENG PALITAN ANG DESISYON. SUPERVISION = PAKINGGAN LANG.”</span> Presidente = supervision lang sa LGU. Secretary = wala.",
  verb:"Supervision — the power to ensure that the subordinate performs the assigned task according to the prescribed procedure."},

 {t:"An ordinance cannot go beyond or repeal a law", c:["Magtajas v. Pryce Properties","Batangas CATV v. CA"],
  rule:"LGU legislative authority is DELEGATED. An ordinance cannot contravene, amend, or repeal a national law. Magtajas: CDO cannot ban PAGCOR casino operations when a national law authorizes them. Batangas CATV: an ordinance cannot nullify the NTC's authority over cable TV.",
  xpn:["Tobacco analogy: the national law bans sales within 100 meters of schools; an ordinance extending it to 150 meters is INVALID — it exercises GREATER regulatory authority than the law itself."],
  aid:"<span class='k'>“ORDINANCE ≤ LAW.”</span> Pwede mag-strict kung pinapayagan, pero hindi pwedeng lumampas sa law. 'Yung 100m → 150m? Lamps beyond.",
  verb:"An ordinance cannot go beyond or repeal a law."},

 {t:"Creating LGUs: law + plebiscite; provinces need 250k OR 2,000 sq.km", 
  rule:"All local political subdivisions are created by LAW, subject to the criteria in the LGC, and subject to ratification in a PLEBISCITE by the political units directly affected (Art. X, Sec. 10). For a PROVINCE: revenue requirement + (population of 250,000 **OR** contiguous territory of 2,000 sq. km.). The operative act is the PLEBISCITE — the law alone does not make it effective.",
  xpn:["The word is OR, not AND. A province with 300,000 population but 3,000 sq.km. contiguous territory is valid. (Alternative requirements — satisfy one.)"],
  xxpn:["REDISTRICTING (dividing a province into 2 legislative districts) needs a LAW but NO PLEBISCITE, and the 250k/2,000 sq.km. requirements DO NOT apply."],
  aid:"<span class='k'>“250K OR 2,000 — HINDI AND.”</span> At <span class='k'>“LAW + PLEBISCITE = LGU. LAW LANG = DISTRICT.”</span>",
  verb:"A law creating a province does not have effectivity UNLESS ratified in a PLEBISCITE called for the purpose, to be participated by the people who would comprise the creation."},

 {t:"Component city → HUC: WHO votes in the plebiscite?", c:["Umali v. COMELEC","Tan v. COMELEC","Del Rosario v. COMELEC"],
  rule:"Converting a component city into a Highly Urbanized City requires a PLEBISCITE — and the voters are the constituents of the ENTIRE PROVINCE, not just the city. TWO REASONS: (1) POLITICAL — the province loses political supervision over the city and the city's residents stop electing provincial officials; (2) ECONOMIC — the province stops providing basic services and the city's IRA share is taken from the province's, reducing the province's IRA.",
  xpn:["DEL ROSARIO v. COMELEC (latest): Palawan was to be divided into three provinces. Puerto Princesa (an HUC) constituents were NOT included — because PP is no longer under the political supervision of Palawan and is unaffected."],
  aid:"<span class='k'>“HUC = BUONG PROBINSYA BUMOBOTO.”</span> Pero <span class='k'>“HUC NA TALAGA = WALA NA SA PLEBISCITE.”</span> Kasi wala nang apektado.",
  verb:"Once the component city is converted into a HUC, it becomes autonomous. The province's political supervision over the component city stops."},

 {t:"Legislative districts: automatic provinces, conditional cities", 
  rule:"Every PROVINCE duly created automatically becomes ONE legislative district (Art. VI, Sec. 5). A CITY, upon creation, does NOT automatically become a district — it becomes one automatically ONLY IF, upon its creation, it has at least 250,000 inhabitants.",
  xpn:["This is the key difference: PROVINCE = automatic. CITY = automatic only with 250k inhabitants at creation."],
  aid:"<span class='k'>“PROBINSYA = AUTO. CITY = AUTO KUNG 250K.”</span> Parang promo: province may freebie, city kailangan ma-hit ang minimum spend. 💸",
  verb:"A city once created, automatically a legislative district? NO. ONLY when upon creation, it is established that at the time may 250,000 inhabitants."},

 {t:"Plebiscite for autonomous region organic law amendments", c:["Datu Abbas Kida v. Senate","Province of Sulu v. Medialdea"],
  rule:"A plebiscite is required for amendments to the organic law of an autonomous region ONLY IF the amendment CHANGES THE POLITICAL STRUCTURE of the autonomous region. The synchronization law did not alter the political structure → NO plebiscite.",
  xpn:["PROVINCE OF SULU v. MEDIALDEA: in the BARMM plebiscite, ABCD approved and Sulu REJECTED. Rule of majority does NOT apply across units — each participating unit proceeds INDEPENDENTLY. Only approving provinces join. Sulu is OUT."],
  xxpn:["BUT (Ali v. COMELEC issue): the BTA then took the parliamentary seats reserved for Sulu. Caloy's objection: SEMA v. COMELEC says only Congress can create districts, and a parliamentary district is functionally the same as a legislative district — yet Ali never mentioned Sema."],
  aid:"<span class='k'>“PLEBISCITE = KUNG STRUCTURE ANG BABAGUHIN.”</span> At <span class='k'>“SULU = SOLO.”</span> Bawat unit may sariling desisyon — hindi pakyawan.",
  verb:"A plebiscite may be necessary if there were amendments to the organic law, and ONLY if there were changes to the political structure of the autonomous region."},

 {t:"Fiscal autonomy: Secs. 5, 6, 7 (the answer to federalism)", 
  rule:"Each LGU has the power to CREATE ITS OWN SOURCES OF REVENUE (Art. X, Sec. 5), a JUST SHARE in national taxes (Sec. 6), and an EQUITABLE SHARE in the national wealth (Sec. 7). These are the counter-argument to federalism: if properly implemented, LGUs would already enjoy meaningful autonomy.",
  xpn:["The LGU's taxing power is subject to the limitations Congress may prescribe, and consistent with the basic policy of local autonomy."],
  aid:"<span class='k'>“5-CREATE, 6-JUST SHARE, 7-NATIONAL WEALTH.”</span> Tatlong numero, tatlong pangako.",
  verb:"Each local government unit shall have the power to create its own sources of revenue."}
]},

{
id:"termlimits", n:12, date:"Oct. 27", icon:"🔁",
title:"Term Limits & the Interruption Formula",
sub:"Ito ang pinaka-pattern-based na topic. Apat na tanong lang, then may cut-off rule. Memorize the formula, sagot ka na agad.",
rules:[
 {t:"THE FORMULA (gamitin mo 'to sa lahat ng term-limit question)", 
  rule:"(1) Under the three-term limit, was there an INTERRUPTION? (2) Was the interruption VOLUNTARY or INVOLUNTARY? (3) Is that term COUNTED? An INVOLUNTARY interruption is NOT counted. (4) CUT-OFF RULE: after an involuntary interruption, the officer STARTS FRESH.",
  xpn:["VOLUNTARY interruption (resignation, running for another office) → the term before IS counted, and it IS an interruption. INVOLUNTARY (succession by operation of law, recall, election protest ouster, dismissal, death) → term NOT counted, starts fresh.", "VOLUNTARY RENUNCIATION is expressly NOT an interruption (Art. VI, Secs. 4, 7; Art. X, Sec. 8)."],
  aid:"<span class='k'>“I-V-C-C”</span> — <b>I</b>nterruption? <b>V</b>oluntary? <b>C</b>ounted? <b>C</b>ut-off = fresh start. Isang linya lang, solve na. 🔁",
  verb:"The consequence of an involuntary interruption is that the term is not counted. If there was an involuntary interruption, the officer whose term was involuntarily interrupted starts fresh."},

 {t:"Succession by operation of law (Montemor)", c:["Montemor v. CA","Montebon v. COMELEC"],
  rule:"A Vice Mayor on his 3rd consecutive term succeeds as Mayor when the Mayor dies. In the next Vice Mayor election, he IS eligible: there was an interruption (he stopped being VM), it was INVOLUNTARY (by operation of law), the interrupted term is NOT counted — so he served only two consecutive VM terms.",
  aid:"<span class='k'>“MAMATAY ANG MAYOR = FRESH START.”</span> Succession by law is involuntary, kaya 'yung 3rd term mo, binura.",
  verb:"An involuntarily interrupted term is not counted."},

 {t:"Recall election is NOT a full term (Socrates, Mendoza v. De Leon)", c:["Socrates v. COMELEC","Mendoza v. De Leon"],
  rule:"After 3 consecutive terms, A may still run in a RECALL election held in the 2nd year of his successor's term — the one-year gap was an INVOLUNTARY interruption, making him eligible. If B wins the recall, he was never interrupted → his current term IS COUNTED → he has only TWO more consecutive terms. If A wins the recall and serves the remainder, he gets THREE more.",
  xpn:["RECALL TERM IS NOT A FULL TERM → therefore NOT COUNTED for the winner who was not previously serving. But for the incumbent who simply continues, it IS counted."],
  aid:"<span class='k'>“RECALL WINNER NA BAGO = NOT COUNTED. RECALL WINNER NA NAGPATULOY = COUNTED.”</span> At <span class='k'>“1 YEAR GAP = PWEDE NA SI A.”</span>",
  verb:"A recall term is not a full term. Hence, it is not counted."},

 {t:"Election protest ouster = involuntary; one month still counts as interruption", 
  rule:"A District Rep on his 3rd consecutive term loses the election protest one month before the term ends. He IS still eligible in the next election: involuntary interruption, the 3rd term is NOT counted, so he starts fresh. Conversely, the winning protestant who sat for only one month is entitled to THREE MORE — the one month is not a full term.",
  aid:"<span class='k'>“ONE MONTH PA, INTERRUPTION PA RIN.”</span> Hindi duration ang basehan, kundi involuntary ba.",
  verb:"An interruption is still an interruption. The third term is not counted, so he can still run."},

 {t:"District ↔ party-list shift (both counted)", 
  rule:"A District Rep who served two consecutive terms, skips a term, and returns as a PARTY-LIST representative has already used his 3rd consecutive term. He may NOT run again for District Rep, and may NOT run again as party-list rep. The three-term rule applies to BOTH district and party-list representatives.",
  xpn:["But the three-term limit applies to the NOMINEES, not to the party."],
  aid:"<span class='k'>“DISTRICT + PARTY-LIST = SAME BUCKET.”</span> Tatlong term, wala nang 4th — kahit magpalit ka ng uniform.",
  verb:"The three-term rule applies to both district and party-list representatives."},

 {t:"Conversion of a municipality into a city (Latasa)", c:["Latasa v. COMELEC"],
  rule:"A Municipal Mayor on his 3rd consecutive term becomes City Mayor when the municipality is converted into a city. In the first city election, he is NOT eligible. Only the CLASSIFICATION of the territory changed — the territory and the constituents remained the same.",
  xpn:["Nothing changed in substance → the previous terms in the municipality carry over."],
  aid:"<span class='k'>“MUNICIPALITY → CITY = SAME PEOPLE, SAME LAND = HINDI FRESH.”}</span>",
  verb:"Only the classification of the territory changed. The territory and the constituents remained the same."},

 {t:"Reapportionment does not reset the count (Naval)", c:["Naval v. COMELEC"],
  rule:"A Provincial Board Member served 3 consecutive terms in the old district; his district was reapportioned; he ran again in the reconfigured district. NOT allowed — the term in the reconfigured district is not a NEW term. The term attaches to the OFFICE, not to the district's boundaries.",
  xpn:["Asked in the 2018 Bar, and CLC was the examiner. 'Yan ang favorite niya."],
  aid:"<span class='k'>“TERM ATTACHES TO THE OFFICE, HINDI SA MAPA.”}</span> Bagong drawing, parehong opisina.",
  verb:"The term in the reconfigured district is not a new term. The term attaches to the office."},

 {t:"Suspension (preventive or as penalty) is NOT an interruption", 
  rule:"A Mayor on his 3rd consecutive term is placed under 6-month PREVENTIVE suspension, or is SUSPENDED AS A PENALTY. Neither is an interruption — he does not lose title to the office; he is merely stopped from acting. The term IS counted. He is BARRED from running.",
  xpn:["DISMISSAL is different — see Tallado below."],
  aid:"<span class='k'>“SUSPENDIDO ≠ TANGGAL.”}</span> Nakabitin ka lang, nasa'yo pa rin ang pwesto — kaya counted pa rin ang term.",
  verb:"A preventive suspension is not an interruption. You do not stop being the officer; you are merely prevented from continuing to act."},

 {t:"Dismissal IS an interruption (Tallado)", c:["Tallado v. COMELEC"],
  rule:"A Governor on his 3rd consecutive term is DISMISSED by the Ombudsman (immediately executory, appeal to CA under Rule 43, VP Governor succeeds). Later the CA and SC EXONERATE him and he is REINSTATED within the 3rd term. In the next gubernatorial election, he IS eligible: dismissal results in LOSS OF TITLE → that is an interruption.",
  xpn:["KEY DISTINCTION: DISMISSAL = loss of title = interruption. SUSPENSION = no loss of title = NOT an interruption.", "CLC does not like this ruling, because officials may connive to be dismissed and reinstated."],
  aid:"<span class='k'>“DISMISS = DATE. SUSPEND = SABIT.”</span> Dismissal = tanggal sa pwesto (interruption). Suspension = sabit lang (no interruption).",
  verb:"When he was ordered dismissed, he lost his title to the office. That is the immediate effect of an order of dismissal."}
]}
);
