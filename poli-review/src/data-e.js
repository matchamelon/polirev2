window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ PRACTICE SET 1 (Topics 1–12) ============ */
POLI.problems.push(
{
id:"p1", topic:"social-justice", diff:"easy", tags:["Calalang","police power"],
stem:"The City of A passed an ordinance relegating horse-drawn carriages to side streets and banning them from the city's main avenue, because motor vehicles had begun using that avenue and passengers of the carriages were in constant danger. B, a carriage driver, lost a substantial part of his livelihood and sued to nullify the ordinance, invoking the social justice provisions of Article II. The City admitted the loss of income but insisted the measure was a valid exercise of police power.",
ask:"Is the ordinance valid?",
opts:[
"The ordinance is void, because social justice requires that the State protect the livelihood of the poor and underprivileged.",
"The ordinance is valid, because it was enacted for a lawful purpose and employed lawful means, and the social justice provisions of Article II cannot be invoked to nullify a valid police power measure.",
"The ordinance is void, because it was not ratified by a plebiscite of the affected carriage drivers.",
"The ordinance is valid, but only if B is first paid just compensation for the loss of his livelihood."],
ans:1,
whyRight:"The rule from the transcript: social justice provisions are NOT self-executing — you cannot draw substantive rights from them, and you cannot use them to nullify a police power measure that satisfies the requisites. A valid police power measure requires lawful purpose and lawful means; here there was a genuine danger to life and limb (lawful purpose) and the relegation to side streets was a reasonable means.",
verb:"“These are not self-executing provisions. You cannot draw from them directly substantive rights. There would still need to be in place implementing legislation.”",
whyWrong:["Wrong. Social justice does not confer substantive rights directly — it needs implementing legislation, and it cannot defeat a valid police power measure.",
"Wrong. Plebiscites are required only for the creation, division, merger, abolition or boundary alteration of local political subdivisions (Art. X, Sec. 10), not for ordinances.",
"Wrong. Police power does not require just compensation — that is eminent domain. Under police power, the State need only show lawful purpose and lawful means."],
aid:"<b>“SOCIAL JUSTICE = PROMISE, HINDI PA RIGHT.”</b> At pag valid ang police power (lawful purpose + lawful means), talo ang social justice argument. 'Yan mismo ang nangyari sa Calalang.",
alac:{
ans:"The ordinance is valid.",
L:"Article II, Sections 9 and 10 are not self-executing and cannot be the source of substantive rights; a police power measure is valid when it has a lawful purpose and employs lawful means.",
app:"The danger to commuters supplied the lawful purpose; relegating carriages to side streets was a reasonable, non-oppressive means. B's loss of livelihood, though real, does not convert a valid police power measure into an unconstitutional one.",
C:"The ordinance stands; social justice yields to a valid exercise of police power."}
},

{
id:"p2", topic:"state", diff:"medium", tags:["MOA-AD","secession"],
stem:"The Government of the Republic and a separatist group drafted a memorandum of agreement, not yet signed, that would create a new juridical entity. The draft (1) identified the families, datus and sultans who would comprise the entity; (2) fixed its terrestrial domain, a 12-nautical-mile territorial sea and its internal waters; (3) provided for the enhancement of the existing autonomous regional government; and (4) gave the entity capacity to contract directly with other states, keeping 85% of revenues from resources within its territorial sea. A group of citizens filed a petition even before the signing, and the Solicitor General moved to dismiss on the ground that there was no actual case or controversy.",
ask:"How should the Court rule?",
opts:[
"Dismiss the petition — absent a signed document, there is no actual case or controversy, and the matter is a political question.",
"Uphold the agreement — the President's peace negotiation authority as Commander-in-Chief covers the entire document.",
"Take jurisdiction on the ground of transcendental importance, and strike down the agreement, because all the elements of a state are present and the associative relationship it creates paves the way for secession.",
"Remand the case for a plebiscite to determine whether the people in the affected areas consent to the new entity."],
ans:2,
whyRight:"The four elements of a state under Section 1 of the Montevideo Convention were all present — people, territory, government, and capacity to contract with other states (the external manifestation of sovereignty). That makes the entity state-like, and the associative relationship would pave the way for secession, which offends Art. II, Sec. 22 (IP rights must be within the framework of national unity and development) and the concept of local autonomy under Art. X. The Court may set aside the actual-case requirement for transcendental importance.",
verb:"History tells us that these associative relationships essentially pave the way for the eventual secession from the Republic.",
whyWrong:["Wrong. The Court may assume jurisdiction over matters of transcendental importance even without a signed, actionable document — as it in fact did.",
"Wrong. The peace negotiation authority makes the pursuit of the agreement proper in the first place, but it does not cure the unconstitutionality of the substantive provisions.",
"Wrong. The defect is not the absence of consent but the creation of an entity that would exercise external self-determination."],
aid:"<b>“BJE = BREAK-UP JUST EVENTUALLY.”</b> Kumpleto ang 4 elements → assocative relationship → secession → void. At <b>“INTERNAL = AUTONOMY, EXTERNAL = INDEPENDENCE.”</b>",
alac:{
ans:"The petition should be given due course and the agreement struck down.",
L:"Section 1 of the Montevideo Convention requires people, territory, government and capacity to enter into relations with other states; an associative relationship with an entity possessing all four paves the way for secession.",
app:"All four elements were present in the draft. Creating the entity would enable external self-determination (independence), which is not available to an autonomous region entitled only to internal self-determination (autonomy).",
C:"The agreement is unconstitutional."}
},

{
id:"p3", topic:"territory", diff:"medium", tags:["maritime zones","baselines"],
stem:"A foreign fishing vessel was apprehended 8 nautical miles from the outermost baseline of the Philippine archipelago, inside waters lying between two Philippine islands. The vessel's owners argue that the Philippines may only exercise jurisdiction, not sovereignty, over those waters, and that in any event the vessel was exercising freedom of navigation.",
ask:"Which is correct?",
opts:[
"The Philippines may exercise both sovereignty and jurisdiction, because the waters between the islands are internal (archipelagic) waters and the area 8 nautical miles from the baseline is part of the territorial sea.",
"The Philippines may only exercise jurisdiction, because all waters beyond the low-water mark are part of the contiguous zone.",
"The vessel is correct, because waters between islands are part of the high seas regardless of the archipelagic doctrine.",
"The Philippines may exercise sovereignty only up to 3 nautical miles, the rest being the exclusive economic zone."],
ans:0,
whyRight:"Under the archipelagic doctrine, the waters around, between and connecting the islands form part of the internal waters, and internal/archipelagic waters are effectively the same — waters landward of the baselines — over which the State exercises BOTH sovereignty and jurisdiction. From the baseline outward to 12 nautical miles is the territorial sea, over which sovereignty and jurisdiction are likewise exercised.",
verb:"“The waters around, between, and connecting the islands of the archipelago, regardless of their breadth or dimensions, form part of the internal waters of the Philippines.”",
whyWrong:["Wrong. The contiguous zone (from 12 to 24 nautical miles) is only for enforcing customs, fiscal, immigration and sanitary laws — it is not the whole area beyond the low-water mark.",
"Wrong. The archipelagic doctrine expressly makes these waters internal waters, not high seas.",
"Wrong. There is no 3-nautical-mile rule in the present regime; the territorial sea extends to 12 nautical miles from the baselines."],
aid:"<b>“12 – 24 – 200” = Territorial sea, Contiguous zone, EEZ.</b> At <b>“INTERNAL = ARCHIPELAGIC = LANDWARD OF BASELINE.”</b> Doon, sovereignty AT jurisdiction.",
alac:{
ans:"The Philippines may exercise both sovereignty and jurisdiction.",
L:"Article I, Section 1 embodies the archipelagic doctrine; the territorial sea extends 12 nautical miles from the baselines, over which the State exercises sovereignty and jurisdiction.",
app:"The 8-nautical-mile point is within the territorial sea, and the waters between the islands are internal waters. Neither is high seas, so freedom of navigation does not defeat Philippine authority.",
C:"The apprehension is valid."}
},

{
id:"p4", topic:"territory", diff:"hard", tags:["Arigo","UNCLOS","state immunity"],
stem:"A naval vessel of Country A, which has never ratified the UN Convention on the Law of the Sea, ran aground on a Philippine reef and damaged coral. Filipino citizens sought a writ of kalikasan against Country A. Country A invoked sovereign immunity, and the petitioners answered that it had waived immunity under a Visiting Forces Agreement. Separately, petitioners argue that the UNCLOS cannot be the basis of liability because Country A never ratified it.",
ask:"Which statement is most accurate?",
opts:[
"The UNCLOS cannot apply because Country A is not a signatory, but the VFA waiver covers all suits, including an application for a writ of kalikasan.",
"The UNCLOS may still be invoked because it merely formalizes generally accepted principles of international law, which bind even non-signatories; but the VFA waiver covers criminal jurisdiction only and is not consent to be sued for a writ of kalikasan.",
"The petition must fail entirely because a writ of kalikasan can only be filed against Philippine government agencies.",
"Country A is automatically liable because environmental damage is a crime against humanity."],
ans:1,
whyRight:"Two rules from Arigo v. Swift: (1) the UNCLOS is nothing more than a formalization of generally accepted principles of international law on maritime rights, so even non-signatories are bound; and (2) a waiver of immunity under a VFA covers only criminal jurisdiction and does not constitute consent to be sued, especially for extraordinary remedies such as a writ of kalikasan.",
verb:"“The UNCLOS is nothing more, nothing less than a formalization, a fixed form, of generally accepted principles of international law on maritime rights.”",
whyWrong:["Wrong on both counts. The VFA waiver is limited to criminal jurisdiction, and non-signatories are still bound by the UNCLOS principles.",
"Wrong. The writ of kalikasan may be issued against government or private parties, including foreign entities; the obstacle is immunity, not the nature of the respondent.",
"Wrong. There is no such doctrine; liability is civil and environmental, premised on the UNCLOS and environmental laws."],
aid:"<b>“UNCLOS = UNIVERSAL (kahit 'di signatory). VFA = CRIMINAL ONLY.”</b> Tandaan 'yan — dalawang hiwalay na puntos sa Arigo.",
alac:{
ans:"The second statement is correct.",
L:"Per Arigo v. Swift, the UNCLOS binds even non-signatories because it formalizes generally accepted principles of international law; the VFA waiver is limited to criminal jurisdiction.",
app:"Country A's non-ratification does not insulate it, but the VFA cannot be stretched into consent to a civil/environmental suit.",
C:"Liability may be pursued, but not through the VFA waiver."}
},

{
id:"p5", topic:"government", diff:"medium", tags:["belligerent occupation","political laws"],
stem:"During a military occupation of the Philippines, A published a manifesto condemning the occupying forces. Instead of being tried for a political offense, A was charged with libel and imprisoned. The occupation has now ended and the lawful government has been restored, but A remains in detention.",
ask:"What is the correct disposition?",
opts:[
"A must serve the sentence, because the Revised Penal Code is a non-political law that remained in force during the occupation.",
"A must be released, because the judgment involved a political offense and judicial decisions of a political character lose efficacy upon termination of the occupation; he may file a petition for habeas corpus.",
"A must be released only upon a formal proclamation by the President restoring the political laws.",
"A must serve the sentence but may claim damages from the occupying power."],
ans:1,
whyRight:"Non-political laws remain effective during occupation, but the offense here was in substance political. Judicial decisions of a political character rendered during a belligerent occupation lose efficacy upon termination of the occupation. Upon restoration, the political laws are automatically reinstated by operation of jus postliminium — no formal proclamation is needed — so continued detention has no basis and habeas corpus lies.",
verb:"Upon the termination of the occupation, the judicial decision involving that political offense ceases to be effective. The detained individual may therefore file a petition for a writ of habeas corpus.",
whyWrong:["Wrong. Although the RPC is non-political in form, treason and political offenses are treated as political in character and their judgments do not survive the occupation.",
"Wrong. Restoration under jus postliminium is AUTOMATIC — no formal announcement or authoritative act is required.",
"Wrong. The judgment itself is stripped of efficacy; there is no surviving obligation to serve."],
aid:"<b>“POLITICAL = PAUSE. NON-POLITICAL = PLAY.”</b> At <b>“JUS POSTLIMINIUM = AUTO-RESTORE.”</b> Walang proclamation na kailangan.",
alac:{
ans:"A must be released.",
L:"Political laws are suspended during occupation but are automatically reinstated upon its termination under jus postliminium; judicial decisions of a political character lose efficacy.",
app:"The libel charge was a pretext for a political offense. The decision being political in character, it ceased to be effective when the occupation ended.",
C:"Habeas corpus is the proper remedy."}
},

{
id:"p6", topic:"immunity", diff:"medium", tags:["money claim","further affirmative act"],
stem:"A was the architect for the construction of a government hospital. The appropriations for the building were already released and available, but the Secretary of National Defense refused to pay A's professional fees. A sued the Secretary. The Office of the Solicitor General moved to dismiss, arguing that the suit is against the State and that prior consent is required.",
ask:"How should the court rule?",
opts:[
"Dismiss the case, because a suit against a department secretary is a suit against the State.",
"Dismiss the case, because money claims against the State are within the exclusive original jurisdiction of the Commission on Audit.",
"Deny the motion, because the State had already acted by making the funds available, and no further affirmative act by the State is needed to satisfy the claim.",
"Deny the motion, because state immunity does not apply to contracts."],
ans:2,
whyRight:"The formula: if satisfying a money claim requires a FURTHER AFFIRMATIVE ACT by the State (i.e., appropriations), the suit is really against the State and prior consent is required. But where Congress has already appropriated the funds and the agent simply refuses to pay, the claim can be satisfied by the agent alone — hence it is a suit against the agent, not the State.",
verb:"If the money claim would require further affirmative act on the part of the State, then it is a suit against the State, for which prior consent is necessary.",
whyWrong:["Wrong. Naming a secretary is not decisive — you must test whether a further affirmative act by the State is needed.",
"Wrong. COA's primary jurisdiction covers liquidated claims and quantum meruit, and here the issue posed is immunity, not the forum for a money claim.",
"Wrong. Contracts do not automatically generate consent — you must test the character of the contract (jure imperii vs. jure gestionis)."],
aid:"<b>“MONEY + NO FUNDS = STATE. MONEY + MAY FUNDS = AGENT.”}</b> Tanungin mo: saan kukunin ang pambayad? Kung meron na, agent lang ang kasuhan.",
alac:{
ans:"The motion must be denied.",
L:"A suit is against the State when its satisfaction requires a further affirmative act by the State, such as appropriations.",
app:"Funds for the hospital were already appropriated and available. If the Secretary wanted to pay, he could have. The judgment can be satisfied without any further legislative act.",
C:"The suit is against the agent and may proceed without prior consent."}
},

{
id:"p7", topic:"immunity", diff:"medium", tags:["jure imperii","jure gestionis"],
stem:"A foreign state leased a building in Manila for the purpose of establishing its embassy. A dispute arose over the lease. Later, with the ambassador's authority, the state subleased ground-floor segments to three fast-food chains, and a dispute arose over those subleases. The lessor sued on both disputes.",
ask:"Which is correct?",
opts:[
"Both disputes require prior consent, because both involve a foreign sovereign.",
"The embassy lease is an act jure imperii requiring prior consent; the commercial subleases are acts jure gestionis which constitute implied consent to be sued.",
"Both disputes may proceed without prior consent, because the State shed its immunity when it entered into a contract.",
"The subleases require prior consent, but the embassy lease does not, because leases are proprietary in nature."],
ans:1,
whyRight:"The character of the transaction governs. A lease to establish an embassy pursues a sovereign objective — an act jure imperii — so no suit lies without prior consent. Subleasing segments to commercial establishments is a proprietary act — jure gestionis — which itself constitutes consent to be sued.",
verb:"The contract of lease is for the purpose of establishing an embassy... That is a sovereign function. It is an act jure imperii, and remember the rule for acts jure imperii: no suit without prior consent.",
whyWrong:["Wrong. The commercial subleases are jure gestionis and are suable.",
"Wrong. That is the traditional view, but you must still test the NATURE of the contract.",
"Wrong. It is the reverse — the embassy lease is the sovereign act."],
aid:"<b>“IMPERII = INDI (immune). GESTIONIS = GO (suable).”</b> Embassy = sovereign. Jollibee/McDo/BK = business.",
alac:{
ans:"The first dispute is shielded; the second is not.",
L:"Acts jure imperii require prior consent for suit; acts jure gestionis constitute implied consent.",
app:"The embassy lease serves a sovereign purpose. The subleases are commercial contracts for profit, entered into with the ambassador's authority.",
C:"Only the sublease dispute may proceed."}
},

{
id:"p8", topic:"immunity", diff:"hard", tags:["DFA certification","foreign agents"],
stem:"A corporation entered into a memorandum of agreement with a government agency for a railway project. When disputes arose and it was sued, the corporation claimed immunity as a direct agent of a foreign state. It presented certifications from the Solicitor General, the Government Corporate Counsel, and the foreign state's ambassador, all attesting to its sovereign character. The evidence, however, showed that the corporation solicited the agreement on its own and performed purely commercial functions here.",
ask:"What is the correct ruling?",
opts:[
"The corporation is immune, because the Solicitor General and the Government Corporate Counsel certified its status.",
"The corporation is immune, because an ambassador's certification is conclusive on Philippine courts.",
"The corporation is not immune, because immunity for foreign agents is a question of evidence, and only the Secretary of Foreign Affairs may certify the availability of sovereign immunity — and even that certification is subject to the Court's inquiry into its intrinsic validity.",
"The corporation is not immune, because a foreign corporation can never claim immunity in Philippine courts."],
ans:2,
whyRight:"Two rules: (1) for foreign states and their agents, immunity is a QUESTION OF EVIDENCE — you test actual functions; (2) only the Secretary of Foreign Affairs may certify immunity, and the Court is not precluded from inquiring into the intrinsic validity of even that certification. The certifications of the SG, the GCO and an ambassador do not suffice. On the evidence, the corporation acted in a private capacity.",
verb:"“It is only the Secretary of Foreign Affairs who can certify as to the availability of the claim of sovereign immunity as may be claimed by any state or agent of a foreign state.”",
whyWrong:["Wrong. The Solicitor General has no business making that certification.",
"Wrong. Even the ambassador's affirmation does not substitute for the Secretary of Foreign Affairs' certification.",
"Wrong. Foreign corporations may claim immunity if they are shown to be agents of a foreign state performing sovereign functions."],
aid:"<b>“ONLY ONE MOUTH: SFA.”}</b> Hindi SG. Hindi GCO. Hindi ambassador. At kahit SFA, pwede pa ring i-scrutinize ng SC.",
alac:{
ans:"No immunity.",
L:"Immunity of foreign states and their agents is a question of evidence; only the Secretary of Foreign Affairs may certify it, and such certification is subject to judicial inquiry into its intrinsic validity.",
app:"The corporation solicited the MOA independently and performed commercial functions, so it was here in a private capacity. The SG's and GCO's certifications are not the proper vehicle.",
C:"The corporation is subject to Philippine jurisdiction as an ordinary foreign corporation doing business."}
},

{
id:"p9", topic:"immunity", diff:"medium", tags:["unincorporated agency","primary function"],
stem:"The Bureau of Customs, an unincorporated government agency performing primarily governmental functions, was sued for breach of an arrastre and maintenance contract — clearly a proprietary undertaking. It moved to dismiss on the ground of state immunity.",
ask:"How should the court rule?",
opts:[
"The suit may proceed, because the cause of action arose from a proprietary act.",
"The suit must be dismissed, because the agency's primary function is governmental, and the character of the specific act sued upon does not remove the immunity.",
"The suit must be dismissed only if the agency's charter does not allow it to be sued.",
"The suit may proceed, because unincorporated agencies are never immune."],
ans:1,
whyRight:"For UNINCORPORATED agencies with dual functions, the test is the PRIMARY FUNCTION. If the primary function is governmental, the agency is immune even if the particular act sued upon is proprietary. Consent is still required.",
verb:"Even if the cause of action were on the basis of its performance of proprietary act, the fact that its primary function is governmental, needs consent pa rin. Hence, immune still.",
whyWrong:["Wrong. The proprietary character of the specific act does not control where the agency's primary function is governmental.",
"Wrong. The charter test applies to INCORPORATED agencies, not unincorporated ones.",
"Wrong. Unincorporated agencies performing primarily governmental functions are immune without prior consent."],
aid:"<b>“INCORPORATED = CHARTER. UNINCORPORATED = PRIMARY FUNCTION.”</b> At <b>“PRIMARY PA RIN ANG BOSS”</b> — proprietary act, pero governmental ang primary = immune pa rin.",
alac:{
ans:"The motion should be granted.",
L:"An unincorporated government agency performing primarily governmental functions is immune from suit without its consent, tested by its primary function.",
app:"The Bureau of Customs performs primarily governmental functions. The arrastre contract is proprietary, but the primary-function test still yields immunity.",
C:"The suit must be dismissed absent consent."}
},

{
id:"p10", topic:"immunity", diff:"medium", tags:["COA","estoppel"],
stem:"A hospital equipment supplier delivered supplies to a provincial government and was not paid. It sued for payment before the Regional Trial Court. The province participated fully in the trial, filed pleadings, and cross-examined witnesses. On appeal, the province argued for the first time that the Commission on Audit has primary jurisdiction over money claims against the State. The supplier countered that the province is estopped.",
ask:"Which is correct?",
opts:[
"The province is estopped, because it participated in the proceedings without objecting to jurisdiction.",
"Primary jurisdiction cannot be the subject of estoppel or waiver; the claim must be pursued before the Commission on Audit.",
"The RTC may continue, because the claim involves a contract and not a money claim.",
"Primary jurisdiction may be waived, but only expressly and in writing."],
ans:1,
whyRight:"CA 327 gives COA primary jurisdiction over money claims against the State. Primary jurisdiction is a matter of law that cannot be waived or lost by estoppel — participation in the trial does not cure the defect.",
verb:"Primary jurisdiction cannot be the subject of estoppel or waiver.",
whyWrong:["Wrong. Euro-Med squarely rejected estoppel in this situation.",
"Wrong. A liquidated contractual claim for supplies delivered is precisely a money claim against the State.",
"Wrong. Primary jurisdiction cannot be waived at all — expressly or impliedly."],
aid:"<b>“PRIMARY JURISDICTION = WALANG ESTOPPEL.”</b> Kahit umattend sila ng trial, hindi 'yon waiver. File sa COA.",
alac:{
ans:"The claim must be filed with COA.",
L:"Commonwealth Act 327 vests primary jurisdiction over money claims against the State in the Commission on Audit; primary jurisdiction cannot be waived or estopped.",
app:"The claim for payment for supplies is a liquidated money claim. The province's participation in the trial does not confer jurisdiction.",
C:"The RTC must be divested; the claim belongs to COA."}
},

{
id:"p11", topic:"immunity", diff:"hard", tags:["Taisei","COA authority"],
stem:"A judgment for a sum of money was rendered against the government in favor of a contractor. The case was referred to the Commission on Audit, which disapproved the award after finding that the trial court misappreciated the facts and misapplied the law. The contractor argues that COA exceeded its authority.",
ask:"Which is correct?",
opts:[
"COA acted within its authority, because it may review the factual and legal findings of the court in money claims against the State.",
"COA exceeded its authority; in acting on a referred judgment it may only determine whether there are appropriations and whether the procedure for disbursement was properly followed.",
"The judgment is immediately executory, because a final judgment cannot be reviewed by an administrative body.",
"COA's action is valid because money claims against the State fall under its exclusive original jurisdiction regardless of the amount."],
ans:1,
whyRight:"Per Taisei Shimizu, COA's function on a referred judgment against the State is limited to two questions: (1) are there appropriations? and (2) was the procedure for disbursement properly followed? It cannot reverse the court's findings of fact or conclusions of law.",
verb:"COA can only do two things — by way of action on the referred judgment against the State. It answers these questions: (1) Are there appropriations? (2) Was the procedure for the disbursement properly followed?",
whyWrong:["Wrong. COA is not an appellate court over judicial findings.",
"Wrong. A judgment against the State is not immediately executable — it must first be referred to COA.",
"Wrong. COA's authority here is not original and exclusive; it is exercised on a referred judgment, and is limited in scope."],
aid:"<b>“COA = 2 QUESTIONS LANG.”</b> May pera ba? Tama ba ang procedure? Wala nang iba — hindi ka pwedeng mag-reverse ng findings ng korte.",
alac:{
ans:"COA exceeded its authority.",
L:"Under Taisei Shimizu, COA's action on a referred judgment against the State is limited to checking the existence of appropriations and compliance with disbursement procedure.",
app:"COA nullified the court's conclusions of law and findings of fact — matters outside its authority. It may approve or disapprove, but only on those two grounds.",
C:"The disapproval, insofar as it rests on factual and legal re-evaluation, is void."}
},

{
id:"p12", topic:"separation", diff:"medium", tags:["necessary implication","Angara"],
stem:"A law creating an electoral commission provides only that the commission shall 'decide election contests.' The commission promulgated rules of procedure prescribing deadlines for filing protests, and a protest was dismissed for being filed out of time. The protestant argues that the commission had no power to promulgate rules or prescribe deadlines, since the law says nothing about rule-making.",
ask:"Is the commission's action valid?",
opts:[
"Invalid, because a power not expressly conferred is deemed withheld.",
"Valid, under the doctrine of necessary implication, because the power to prescribe rules and deadlines is reasonably necessary to the exercise of the power to decide election contests.",
"Valid, but only if Congress subsequently ratifies the rules.",
"Invalid, because only the Supreme Court may promulgate rules of procedure."],
ans:1,
whyRight:"The doctrine of necessary implication: all powers reasonably necessary for the exercise of an expressly granted power are deemed impliedly granted. Deciding election contests necessarily includes prescribing the procedure and deadlines for them.",
verb:"All powers necessary to the exercise of the power expressly granted are deemed impliedly granted. The fact that a particular power has not been expressly conferred does not necessarily mean that it is not possessed by the officer claiming it.",
whyWrong:["Wrong. That reverses the doctrine — implied powers exist where reasonably necessary.",
"Wrong. Ratification is not required; the power exists from the moment of the express conferment.",
"Wrong. The Supreme Court's rule-making power coexists with the power of quasi-judicial bodies to adopt their own procedural rules, which remain effective unless disapproved by the Court."],
aid:"<b>“NECESSARY IMPLICATION = NEEDED PARA GUMANA.”</b> Pero may limit: approve lang, hindi remove.",
alac:{
ans:"The commission acted validly.",
L:"Under the doctrine of necessary implication, powers reasonably necessary to the exercise of an express power are impliedly granted.",
app:"Prescribing deadlines is reasonably necessary to the power to decide election contests — without them, the power could not be exercised efficiently. The express power presupposes the procedural authority.",
C:"The dismissal stands."}
},

{
id:"p13", topic:"inquiries", diff:"medium", tags:["Garcillano","publication"],
stem:"The 19th Congress published general rules of procedure that included a rule on legislative investigations. The last provision of the general rules stated that 'these rules shall remain effective upon publication until amended.' No amendment was made. The 20th Congress then conducted an investigation invoking that rule, without publishing the rules anew. A resource person challenged the inquiry.",
ask:"Is the challenge meritorious?",
opts:[
"No, because the rules expressly provide that they remain effective until amended, and no amendment was made.",
"No, because the rules of procedure of either House need not be published at all.",
"Yes, because every Congress must publish its own rules on legislative inquiries — the Congress is not a continuing body.",
"Yes, because only the Supreme Court may prescribe the rules for legislative investigations."],
ans:2,
whyRight:"Under Art. VI, Sec. 21, inquiry rules must be DULY PUBLISHED. Since Congress is not a continuing body, the 20th Congress cannot simply carry over the 19th Congress's published inquiry rules — it must publish them during its own existence. The general continuance proviso does not save it.",
verb:"Every Congress has to publish its rules on legislative inquiries for them to be properly applied in that Congress... because the Congress is not a continuing body.",
whyWrong:["Wrong. That was precisely the argument rejected in Garcillano — the general proviso does not cure the absence of publication in the current Congress.",
"Wrong. There is no constitutional requirement for the rules of procedure generally — but there IS one for the rules on legislative inquiries under Sec. 21.",
"Wrong. Each House prescribes its own rules; the Supreme Court's rule-making power does not extend to internal legislative procedure."],
aid:"<b>“GENERAL PROVISO = NO. SPECIFIC PROVISO = GO.”</b> Naka-attach sa buong Rules = hindi tumatagos. Naka-attach sa Rule 17 lang = tumatagos (Ong v. Senate).",
alac:{
ans:"The challenge is meritorious.",
L:"Article VI, Section 21 requires duly published rules of procedure for legislative inquiries, and Congress is not a continuing body.",
app:"The rules invoked were published only during the 19th Congress. Without republication in the 20th Congress, they cannot be applied, and the general continuance clause does not satisfy Sec. 21.",
C:"The inquiry is invalidly conducted."}
},

{
id:"p14", topic:"inquiries", diff:"medium", tags:["self-incrimination","legislative contempt"],
stem:"A is a respondent in a pending plunder case before the Sandiganbayan. The Senate subpoenaed him for an inquiry whose subject mirrors the criminal case. On advice of counsel, A refused to appear at all, invoking his right against self-incrimination. The Senate cited him for contempt.",
ask:"Which is correct?",
opts:[
"A's refusal is justified, because an accused may invoke the right against self-incrimination and refuse to testify altogether.",
"A must appear, because the right against self-incrimination may be invoked only as to incriminating questions as and when propounded; when he appears, he may then invoke it.",
"A need not appear, because the inquiry is sub judice and therefore entirely prohibited.",
"The Senate may compel A to answer all questions, because the right against self-incrimination does not apply in legislative inquiries."],
ans:1,
whyRight:"In criminal prosecutions, an accused may refuse to testify altogether. But an ORDINARY WITNESS in a legislative investigation must first obey the subpoena and may invoke the right only as to incriminating questions as and when propounded. Refusing to appear exposes him to legislative contempt.",
verb:"The application of this right would only be with respect to incriminating questions as and when they are propounded.",
whyWrong:["Wrong. The absolute-refusal rule applies to the accused in a criminal case, not to a witness in a legislative inquiry.",
"Wrong. Sub judice limits the SUBJECT of inquiry; it does not justify defying a subpoena issued by a chamber acting within its authority.",
"Wrong. The right applies in legislative inquiries, though only question by question."],
aid:"<b>“APPEAR MUNA, OBJECT LATER.”}</b> Sa legislative inquiry, hindi ka pwedeng basta 'di sumipot. Pagdating mo, doon ka mag-invoke, per question.",
alac:{
ans:"The contempt citation is valid.",
L:"The right against self-incrimination in legislative investigations may be invoked only with respect to incriminating questions as and when propounded; a witness must first obey the subpoena.",
app:"A is a witness, not an accused, in the legislative proceeding. He was obliged to appear; his blanket refusal justified the contempt citation.",
C:"A must appear and invoke the right question by question."}
},

{
id:"p15", topic:"inquiries", diff:"hard", tags:["self-incrimination","double jeopardy","immunity"],
stem:"A had been convicted of murder, served his sentence, and was released. He was later subpoenaed by the Senate and asked how he committed the killing. He invoked the right against self-incrimination. In a separate case, B, a co-accused who had been granted immunity and discharged as a state witness, was asked during trial about the commission of the offense.",
ask:"May A and B invoke the right?",
opts:[
"Both may invoke it, because the questions relate to criminal offenses.",
"A may invoke it because he already served his sentence, but B may not because his immunity is conditional.",
"Neither may invoke it — A can no longer be prosecuted for the same offense due to double jeopardy, and B is protected by his grant of immunity, so the answers cannot incriminate them.",
"Both may invoke it, because the right is absolute once the question relates to a criminal act."],
ans:2,
whyRight:"The test is whether the answer has a tendency to lead to prosecution and possible conviction. A cannot be prosecuted again for the same offense (double jeopardy), and B is covered by immunity — hence nothing about those questions is incriminating.",
verb:"The answer there is no because he cannot be held criminally liable for the same offense. Double jeopardy.",
whyWrong:["Wrong. The mere criminal flavor of the question does not create the privilege; there must be exposure to prosecution.",
"Wrong. Both are insulated — A by double jeopardy, B by immunity.",
"Wrong. The right is not absolute; it yields where no penal exposure remains."],
aid:"<b>“INCIMINATING = MAY KASO PA. WALA NANG KASO = WALA NANG RIGHT.”}</b> Double jeopardy at immunity — parehong pumapatay sa privilege.",
alac:{
ans:"Neither may invoke the right.",
L:"The right against self-incrimination covers only answers that may tend to lead to prosecution and conviction for a criminal offense.",
app:"A has served his sentence, so double jeopardy bars re-prosecution. B has been granted immunity. Neither faces penal exposure from the answers.",
C:"Both may be compelled to answer."}
},

{
id:"p16", topic:"oversight", diff:"medium", tags:["legislative veto","JLOC"],
stem:"A law delegates to the Secretary of Finance the power to promulgate implementing rules. The same law creates a Joint Legislative Oversight Committee composed of senators and representatives, and empowers it to APPROVE, disapprove, or modify the implementing rules before they take effect. The Committee deleted one section and rewrote another.",
ask:"What is the status of this arrangement?",
opts:[
"Valid, because Congress has oversight power over the implementation of laws.",
"Unconstitutional — it violates separation of powers because rule-making is enforcement; it violates the rule on presentment because the changes effectively amended the law; and it pre-empts the Supreme Court's power to nullify the rules.",
"Valid, because the President can always veto the Committee's actions.",
"Unconstitutional, but only to the extent that the Committee members also sit in Congress."],
ans:1,
whyRight:"This is exactly Abakada Guro and Macalintal. Rule-making is enforcement — an executive function. Committee changes effectively amend the law, requiring presentment. And once the rules are promulgated, only the Supreme Court may nullify them; the Committee pre-empts that exclusive judicial power.",
verb:"Once the implementing rules would have been promulgated by the delegates... only the Supreme Court can nullify them. What happened here? The Joint Legislative Oversight Committee preempted the Supreme Court's exercise of this exclusive judicial power.",
whyWrong:["Wrong. Oversight is valid only as scrutiny — not as a legislative veto over rules.",
"Wrong. The veto power is irrelevant; the defect is the Committee's exercise of executive and judicial functions.",
"Wrong. The invalidity goes to the Committee's power to approve or modify rules, not to its composition."],
aid:"<b>“APPROVE RULES = VOID. COORDINATE LANG = VALID.”}</b> Tatlong dahilan: Separation of powers, Presentment, Pre-emption.",
alac:{
ans:"The arrangement is unconstitutional.",
L:"Legislative veto violates separation of powers, the rule on presentment, and the Supreme Court's exclusive power to nullify administrative rules.",
app:"The Committee approved and rewrote implementing rules. Rule-making is enforcement; its alteration effectively amended the statute without presentment; and its prior approval displaced judicial review.",
C:"The legislative veto is void."}
},

{
id:"p17", topic:"appointments", diff:"easy", tags:["six categories","CA confirmation"],
stem:"The President appointed A as Commissioner of the National Labor Relations Commission, and B as Commissioner of the Commission on Human Rights. Neither appointment was submitted to the Commission on Appointments, which prompted a suit to declare both appointments void.",
ask:"Are the appointments valid without confirmation?",
opts:[
"Yes, both — neither position falls within the first four categories that require confirmation.",
"No — all presidential appointments to commissions require confirmation.",
"Only A's appointment is valid; CHR commissioners require confirmation.",
"Only B's appointment is valid; NLRC commissioners require confirmation."],
ans:0,
whyRight:"Only the first four categories in Art. VII, Sec. 16 require CA confirmation: heads of executive departments, ambassadors/public ministers/consuls, AFP officers from colonel or naval captain, and officers whose appointments are vested by the Constitution. NLRC commissioners fall under the fifth category (Calalang v. Carague); CHR commissioners fall under the sixth (Bautista v. Salonga).",
verb:"SC clarified that of the six categories, only the first four require confirmation by the Commission on Appointments.",
whyWrong:["Wrong. There is no such blanket rule.",
"Wrong. CHR commissioners do not require confirmation — they fall under the sixth category.",
"Wrong. NLRC commissioners do not require confirmation."],
aid:"<b>“4 LANG ANG CA”</b> — Cabinet, Ambassadors, Colonels, Constitutional. The rest = 5th (inherent) or 6th (by law).",
alac:{
ans:"Both appointments are valid without confirmation.",
L:"Only the first four categories under Article VII, Section 16 require confirmation by the Commission on Appointments.",
app:"NLRC commissioners fall under the fifth category and CHR commissioners under the sixth. Neither requires confirmation.",
C:"Both appointments are valid."}
},

{
id:"p18", topic:"appointments", diff:"hard", tags:["ad interim","next adjournment"],
stem:"A was given an ad interim appointment as Secretary of Health on October 1, during the recess of Congress. Congress convened in a special session from October 15 to October 20. The Commission on Appointments did not act on A's appointment during that special session. Congress then went into recess again, and the next regular session convened in July.",
ask:"What is the status of A's appointment after October 20?",
opts:[
"It continues until the next regular session, because 'next adjournment' always refers to the adjournment of the next regular session.",
"It lapsed upon the adjournment of the intervening special session on October 20, because the Commission on Appointments was then alive and could have acted.",
"It remains valid indefinitely until the Commission on Appointments acts on it.",
"It lapsed immediately upon appointment, because ad interim appointments are merely acting appointments."],
ans:1,
whyRight:"For ad interim appointments, 'next adjournment' may refer to the adjournment of the next REGULAR session OR of an INTERVENING SPECIAL session — because during any session, regular or special, the Commission on Appointments is alive and could have considered the appointment.",
verb:"During the intervening special session, the CA could have met and considered the Oct. 1 appointment. If it did not, the appointment lapses when that special session adjourns.",
whyWrong:["Wrong. That is the rule for EMERGENCY POWERS (Art. VI, Sec. 23(2)), not for ad interim appointments.",
"Wrong. The appointment lapses by operation of the Constitution; it cannot remain valid indefinitely.",
"Wrong. An ad interim appointment is a PERMANENT appointment, not an acting one."],
aid:"<b>“EMERGENCY = REGULAR ONLY. AD INTERIM = REGULAR OR SPECIAL.”}</b> Sa ad interim, pwede namang magpulong ang CA kahit special session.",
alac:{
ans:"The appointment lapsed on October 20.",
L:"Under Article VII, Section 16(2), an ad interim appointment is effective until disapproval or until the next adjournment, which may be that of an intervening special session.",
app:"The Commission on Appointments was available during the special session. It did not act. The appointment was therefore bypassed when that session adjourned.",
C:"A has no valid appointment in effect."}
},

{
id:"p19", topic:"localgov", diff:"medium", tags:["plebiscite","HUC"],
stem:"A law converts a component city into a highly urbanized city. The law is silent on who shall vote in the plebiscite. The city's residents overwhelmingly favor conversion; the provincial government opposes it, arguing that a plebiscite limited to the city's voters is sufficient and that the province's participation would violate the principle of local autonomy.",
ask:"Who should participate in the plebiscite?",
opts:[
"Only the registered voters of the component city, since it is their status that is being changed.",
"Only the registered voters of the province, excluding the city, since the province loses supervision.",
"The registered voters of the entire province, including the city, because both political and economic effects are felt province-wide.",
"No plebiscite is needed, because conversion is a purely administrative reclassification."],
ans:2,
whyRight:"Conversion to an HUC terminates the province's political supervision and stops the province's basic services; economically, the city gets its own IRA which is carved out of the province's share. Both effects are felt throughout the province — hence the entire province votes.",
verb:"Those economic effects will affect the entire constituency. Therefore, the electorate in the entire province should participate.",
whyWrong:["Wrong. The political and economic effects extend beyond the city.",
"Wrong. The city's own voters are not excluded — the entire province includes them.",
"Wrong. Conversion from component city to HUC requires a plebiscite under Art. X, Sec. 10."],
aid:"<b>“HUC = BUONG PROBINSYA BUMOBOTO.”}</b> Pero <b>“HUC NA TALAGA = WALA NA SA PLEBISCITE”</b> (Del Rosario: Puerto Princesa excluded).",
alac:{
ans:"The entire province votes.",
L:"Article X, Section 10 requires a plebiscite in the political units directly affected; conversion to an HUC directly affects the province.",
app:"Political supervision ceases and IRA shares are realigned, so the province and its other localities are affected. Del Rosario v. COMELEC confirms that units already outside the province's supervision (like an existing HUC) are excluded.",
C:"The provincial electorate, including the city, must vote."}
},

{
id:"p20", topic:"termlimits", diff:"easy", tags:["interruption","succession"],
stem:"A served three consecutive terms as Vice Mayor. During the third term, the Mayor died and A succeeded as Mayor by operation of law. In the next election, A filed a certificate of candidacy for Vice Mayor. B challenged it, invoking the three-term limit.",
ask:"Is A eligible?",
opts:[
"No, because he has already served three consecutive terms as Vice Mayor.",
"Yes, because his succession to the mayoralty was an involuntary interruption, and the interrupted term is not counted.",
"No, because succession by operation of law is a voluntary act on his part.",
"Yes, but only if he runs for Mayor and not for Vice Mayor."],
ans:1,
whyRight:"Apply the formula: was there an interruption? Yes. Was it voluntary? No — succession by operation of law is involuntary. Is the interrupted term counted? No. A therefore served only two consecutive terms as Vice Mayor and is eligible.",
verb:"An involuntarily interrupted term is not counted. In the case of this VM, he served only two consecutive terms. In the next VM election, he is eligible.",
whyWrong:["Wrong. The third term was involuntarily interrupted and is not counted.",
"Wrong. Succession by operation of law is involuntary.",
"Wrong. The eligibility turns on the count, not on which office he seeks."],
aid:"<b>“I-V-C-C”</b> — Interruption? Voluntary? Counted? Cut-off (fresh start). Succession by law = involuntary = fresh.",
alac:{
ans:"A is eligible.",
L:"The three-term limit excludes involuntarily interrupted terms; after an involuntary interruption the officer starts fresh.",
app:"A's ascent to the mayoralty by operation of law terminated his incumbency as Vice Mayor involuntarily. That third term is not counted.",
C:"A may run for Vice Mayor."}
},

{
id:"p21", topic:"termlimits", diff:"hard", tags:["recall","Socrates"],
stem:"A served three consecutive terms as Governor and was barred from running in the next election, which B won. In the second year of B's term, a recall election was held. B won the recall. In the next regular election, B filed a certificate of candidacy for Governor. A challenger argued that B should be limited to two more terms, because the recall term counted as his first.",
ask:"How many more consecutive terms may B serve?",
opts:[
"Three, because the recall term is not a full term and is not counted.",
"Two, because there was no interruption in B's incumbency — the recall term is counted as his first term.",
"None, because the recall election consumed his term limit.",
"One, because the recall term is counted as half a term."],
ans:1,
whyRight:"B never stopped being Governor; there was no interruption. His first term — during which the recall was held — is COUNTED. He therefore has two more consecutive terms left. Note the contrast: a recall term won by someone who was NOT previously serving (like A) is not counted because it is not a full term.",
verb:"There was no interruption. B won the recall election, so he never stopped being Governor. His first term, during which the recall election was held, is counted.",
whyWrong:["Wrong. That rule applies to the winner who was not previously the incumbent (e.g., A).",
"Wrong. Recall does not consume the limit.",
"Wrong. There is no half-term rule."],
aid:"<b>“RECALL WINNER NA NAGPATULOY = COUNTED (2 na lang). RECALL WINNER NA BAGO = NOT COUNTED (3 pa).”</b>",
alac:{
ans:"B may serve two more consecutive terms.",
L:"A term during which the officer was not interrupted is counted; a recall term is not a full term only in favor of one who was not previously the incumbent.",
app:"B remained Governor throughout. The recall term is his first; he has two more within the three-term limit.",
C:"B's certificate of candidacy is valid for two more terms."}
},

{
id:"p22", topic:"termlimits", diff:"medium", tags:["suspension","dismissal"],
stem:"A was serving his third consecutive term as Mayor when the Ombudsman placed him under preventive suspension for six months. He served the suspension and returned to office. He then filed a certificate of candidacy for the same position. In a separate municipality, B was dismissed by the Ombudsman in the third month of his third term; the Court of Appeals and the Supreme Court later exonerated him within the same term, and he was reinstated. B also filed a certificate of candidacy.",
ask:"Who is eligible?",
opts:[
"Both are eligible, because both were prevented from serving part of their third term.",
"Neither is eligible, because both were disciplined.",
"A is not eligible, because suspension does not interrupt the term; B is eligible, because dismissal results in the loss of title to the office and is an interruption.",
"A is eligible, because preventive suspension is involuntary; B is not, because he was reinstated."],
ans:2,
whyRight:"Suspension — whether preventive or as a penalty — does not divest the officer of title; he is merely stopped from acting. The term is included in the count. Dismissal, on the other hand, results in the loss of title; that is an interruption, even if the officer is later reinstated.",
verb:"A preventive suspension is not an interruption. You do not stop being the officer; you are merely prevented from continuing to act.",
whyWrong:["Wrong. Being prevented from acting is not the same as losing title.",
"Wrong. B's dismissal was an interruption.",
"Wrong. Preventive suspension is involuntary in one sense, but it is not an interruption — and B's reinstatement does not undo the interruption caused by his dismissal."],
aid:"<b>“DISMISS = DATE (loss of title = interruption). SUSPEND = SABIT (no interruption).”</b>",
alac:{
ans:"Only B is eligible.",
L:"Suspension does not result in loss of title and is not an interruption; dismissal results in loss of title and is an interruption.",
app:"A's preventive suspension left his title intact, so his third term counts and he is barred. B lost title upon dismissal; the interruption makes him eligible despite reinstatement within the term.",
C:"A is disqualified; B may run."}
},

{
id:"p23", topic:"adminlaw", diff:"medium", tags:["invalid delegation","Ynot"],
stem:"An executive order provided that confiscated carabeef shall be disposed of 'in such manner as the officer designated may see fit,' without specifying any standard or limits. An officer then ordered the carabeef sold at prices below market. The order's validity was challenged.",
ask:"What is the result?",
opts:[
"Valid, because the executive has the initiative in enforcement and may choose the most efficient disposition.",
"Invalid, because the discretion given was both dangerous and generous — the law lacked a sufficient standard to guide the delegate.",
"Valid, because the law's title stated its purpose, satisfying the sufficient standard test.",
"Invalid, because only Congress may dispose of confiscated goods."],
ans:1,
whyRight:"This mirrors Ynot. A delegation is invalid if it gives the delegate a discretion 'dangerous and generous' — the law must supply a sufficient standard. 'As the officer may see fit' is a license to run riot.",
verb:"The discretion given was both dangerous and generous, so the delegation was invalid.",
whyWrong:["Wrong. Enforcement initiative is subject to the sufficient standard requirement.",
"Wrong. The title is not the standard; the standard must guide implementation.",
"Wrong. Congress may validly delegate the disposition, but only with a sufficient standard."],
aid:"<b>“COMPLETE + STANDARD.”}</b> Pag “as he may see fit” — walang standard, “license to run riot.” Bagsak.",
alac:{
ans:"The provision is invalid.",
L:"A valid delegation requires the law to be complete and to provide a sufficient standard so that the delegate is not given a license to run riot.",
app:"The phrase 'as the officer may see fit' supplies no standard and confers a dangerous and generous discretion over public property.",
C:"The provision is an invalid delegation."}
},

{
id:"p24", topic:"adminlaw", diff:"hard", tags:["ultra vires","Fermin"],
stem:"The Omnibus Election Code allows a petition to deny due course or cancel a certificate of candidacy to be filed within twenty-five days from the filing of the certificate. The Commission on Elections promulgated a rule reiterating the twenty-five day period but adding 'but not later than five days from the deadline for the filing of certificates of candidacy.' A candidate's filing period ran from September 25 to October 1; she filed on October 1. A challenger filed on October 20, and the petition was dismissed as late under the rule.",
ask:"What is the status of the COMELEC rule?",
opts:[
"Valid, because it merely implements and expedites the disposition of election cases.",
"Valid, because the COMELEC has exclusive authority to enforce and administer election laws.",
"Unconstitutional for being ultra vires, because the COMELEC cannot amend the law by shortening the period fixed by statute.",
"Valid, provided the COMELEC publishes the rule in a newspaper of general circulation."],
ans:2,
whyRight:"This is Fermin Issue 2. Rule-making cannot amend the statute. Because of the addendum, a petitioner who had until October 26 was cut off on October 6 — losing twenty days. That is an amendment, hence ultra vires.",
verb:"The Court ruled that the addendum was unconstitutional for being ultra vires, i.e., beyond the scope of the authority given to COMELEC, because COMELEC Rules cannot amend law.",
whyWrong:["Wrong. Expediency cannot justify shortening a statutory period.",
"Wrong. When it enforces law, COMELEC is limited to the parameters set by the statute — it may not amend the statute.",
"Wrong. Publication does not cure an ultra vires rule."],
aid:"<b>“RULES CANNOT AMEND THE LAW.”}</b> 25 days na, ginawang 5 — kulang pa sa 6, sobra pa sa violation.",
alac:{
ans:"The rule is void.",
L:"An administrative rule may not amend a statute; a rule that shortens a statutory period is ultra vires.",
app:"The addendum effectively reduced the twenty-five day period to five days from the deadline for filing certificates, cutting short the statutory period and unduly shortening the challenger's window.",
C:"The dismissal based on the rule is void; the October 20 filing was within the statutory period."}
},

{
id:"p25", topic:"adminlaw", diff:"medium", tags:["ONAR","publication"],
stem:"A regulatory body enforced a rule against a corporation for fifteen years. The corporation had corresponded with the agency acknowledging the rule. When eventually penalized, the corporation argued that the rule is unenforceable because it was not filed with the Office of the National Administrative Register. The agency countered that the corporation is estopped.",
ask:"Is the rule enforceable?",
opts:[
"Yes, because the corporation knew of the rule and complied with it for fifteen years.",
"Yes, because publication alone makes a legislative rule enforceable.",
"No, because a legislative rule not registered with the ONAR is unenforceable, and no estoppel arises from knowledge of it.",
"Yes, because the agency's long-standing practice has the force of law."],
ans:2,
whyRight:"A legislative (binding) rule must not only be published but also filed with the ONAR. Without registration, it is unenforceable — even if known and followed for years. Estoppel does not cure the defect.",
verb:"Even published rules must be registered in the ONAR. Failing this, despite publication, the rule not registered with the ONAR shall be unenforceable.",
whyWrong:["Wrong. Knowledge and long usage are not a substitute for ONAR registration — the Court rejected estoppel.",
"Wrong. Publication is necessary but not sufficient for legislative rules.",
"Wrong. Long practice does not supply the missing registration."],
aid:"<b>“PUBLISH + ONAR = ENFORCEABLE.”}</b> Walang ONAR, walang bisa. Parang OR na 'di rehistrado. 🧾",
alac:{
ans:"The rule is unenforceable.",
L:"A legislative administrative rule must be published and registered with the ONAR to be enforceable.",
app:"The rule was never registered, so it cannot be enforced against anyone, including a party who knew of it. Estoppel does not lie against a void rule.",
C:"The penalty based on the rule is invalid."}
},

{
id:"p26", topic:"powers", diff:"medium", tags:["police power","destruction"],
stem:"A building was on the verge of collapse and posed a continuing, real danger to passersby and to vehicles on the adjacent road. The city demolished it. The owner sued for just compensation, invoking the constitutional guarantee against taking of private property for public use.",
ask:"Is the owner entitled to compensation?",
opts:[
"Yes, because the demolition destroyed private property for a public purpose.",
"Yes, because the destruction of property is always a taking.",
"No, because the taking was effected for the purpose of destruction — this is a valid exercise of police power and requires no compensation.",
"No, because the owner's negligence disqualifies him from any relief under the Constitution."],
ans:2,
whyRight:"The distinguishing factor among the three powers is the PURPOSE of the taking. Under police power, property may be destroyed to remove a public danger, and no conversion to something wholesome — nor compensation — is required. Contrast with eminent domain (public use + just compensation) and taxation (money converted into services).",
verb:"Police power — taking for purely purposes of destruction. This would already satisfy the requirements of police power. There would not be necessarily a conversion of the thing taken to something wholesome.",
whyWrong:["Wrong. Public purpose alone does not require compensation where the taking is destructive in nature.",
"Wrong. Destruction by necessity is a police power objective, not an expropriation.",
"Wrong. The validity of the demolition rests on the danger, not on any finding of negligence."],
aid:"<b>“TAX = PERA. ED = LUPA. POLICE = GIBO.”}</b> Pag giba, wala nang bayad.",
alac:{
ans:"No compensation is due.",
L:"Property may be destroyed in a valid exercise of police power, which does not entail just compensation.",
app:"The building posed a real and continuing danger. Its demolition was destruction by necessity, a classic police power objective. No public use conversion arises.",
C:"The demolition is valid and no compensation is due."}
},

{
id:"p27", topic:"economics", diff:"medium", tags:["aliens","land"],
stem:"A bought a house and lot in the Philippines and caused it to be registered in the name of his Filipina partner, with the understanding that he would beneficially own it. After a falling out, A sued to recover the property, invoking an implied trust.",
ask:"How should the court rule?",
opts:[
"A may recover based on the implied trust, because he paid for the property.",
"A may not recover, because an alien cannot acquire or register real property in his name, and no implied trust arises to circumvent that prohibition.",
"A may recover half of the property under the principle of unjust enrichment.",
"A may recover if he obtains Filipino citizenship before judgment."],
ans:1,
whyRight:"Art. XII, Sec. 7 restricts transfer of private lands to qualified persons. The Court refused to recognize an implied trust in such arrangements — allowing recovery would circumvent the constitutional prohibition.",
verb:"Court said that there was no such thing as implied trust. Basta alien ka, you cannot register real property in your name.",
whyWrong:["Wrong. Implied trust is not available to circumvent the constitutional prohibition.",
"Wrong. Unjust enrichment does not operate to defeat an express constitutional disqualification.",
"Wrong. Subsequent citizenship does not retroactively validate a prohibited acquisition."],
aid:"<b>“ALIEN = HINDI PWEDENG MAY-ARI. IMPLIED TRUST? WALA. LOL.”</b>",
alac:{
ans:"The suit must fail.",
L:"Article XII, Section 7 restricts the transfer of private lands to qualified persons, and aliens are disqualified.",
app:"A paid for land he could not lawfully own. Recognizing an implied trust would defeat the constitutional policy.",
C:"The complaint is dismissed."}
},

{
id:"p28", topic:"economics", diff:"hard", tags:["natural resources","water"],
stem:"Two foreign corporations applied for permits. Corporation A sought to operate a hydroelectric power facility using water from a river. Corporation B sought water rights to supply water to a municipality. Both are wholly foreign-owned.",
ask:"How should the applications be resolved?",
opts:[
"Both may be granted, because water is not among the natural resources reserved to Filipinos.",
"Both must be denied, because all natural resources are reserved to Filipino citizens and qualified corporations.",
"Corporation A may be granted a permit because water used for the development of water power is treated differently; Corporation B must be denied because water rights for supply and irrigation are reserved.",
"Corporation B may be granted because water supply is a public utility; Corporation A must be denied."],
ans:2,
whyRight:"Art. XII, Sec. 2: for water rights for irrigation, water supply, fisheries, and industrial uses OTHER THAN the development of water power, beneficial use is the measure and limit of the grant — and these are reserved to Filipinos and qualified corporations. But water as a source of POWER (hydroelectric) is an area where foreign corporations may be allowed.",
verb:"Water rights in terms of supply, irrigation, fisheries — qualified corp yan. PH controls. But water as source of power — power from water (hydroelectric) — pwede ang foreign corporations.",
whyWrong:["Wrong. Water is expressly among the natural resources owned by the State.",
"Wrong. The Constitution permits certain arrangements with foreign corporations, notably for water power and for technical/financial assistance.",
"Wrong. It is the reverse."],
aid:"<b>“TUBIG PARA SA LAKAS = FOREIGN OK. TUBIG PARA SA TUBIG = FILIPINO ONLY.”</b> 💧⚡",
alac:{
ans:"A may be granted; B must be denied.",
L:"Article XII, Section 2 reserves natural resources to Filipinos and qualified corporations, except that water used for the development of water power is treated differently.",
app:"A's facility uses water as a source of power. B's operation is a water supply grant, which is reserved to Filipinos and 60%-owned Filipino corporations.",
C:"A's application may be processed; B's must be denied."}
},

{
id:"p29", topic:"environment", diff:"medium", tags:["writ of kalikasan"],
stem:"Residents of a municipality feared that newly laid pipelines would seep and contaminate their water supply. They filed a petition for a writ of kalikasan, attaching news articles and a geologist's opinion that contamination was 'possible.' They presented no test results or studies. The affected area lies entirely within one province.",
ask:"Should the writ be granted?",
opts:[
"Yes, because the precautionary principle applies whenever there is any environmental risk.",
"Yes, because a writ of kalikasan may be issued upon allegation alone.",
"No, because there is no substantial evidence of actual or potential degradation, and the alleged degradation does not affect more than one province or city.",
"No, because a writ of kalikasan is available only against government agencies."],
ans:2,
whyRight:"Two failures: (1) substantial evidence is required — speculation is insufficient; and (2) the writ requires that the actual or potential degradation affect more than one province or city. The affected area lies in a single province.",
verb:"Substantial evidence is required. Mere speculation cannot be basis for the granting of this writ.",
whyWrong:["Wrong. The precautionary principle applies to inconclusive scientific findings; here there is a complete absence of evidence, plus a jurisdictional failure.",
"Wrong. Allegation alone is insufficient — substantial evidence is needed.",
"Wrong. The writ may be issued against government or private parties."],
aid:"<b>“1-DEGRADATION, 2-WHO, 3-TWO PROVINCES”</b> + <b>“SUBSTANTIAL EVIDENCE, HINDI CHISMIS.”</b>",
alac:{
ans:"The petition must be dismissed.",
L:"A writ of kalikasan requires actual or potential environmental degradation affecting more than one province or city, established by substantial evidence.",
app:"The petition offered only speculation and the affected area is confined to one province.",
C:"No writ may issue."}
},

{
id:"p30", topic:"elections", diff:"medium", tags:["Sec. 78","material misrepresentation"],
stem:"A filed a certificate of candidacy for Senator stating her age as 55, when she was in fact 65. The Constitution requires senators to be at least 35 years old. A challenger filed a petition to deny due course to the certificate of candidacy under Section 78 of the Omnibus Election Code.",
ask:"Should the petition prosper?",
opts:[
"Yes, because any false statement in a certificate of candidacy is a ground to cancel it.",
"Yes, because age is a qualification, and any misstatement about a qualification is material.",
"No, because the misrepresentation was not material — she was qualified either way — and there was no showing of a deliberate intent to deceive.",
"No, because a certificate of candidacy can never be the subject of a petition once filed."],
ans:2,
whyRight:"Section 78 requires a DELIBERATE FALSE MATERIAL REPRESENTATION as to eligibility. Where the candidate is qualified whether the age is 55 or 65, the representation is not material, and absent proof of intent to deceive, the petition fails.",
verb:"Section 78 — the misrepresentation should be done deliberately (with intent to deceive, defraud the electorate). If it was an honest mistake, it will not be under Sec. 78.",
whyWrong:["Wrong. Not every false statement suffices — it must be material and deliberate.",
"Wrong. Materiality depends on whether the truth would have disqualified the candidate.",
"Wrong. Section 78 expressly authorizes such a petition."],
aid:"<b>“68 = DISQUALIFY (acts). 78 = DECEIVE (lies).”</b> Honest mistake = hindi 78. 🤥",
alac:{
ans:"The petition must be dismissed.",
L:"Section 78 requires a deliberate false material representation as to eligibility.",
app:"The candidate was qualified at either age, so the representation was immaterial. There is also no showing of intent to deceive.",
C:"The certificate of candidacy stands."}
},

{
id:"p31", topic:"elections", diff:"hard", tags:["Tagolino","substitution","term limits"],
stem:"A filed a certificate of candidacy for Representative but was later disqualified under Section 78 for a false material representation on residence; his certificate was declared void ab initio. B, who belonged to the same party, substituted for A, won, and served. B was later disqualified as well. In the next elections, B filed again and a challenger argued that B's first term should count against the three-term limit.",
ask:"Which is correct?",
opts:[
"B's first term counts, because she was proclaimed and served.",
"B's substitution was invalid because there can be no substitution based on a void certificate of candidacy; consequently B's first term is nullified and does not count, so she may serve three consecutive terms.",
"B's substitution was valid, because substitution depends only on the substitute being from the same party.",
"B may not run again at all, having been previously disqualified."],
ans:1,
whyRight:"Tagolino v. HRET: where the original candidate's certificate is void ab initio, he was NEVER a candidate, so there was nothing to substitute for. The substitution is invalid, and the substitute's first term is nullified — an involuntary interruption — so she starts fresh with three terms.",
verb:"Since Richard was disqualified due to Sec. 78 (residence), the effect of his COC is void ab initio. He was never a candidate at all, but Lucy substituted. Hence, substitution was invalid. There can only be substitution based on a valid COC.",
whyWrong:["Wrong. A term served under an invalid substitution is nullified and does not count.",
"Wrong. Same-party membership is necessary but not sufficient — the original certificate must be valid.",
"Wrong. Prior disqualification of the original candidate does not bar the substitute."],
aid:"<b>“VOID COC = WALANG CANDIDATE = WALANG SUBSTITUTION.”}</b> Nullified term = involuntary interruption = 3 fresh terms.",
alac:{
ans:"B may run and may serve three consecutive terms.",
L:"Substitution requires a valid certificate of candidacy; a void certificate means the original was never a candidate.",
app:"A's certificate was void ab initio under Section 78, so B's substitution was invalid and her service was without a valid title to the seat — an involuntary interruption.",
C:"B's first term is not counted; she starts fresh."}
},

{
id:"p32", topic:"elections", diff:"hard", tags:["nuisance candidate","stray votes"],
stem:"In a race for ten city councilor seats, fifteen candidates filed, among them A and B who share the same surname. B was declared a nuisance candidate under Section 69 after the ballots were printed. A voter shaded both A and B, and eight other candidates, completing ten votes. The canvassers credited the B vote to A.",
ask:"Is the credit correct?",
opts:[
"Yes, because a vote for a nuisance candidate is not a stray vote and is credited to the bona fide candidate bearing the same surname.",
"Yes, because the rule applies to all positions without distinction.",
"No, because the single-seat rule does not apply to multi-seat positions — crediting B's vote to A would give one ballot two votes for the same candidate.",
"No, because a vote for a nuisance candidate is always a stray vote."],
ans:2,
whyRight:"The vote-for-nuisance-candidate rule applies only to SINGLE-SEAT positions. In multi-seat races, if the voter already voted for the bona fide candidate, crediting the nuisance vote as well would result in two votes for the same candidate from one ballot.",
verb:"That rule applies only to single-seat positions; it does not apply to multiple-candidate positions.",
whyWrong:["Wrong. That is the general rule, but it is limited to single-seat positions.",
"Wrong. The rule is expressly limited.",
"Wrong. A vote for a properly disqualified nuisance candidate is not stray — the issue here is the double-crediting, not strayness."],
aid:"<b>“SINGLE-SEAT = TRANSFER. MULTI-SEAT = HINDI.”}</b> Kasi isang balota, dalawang boto sa isang tao na.",
alac:{
ans:"The credit is improper.",
L:"A vote for a nuisance candidate is credited to the bona fide candidate of the same surname only in single-seat contests.",
app:"This is a multi-seat contest. The voter already cast a vote for A; crediting B's vote to A would convert one ballot into two votes for A.",
C:"B's vote is not credited to A."}
},

{
id:"p33", topic:"elections", diff:"hard", tags:["Reyes","jurisdiction","oath"],
stem:"A certificate of candidacy for District Representative was cancelled by the COMELEC in a final resolution five days before the election. The provincial board of canvassers nonetheless proclaimed C as the winner. C immediately took an oath before a notary, then took a second oath before the outgoing Speaker of the House. C then argued that the House of Representatives Electoral Tribunal had exclusive jurisdiction over her qualifications, divesting the COMELEC.",
ask:"Is C correct?",
opts:[
"Yes, because proclamation and oath automatically transfer jurisdiction to the electoral tribunal.",
"No, because the three requisites — valid proclamation, proper oath, and assumption into office — are not all present; HRET jurisdiction was never activated, so COMELEC retains jurisdiction.",
"Yes, because the second oath before the Speaker satisfied the proper oath requirement.",
"No, because the HRET never acquires jurisdiction over district representatives."],
ans:1,
whyRight:"Per Reyes, membership — and therefore HRET jurisdiction — requires the CUMULATIVE presence of a valid proclamation, a proper oath, and assumption into office. The proclamation was void because it defied a final COMELEC resolution; the first oath was immaterial because no vacancy existed yet; the second oath was not a proper oath, which must be taken before the Speaker in open session of the newly convened Congress.",
verb:"Acquiring membership status requires three cumulative prerequisites: a valid proclamation, the taking of a proper oath of office, and valid assumption into office.",
whyWrong:["Wrong. Proclamation and oath alone do not suffice — all three requisites must concur.",
"Wrong. The oath before the outgoing Speaker is not the proper oath.",
"Wrong. The HRET is precisely the tribunal for House members."],
aid:"<b>“P-O-A”</b> — Proclamation, Oath, Assumption. Kulang ang isa, COMELEC pa rin ang boss.",
alac:{
ans:"C is not correct.",
L:"HRET jurisdiction attaches only upon valid proclamation, proper oath and assumption into office.",
app:"C's proclamation was void, her first oath was immaterial for want of a vacancy, and her second oath was administered by the outgoing Speaker rather than the Speaker in open session.",
C:"The COMELEC retains jurisdiction to enforce its resolution."}
},

{
id:"p34", topic:"partylist", diff:"hard", tags:["BANAT","second allocation"],
stem:"In a party-list election, 10,000,000 votes were cast for all party-lists. Party-List A obtained 250,000 votes; Party-List B obtained 670,000 votes. There are 50 party-list seats, and after the first allocation 30 seats remain. Party-List B later had 3 of its nominees disqualified, leaving 4 qualified nominees.",
ask:"Which is correct?",
opts:[
"Party-List A is not entitled to any seat because it did not reach 2%; Party-List B may be awarded a maximum of 3 seats and may still participate because at least 4 nominees remain qualified.",
"Party-List A is disqualified from any seat because the 2% threshold is an absolute requirement.",
"Party-List B is disqualified entirely because 3 of its nominees were disqualified.",
"Party-List A is automatically entitled to one seat because it obtained at least 200,000 votes."],
ans:0,
whyRight:"The 2% threshold is NOT a fixed requirement for representation — a party-list below 2% may still gain a seat in the second allocation depending on its ranking. But the second allocation caps each party at THREE representatives. Also, a party-list may continue to participate as long as at least FOUR of its remaining nominees are qualified.",
verb:"This has established that even party-lists who may have garnered less than 2% of the votes cast for all party-lists, they may still be entitled to a party-list seat, depending on where they would appear on that list of priorities from highest to lowest.",
whyWrong:["Wrong. The 2% threshold guarantees a seat to two-percenters; it does not exclude sub-2% parties from the second allocation.",
"Wrong. The party-list may continue with four qualified nominees.",
"Wrong. Two hundred thousand votes equals 2% of ten million, but the entitlement arises from reaching the threshold in the tally, not from a guarantee independent of it — and in any case the option misstates the rule."],
aid:"<b>“1 GUARANTEED (2%) + 2 MORE MAX = 3 CAP.”}</b> Formula: <b>VOTES ÷ TOTAL × REMAINING SEATS.</b> At <b>“4 NOMINEES LEFT = PWEDE PA.”</b>",
alac:{
ans:"Only the first statement correctly states the law.",
L:"Under BANAT v. COMELEC, the 2% threshold is not a fixed requirement for representation; the second allocation fills remaining seats by ranking, capped at three seats per party, and a party-list may continue with at least four qualified nominees.",
app:"Party-List A's 250,000 votes equals 2.5% of 10,000,000, so it is in fact a two-percenter and is guaranteed a seat; Party-List B at 6.7% may receive up to two additional seats, for a maximum of three, and retains its participation with four qualified nominees.",
C:"Both party-lists may be allocated seats accordingly."}
},

{
id:"p35", topic:"incompatible", diff:"hard", tags:["forbidden office","term vs tenure"],
stem:"During the second year of his six-year term as Senator, A authored and secured the enactment of a law creating the appointive office of Deputy Commissioner of a new agency, with a substantial salary. In the third year, A resigned from the Senate and was appointed Deputy Commissioner. In the immediately following elections, A ran for and won a Senate seat. During that second term, a vacancy arose in the same office and the President appointed A to it.",
ask:"Which is correct regarding A's appointments?",
opts:[
"Both appointments are valid, because A resigned from the Senate before the first appointment.",
"The first appointment is void because the office was created during his term and is a forbidden office; the second appointment is not barred by the forbidden-office rule but A would have to forfeit his Senate seat because the office is incompatible.",
"Both appointments are valid, because the office is appointive and not elective.",
"The first appointment is valid, but the second is void because the prohibition continues for the rest of A's political career."],
ans:1,
whyRight:"The forbidden-office prohibition bars appointment to an office created or whose emoluments were increased DURING THE TERM for which the legislator was elected — and it lasts for the entire TERM, not merely his tenure. Resigning does not cure it. In a SUBSEQUENT term, the office is no longer forbidden; it is merely incompatible, and a legislator may accept it subject to forfeiture of his seat.",
verb:"Never mind that his tenure ends prior to the 6-year term, the forbidden nature of the office lasts for the duration of his entire TERM, not tenure.",
whyWrong:["Wrong. Resignation ends tenure but does not end the term, and the prohibition runs for the term.",
"Wrong. Appointive character is what makes it a forbidden office — but that applies only during the term of creation.",
"Wrong. The prohibition does not extend beyond the term during which the office was created."],
aid:"<b>“FORBIDDEN = APPOINTIVE + CREATED THIS TERM. NEXT TERM = INCOMPATIBLE NA LANG.”}</b> At <b>“TERM ≠ TENURE.”</b>",
alac:{
ans:"The first appointment is void; the second is not barred by the forbidden-office rule.",
L:"Under Article VI, Section 13, a legislator may not be appointed to an office created or whose emoluments were increased during his term; the prohibition lasts for the term, not the tenure.",
app:"The office was created in the second year of A's first term. His resignation in the third year ended his tenure but not his term, so the appointment was void. In his second term, the office is no longer forbidden — but being executive, it is incompatible, so acceptance would cost him his seat.",
C:"The first appointment is void; the second is permissible only with forfeiture of the Senate seat."}
},

{
id:"p36", topic:"incompatible", diff:"medium", tags:["Art. VII Sec. 13","constitutional commissions"],
stem:"By law, the Chairman of the Civil Service Commission was designated to preside over the boards of the GSIS, the Pag-IBIG Fund, and the Philippine Health Insurance Corporation, with no additional compensation. A taxpayer challenged the designation.",
ask:"What is the result?",
opts:[
"Valid, because there is no additional compensation and the offices are related.",
"Valid, because the designation is authorized by law and is ex officio.",
"Unconstitutional, because constitutional commissioners are not covered by Article VII, Section 13 but are subject to the stricter prohibition in Article IX-A, Section 2 against holding any other office during their incumbency.",
"Unconstitutional, because only the President may preside over GOCC boards."],
ans:2,
whyRight:"Art. VII, Sec. 13 applies to executives, not constitutional commissioners. Commissioners are governed by the stricter Art. IX-A, Sec. 2: they cannot hold any other office during their incumbency, without exception. Allowing it would also undermine the independence of the Commission.",
verb:"Constitutional Commissioners are subject to the strictest prohibition in Article IX-A, Section 2, which announces that Constitutional Commissioners cannot hold any other office during their incumbency. Period — no exceptions.",
whyWrong:["Wrong. The four requisites of Civil Liberties Union apply to Cabinet officials under Art. VII, Sec. 13 — not to commissioners.",
"Wrong. Authorization by law cannot override the constitutional prohibition applicable to commissioners.",
"Wrong. There is no such rule; the vice is the incompatibility with the commissioner's constitutional mandate."],
aid:"<b>“SEC 13 = EXECUTIVES ONLY. KONGRESISTA/COMMISSIONER = MAS STRICT.”}</b> Constitutional Commissioners = zero other offices, period.",
alac:{
ans:"The designation is unconstitutional.",
L:"Constitutional commissioners are governed by Article IX-A, Section 2, which bars them from holding any other office during their incumbency.",
app:"The designation, though by law, ex officio, related and unpaid, still places the Chairman in another office. Article VII, Section 13 does not apply to commissioners, and its four requisites cannot be invoked to save the designation.",
C:"The designation is void."}
},

{
id:"p37", topic:"appropriations", diff:"easy", tags:["implied limitations"],
stem:"A law appropriated 'not less than Five Million Pesos' for the construction of a multipurpose center, leaving the exact amount to the implementing agency's determination.",
ask:"Is the appropriation valid?",
opts:[
"Valid, because the purpose is public and the amount may be determined by the agency.",
"Invalid, because the amount is not determinate or determinable — the phrase 'not less than' sets no ceiling.",
"Valid, because Congress may fix a minimum to ensure the project's completion.",
"Invalid, because a multipurpose center is not a public purpose."],
ans:1,
whyRight:"The implied limitation is that the amount must be determinate or at least determinable. 'Not less than' is a floor with no cap — the sky's the limit. 'Not more than' would have been valid.",
verb:"The operative key words there would be 'not less than,' which means 'the sky's the limit.' So that's not determinable. Therefore, unconstitutional.",
whyWrong:["Wrong. Delegating the amount to the agency leaves the appropriation indeterminate — and would also raise a delegation problem.",
"Wrong. A minimum without a ceiling is precisely the defect.",
"Wrong. A multipurpose center is a classic public purpose."],
aid:"<b>“NOT LESS THAN = VOID. NOT MORE THAN = OK.”}</b>",
alac:{
ans:"The appropriation is invalid.",
L:"An appropriation must specify an amount that is determinate or at least determinable.",
app:"'Not less than Five Million Pesos' fixes only a floor and imposes no ceiling, so the amount is not determinable.",
C:"The provision is unconstitutional."}
},

{
id:"p38", topic:"appropriations", diff:"hard", tags:["DAP","impoundment","savings"],
stem:"Shortly after the General Appropriations Act took effect, the Executive identified a One Billion Peso item for a project it did not wish to pursue. It did not implement that project but used the One Billion Pesos to repair a major boulevard in time for an international summit — a project not found in the GAA. The Executive also treated the entire One Billion as 'savings' at the start of the fiscal year without any certification from the National Treasurer.",
ask:"Which is the most accurate assessment?",
opts:[
"This is a valid exercise of impoundment, because the President may decline to implement projects inconsistent with his programs.",
"This is not impoundment, because the amount was in fact used — instead, the President effectively legislated by creating a project not authorized by law; and treating the amount as savings at the start of the fiscal year without the National Treasurer's certification is invalid.",
"This is valid, because the funds were used for a public purpose and savings may be determined at any time.",
"This is valid, provided Congress is subsequently notified."],
ans:1,
whyRight:"Impoundment requires BOTH discarding the project AND not using the amount. Here the amount was used, but for a project the President created himself — which is legislation, barred by separation of powers and the faithful execution clause. Additionally, savings cannot be determined at the start of the fiscal year, and a prior certification from the National Treasurer is required.",
verb:"For impoundment to exist, both factors must be present: discard the project and do not use the amount. Is that impoundment? The answer is no.",
whyWrong:["Wrong. The funds were used, and the President cannot refuse to implement a law without prior authority.",
"Wrong. Savings arise only as the fiscal year progresses, and the Treasurer's certification is required.",
"Wrong. Notification does not cure the absence of prior legislative authority."],
aid:"<b>“DISCARD + DON'T SPEND = IMPOUND. DISCARD + SPEND = LEGISLATE.”}</b> At <b>“SAVINGS: HINDI SA START, MAY TREASURER CERT.”</b>",
alac:{
ans:"The arrangement is unconstitutional.",
L:"Impoundment requires both non-implementation and non-use of the amount; the President may impound only upon prior authority from Congress, and savings require the National Treasurer's prior certification.",
app:"The amount was spent on a project not in the GAA — an exercise of legislative power. The 'savings' were also declared at the start of the fiscal year and without certification.",
C:"The acts are void."}
},

{
id:"p39", topic:"judicialpower", diff:"medium", tags:["operative fact","Norton"],
stem:"A law created several municipalities by executive order. For years they operated, appointed officials, paid salaries, and built roads and schools. The law was later declared unconstitutional. A taxpayer now demands that all officials return their salaries and that the infrastructure be turned over for demolition.",
ask:"What is the proper ruling?",
opts:[
"The taxpayer is correct, because an unconstitutional law confers no rights and creates no offices, and the declaration retroacts to its promulgation.",
"The strict rule must yield to the operative fact doctrine for purposes of fairness and equity, so the effects of the law before the declaration are recognized as valid.",
"The taxpayer is correct, because municipalities can only be created by statute.",
"The officials are liable, but the infrastructure may be retained."],
ans:1,
whyRight:"Norton v. Shelby County is the strict rule: an unconstitutional law creates no office and confers no rights, and the declaration retroacts. But the operative fact doctrine exists precisely for fairness and equity where the law produced effects before the declaration — as in Municipality of Malabang v. Benito.",
verb:"If we follow the strict rule and make the declaration of unconstitutionality retroactive: unfair, inequitable... The operative fact doctrine was applied there.",
whyWrong:["Wrong. That states only the strict rule and ignores its recognized exception.",
"Wrong. While true, it does not resolve the retroactive effect of the declaration.",
"Wrong. The doctrine applies to the whole situation, not selectively."],
aid:"<b>“STRICT RULE PA RIN. OPERATIVE FACT = EXCEPTION PARA FAIR.”}</b>",
alac:{
ans:"The operative fact doctrine applies.",
L:"While a declaration of unconstitutionality generally retroacts, the operative fact doctrine may limit its effects prospectively for fairness and equity.",
app:"The municipalities operated for years, paid salaries and built public works. Compelling restitution and demolition would be inequitable and disruptive.",
C:"The prior effects are recognized as valid; the declaration operates prospectively."}
},

{
id:"p40", topic:"encroach", diff:"medium", tags:["plea bargaining","Estipona"],
stem:"Congress enacted a law expressly prohibiting plea bargaining in all cases involving dangerous drugs, providing that the courts shall not allow it regardless of the evidence or the agreement of the parties. A trial court refused to apply the prohibition and allowed a plea bargain.",
ask:"Is the law constitutional?",
opts:[
"Constitutional, because Congress has the power to define crimes and prescribe penalties.",
"Unconstitutional, because plea bargaining is a matter of pleading, practice and procedure, which is within the Supreme Court's exclusive rule-making power.",
"Constitutional, because the Rules of Court cannot prevail over a statute.",
"Unconstitutional, but only insofar as it applies to minors."],
ans:1,
whyRight:"Estipona v. Lobrigo: plea bargaining is governed by the Rules of Court. A statute prohibiting it encroaches on the Supreme Court's rule-making power under Art. VIII, Sec. 5(5) and violates separation of powers.",
verb:"The matter of plea bargaining — that is not Congress. That is the Rules of Court. That is the Supreme Court. That's the basic thrust of this decision.",
whyWrong:["Wrong. The power to define crimes does not extend to prescribing a rule of procedure reserved to the Supreme Court.",
"Wrong. The Rules of Court govern procedure precisely because the Constitution assigns that power to the Court.",
"Wrong. There is no such minors-only limitation."],
aid:"<b>“PLEA BARGAINING = SC. HINDI CONGRESS.”}</b> Pero DOJ internal guidelines = valid.",
alac:{
ans:"The prohibition is unconstitutional.",
L:"Plea bargaining is governed by the Rules of Court, promulgated by the Supreme Court under Article VIII, Section 5(5).",
app:"A statute categorically barring courts from allowing plea bargaining displaces a procedural rule and intrudes on the Court's exclusive rule-making authority.",
C:"The prohibition is void."}
},

{
id:"p41", topic:"judicialpower", diff:"hard", tags:["relative constitutionality"],
stem:"A law granting salary adjustments only to managerial employees of the central bank was upheld against an equal protection challenge; the decision became final. Eleven years later, the same rank-and-file employees challenged the SAME law, showing that seven subsequent laws granted similar adjustments to both managerial and rank-and-file employees without distinction.",
ask:"May the Court entertain the second challenge and reverse itself?",
opts:[
"No, because the first decision is final and the law's constitutionality is settled.",
"No, because only Congress may correct an equal protection defect.",
"Yes, under the theory of relative constitutionality — a law may be valid then but invalid now where circumstances have significantly changed or the situation has substantially been altered.",
"Yes, but only if Congress expressly asks the Court to revisit its ruling."],
ans:2,
whyRight:"Central Bank Employees Association v. BSP: the theory of relative constitutionality allows a law to be valid at one time and invalid at another. The seven intervening laws constituted a significant change of circumstances.",
verb:"A law may be invalid then, but it may be valid now. And vice versa: a law may be valid then, but it would be invalid now.",
whyWrong:["Wrong. Finality does not bar the operation of relative constitutionality in this setting.",
"Wrong. The defect is constitutional, and the Court determines its existence given current circumstances.",
"Wrong. No congressional request is required."],
aid:"<b>“VALID NOON, VOID NGAYON (AT VICE VERSA).”</b> 7 bagong batas = changed circumstances.",
alac:{
ans:"The Court may entertain the challenge.",
L:"Under the theory of relative constitutionality, a statute's validity may change with significantly changed circumstances or a substantially altered situation.",
app:"Seven subsequent laws removed the distinction the earlier ruling relied upon. That is a substantial alteration of the legal landscape.",
C:"The Court may reverse and strike down the provision."}
},

{
id:"p42", topic:"concom", diff:"medium", tags:["back salaries","preventive suspension"],
stem:"A was placed under preventive suspension pending investigation. The suspension complied with all requirements. He was later exonerated and reinstated, and he now claims back salaries for the period of his suspension.",
ask:"Is he entitled to back salaries?",
opts:[
"Yes, because he was exonerated.",
"Yes, because a preventive suspension is not punitive.",
"No, because the suspension was lawful, and back salaries do not accrue for a period of lawful preventive suspension pending investigation.",
"No, because back salaries are never granted in administrative cases."],
ans:2,
whyRight:"For a LAWFUL preventive suspension pending investigation, there are no back salaries even if the respondent is later exonerated. Back salaries may arise in preventive suspension PENDING APPEAL, and only upon absolute exoneration and a showing that the period was unjustified (beyond 90 days).",
verb:"Even if exonerated, there are no back salaries for the period he was lawfully suspended.",
whyWrong:["Wrong. Exoneration alone is not enough where the suspension was lawful and pending investigation.",
"Wrong. That the suspension is not punitive does not entail back pay.",
"Wrong. Back salaries are granted in specific situations, notably unlawful suspension."],
aid:"<b>“REVERSED = BAYAD. LAWFUL SUSPEND THEN EXONERATED = WALA.”}</b>",
alac:{
ans:"He is not entitled.",
L:"No back salaries accrue for a lawful preventive suspension pending investigation, even if the respondent is later exonerated.",
app:"The suspension was lawful and complied with the requirements. There is no showing that it exceeded the maximum period or was unjustified.",
C:"The claim for back salaries must fail."}
},

{
id:"p43", topic:"concom", diff:"hard", tags:["Funa v. Villar","promotional appointment"],
stem:"A Commissioner of the Commission on Audit, appointed in 2005 with a term ending 2012, was appointed Chairman in 2007 when the incumbent Chairman's seven-year term expired by operation of law. The appointment was made without designating him as acting. A suit was filed questioning it.",
ask:"What is the status of the appointment?",
opts:[
"Valid, because a Commissioner may be promoted to Chairman and this is not a reappointment.",
"Valid, because the appointee had five years left in his original term, more than enough to cover the remainder of the Chairmanship.",
"Invalid, because a promotional appointment is allowed only in an accidental vacancy, and here the vacancy was absolute — it arose from the expiration of the Chairman's term.",
"Invalid, because no member of a constitutional commission may be appointed Chairman from among the incumbent commissioners."],
ans:2,
whyRight:"Funa v. Villar: an incumbent Commissioner may be appointed Chairman — that is not a prohibited reappointment to the same position. But a PROMOTIONAL appointment requires an ACCIDENTAL vacancy (death, disability, resignation, removal) and enough remaining years in the original term. Here the vacancy was ABSOLUTE (expiration of term), so the appointment is invalid.",
verb:"According to the SC, promotional appointments are permitted only in accidental vacancies.",
whyWrong:["Wrong. It is not a reappointment, but it must still satisfy the vacancy requirement.",
"Wrong. Sufficient remaining years is necessary but not sufficient — the vacancy must be accidental.",
"Wrong. The Constitution does not bar an incumbent commissioner from being appointed chairman."],
aid:"<b>“ACCIDENTAL = PWEDE PROMOTE. ABSOLUTE = HINDI.”}</b> At <b>“WALANG ACTING.”</b>",
alac:{
ans:"The appointment is invalid.",
L:"A promotional appointment in a constitutional commission requires an accidental vacancy and sufficient remaining years in the appointee's original term.",
app:"The vacancy arose from the expiration of the Chairman's term — an absolute vacancy. No promotional appointment could be made.",
C:"The appointment as Chairman is void."}
},

{
id:"p44", topic:"inquiries", diff:"medium", tags:["executive privilege","Senate v. Ermita"],
stem:"An executive order required all department secretaries, undersecretaries, and heads of bureaus to obtain the President's prior approval before appearing at any legislative inquiry, unless the President allowed them to appear. A senator challenged the order.",
ask:"Is the order constitutional?",
opts:[
"Constitutional, because the President may extend executive privilege to his alter egos.",
"Unconstitutional, because it creates an implied privilege — the correct default is that officials appear unless the President, by a specific and categorical assertion, directs otherwise.",
"Constitutional, because the President has control over all executive departments.",
"Unconstitutional, because executive privilege does not exist under Philippine law."],
ans:1,
whyRight:"Senate v. Ermita struck this down: requiring prior approval inverts the default. Officials participate unless the President says no, and the 'no' must be specific, case-to-case and categorical — not a blanket rule. Any doubt is resolved in favor of disclosure.",
verb:"That creates implied privilege which cannot be. It should be the reverse. You appear unless I say no.",
whyWrong:["Wrong. The President may extend the privilege, but only by a specific and categorical invocation, not by an EO that makes prior approval the default.",
"Wrong. Control over the executive branch does not authorize a blanket rule withholding officials from legislative scrutiny.",
"Wrong. Executive privilege exists, but it is narrowly bounded."],
aid:"<b>“DEFAULT = SUMIPOT. DOUBT = DISCLOSE.”}</b> At <b>“NO = SPECIFIC AT CATEGORICAL.”</b>",
alac:{
ans:"The order is unconstitutional.",
L:"Executive privilege must be specifically claimed; there is no implied or blanket privilege, and doubts are resolved in favor of disclosure.",
app:"The order made prior presidential approval the default, effectively creating a blanket privilege. The proper default is appearance, subject to a specific and categorical assertion.",
C:"The order is void."}
},

{
id:"p45", topic:"appropriations", diff:"medium", tags:["Sec. 25(5)","cross-border"],
stem:"The Department of National Defense incurred savings of Ten Million Pesos in its appropriations. The President authorized the transfer of those savings to the Department of Education to augment an existing, underfunded item for a school building that had become insufficient because of extraordinary inflation. Separately, the President authorized the transfer of savings from the Office of the President to the Commission on Elections for the purchase of vehicles.",
ask:"Which transfers are valid?",
opts:[
"Both are valid, because they involve savings.",
"Both are invalid, because all transfers of appropriations are prohibited.",
"The transfer to the Department of Education is valid because it is within the same branch and augments an existing item; the transfer to the COMELEC is a prohibited cross-border transfer because constitutional commissions are treated as separate branches.",
"The transfer to the COMELEC is valid, because it promotes honest elections; the transfer to DepEd is invalid."],
ans:2,
whyRight:"Transfers must be within the transferor's office. Both the DND and the DepEd are within the Executive branch, so a transfer between them is intra-branch and, if it augments an existing item, valid. The Commission on Elections is constitutionally independent and is treated as a separate branch for this limitation.",
verb:"Any transfer of appropriations or savings should only be within the office of the transferor... It cannot jump from one branch of government to another.",
whyWrong:["Wrong. Cross-border transfers are prohibited.",
"Wrong. Transfers are allowed within the same office or branch upon prior legal authority.",
"Wrong. It is the reverse — the COMELEC transfer violates the prohibition."],
aid:"<b>“SAVINGS + WITHIN OFFICE + AUGMENT + BY LAW.”}</b> DND→DepEd = same branch. Malacañang→COMELEC = cross-border.",
alac:{
ans:"Only the DepEd transfer is valid.",
L:"Under Article VI, Section 25(5), savings may be transferred only within the respective offices of the officials authorized to augment, and only to augment existing items.",
app:"DND and DepEd are within the Executive branch. The item existed and had become deficient because of inflation. The COMELEC is constitutionally independent and cannot receive the Executive's savings.",
C:"The DepEd transfer is valid; the COMELEC transfer is void."}
}
);
