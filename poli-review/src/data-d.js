window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ TOPICS 18–23 ============ */
POLI.topics.push(
{
id:"partylist", n:18, date:"Nov. 17 & 19", icon:"🎫",
title:"Party-List System (RA 7941)",
sub:"Tatlong klase ng party-list, ang 2% threshold na HINDI fixed, at ang second allocation formula na 'yun na ang sagot sa math questions.",
rules:[
 {t:"Three types of party-lists (Atong Paglaum)", c:["Atong Paglaum v. COMELEC","Bagong Bayani-OFW v. COMELEC"],
  rule:"(1) NATIONAL party — constituency spread across a MAJORITY OF THE REGIONS. (2) REGIONAL party — constituency spans a majority of the provinces within a REGION. (3) SECTORAL party — represents the MARGINALIZED AND UNDERREPRESENTED, or those who LACK A WELL-DEFINED CONSTITUENCY (farmers, fisherfolk, urban poor; youth, women, professionals).",
  xpn:["ONLY the sectoral party is required to represent the marginalized or underrepresented. A party-list of “ugly people” or “fools” is allowed IF they are underrepresented. 😅", "A MAJOR political party cannot participate in the party-list system if it regularly fields district representatives — UNLESS it does so through a SEPARATELY REGISTERED SECTORAL WING (e.g., Liberal Party → Mamamayang Liberal)."],
  aid:"<span class='k'>“NATIONAL = REGIONS. REGIONAL = PROVINCES. SECTORAL = MARGINALIZED.”}</span> At <span class='k'>“MAJOR PARTY = SA WING LANG PWEDE.”}</span>",
  verb:"Only the third — the sectoral party — is required to represent either the marginalized or the underrepresented."},

 {t:"Nominees: who may be nominated", c:["Atong Paglaum v. COMELEC","Abang Lingkod v. COMELEC"],
  rule:"NATIONAL and REGIONAL party nominees must be BONA FIDE MEMBERS of that party. SECTORAL party nominees may be bona fide members OR NON-MEMBERS, provided there is a PROVEN TRACK RECORD OF ADVOCACY in pursuit of the cause for which the sectoral party stands.",
  xpn:["ABANG LINGKOD: the party-list attached FALSIFIED photos to its manifestation of intent to show a “continuing track record of advocacy.” SC: the party-list itself need NOT establish a track record of advocacy — that requirement applies ONLY to NOMINEES OF SECTORAL PARTIES WHO ARE NOT MEMBERS."],
  xxpn:["If some nominees are disqualified, the party-list may still participate as long as AT LEAST FOUR of the remaining nominees remain qualified."],
  aid:"<span class='k'>“NATIONAL/REGIONAL = MEMBER ONLY. SECTORAL = MEMBER OR ADVOCATE.”}</span> At <span class='k'>“PARTY NEEDS NO TRACK RECORD. NOMINEE LANG.”}</span>",
  verb:"Track record of advocacy would be prescribed only for nominees of sectoral parties who are not members."},

 {t:"Filling a party-list vacancy — NO special election", c:["RA 7941","Atong Paglaum v. COMELEC"],
  rule:"Unlike district seats (Art. VI, Sec. 9 → special election), a vacancy in a PARTY-LIST seat is filled by the NEXT NOMINEE in the submitted list of five, following the order of priority. If the entire list of five is exhausted (e.g., all died), the party-list is entitled to SUBMIT ADDITIONAL NOMINEES to keep the seat occupied.",
  xpn:["The 5-nominee list is MANDATORY: if insufficient, the party-list is disqualified. A nominee whose nomination is withdrawn cannot be replaced except on the 3 grounds (death, permanent incapacity, withdrawal)."],
  aid:"<span class='k'>“PARTY-LIST = NEXT SA LIST. WALANG SPECIAL ELECTION.”}</span> District = special election. Party-list = next nominee.",
  verb:"Pursuant to Republic Act No. 7941, you follow the order of priority in the submitted list of five nominees."},

 {t:"Changing party/sectoral affiliation forfeits the seat", c:["Abayon v. HRET"],
  rule:"Once a nominee becomes a party-list representative, he is for all intents and purposes the SAME as a district representative in terms of rights, powers, functions, inhibitions and disqualifications. If a party-list representative CHANGES his affiliation during his term, he FORFEITS his seat. If the change is made within SIX MONTHS before the next party-list election, he is INELIGIBLE to be nominated by his new party.",
  xpn:["The Youth Liberal rep shifted to Professionals Liberal but stayed under the Liberal Party — still DISQUALIFIED. Look at the LAW: the same result arises from any change in SECTORAL or PARTY affiliation."],
  aid:"<span class='k'>“LIPAT = LAYAS SA PUWESTO.”}</span> At <span class='k'>“6 MONTHS BEFORE ELECTION = INELIGIBLE SA BAGONG PARTY.”}</span>",
  verb:"If a party-list representative changes his affiliation during his term, he forfeits his seat."},

 {t:"Party-list seat allocation (BANAT v. COMELEC)", c:["BANAT v. COMELEC","Veterans Federation Party v. COMELEC","Araro v. COMELEC"],
  rule:"PARAMETER 1: 20% of the total seats in the House is reserved for party-list reps (constitutionally prescribed). Creation of ADDITIONAL legislative districts by law AUTOMATICALLY creates additional party-list seats — NO separate law needed; COMELEC merely acknowledges and implements by RESOLUTION. PARAMETER 2: the 2% THRESHOLD — every party-list that garners at least 2% of the total votes cast for ALL party-lists gets ONE GUARANTEED SEAT. In ARARO, votes cast for party-lists that are later DISQUALIFIED are NOT subtracted from the denominator.",
  xpn:["PARAMETER 3 — THE SECOND ALLOCATION: (a) numerator = votes obtained by the party-list; denominator = total votes cast for all party-lists; (b) divide → quotient; (c) multiply the quotient by the number of REMAINING available seats; (d) rank all party-lists from highest to lowest product; (e) assign the remaining seats one by one in that order. Two-percenters are INCLUDED in this computation and may receive up to TWO ADDITIONAL seats (RA 7941 caps each party at THREE representatives)."],
  xxpn:["It is NOT mandatory to fill 100% of party-list seats — because of the 3-seat cap. (10 party-lists × 3 = 30 seats only, even if 50 seats are available.) But every effort must be made to fill all available seats.", "The 2% threshold is NOT a fixed requirement for representation — a party-list with LESS than 2% may still get a seat in the second allocation. This is why the 8th ground in RA 7941 Sec. 6 (failure to obtain 2% in two preceding elections) is UNCONSTITUTIONAL — only FAILURE TO PARTICIPATE remains a valid ground."],
  aid:"<span class='k'>“1 GUARANTEED (2%) + 2 MORE MAX (SECOND ALLOCATION) = 3 CAP.”}</span> Formula: <span class='k'>“VOTES ÷ TOTAL × REMAINING SEATS.”}</span>",
  verb:"First allocation: 1 guaranteed seat (for reaching 2% or higher). Second allocation: if their overall vote share is high enough, they can be awarded up to 2 additional seats."},

 {t:"Qualifications, consent, and the unconstitutional “loser” disqualification", c:["Albano v. COMELEC","Abang Lingkod v. COMELEC"],
  rule:"RA 7941 largely reiterates the constitutional qualifications. Only TWO additions: (1) FORMAL CONSENT of the nominee to be nominated (not really an added qualification — merely a method to preserve the integrity of the nomination); (2) the disqualification of anyone who LOST in the immediately preceding election — held UNCONSTITUTIONAL in ALBANO v. COMELEC (violates substantive due process and the equal protection clause).",
  xpn:["Accreditation is CONTINUING: once accredited, a party-list need NOT re-apply for each election — it only files a MANIFESTATION OF INTENT TO PARTICIPATE, unless its accreditation is cancelled."],
  aid:"<span class='k'>“TALO KA LANG = HINDI KA PWEDENG DISQUALIFY.”}</span> 'Yun ang Albano. At <span class='k'>“ISANG ACCREDITATION, TAPOS.”}</span>",
  verb:"Albano vs. COMELEC announced that that particular measure or proviso is unconstitutional as it is violative of substantive due process and of the equal protection clause."}
]},

{
id:"incompatible", n:19, date:"Nov. 19", icon:"🚫",
title:"Incompatible & Forbidden Offices, Nepotism",
sub:"TERM vs. TENURE ang susi. At 'yung forbidden office — appointive lang, hindi elective.",
rules:[
 {t:"Term vs. Tenure", 
  rule:"TERM = the period during which an officer is ENTITLED to remain in office (always fixed; e.g., Senator = 6 years). TENURE = the period of ACTUAL INCUMBENCY. If a Senator resigns, his TENURE ends but his TERM subsists until the 6 years are over.",
  xpn:["This distinction determines how long the prohibitions apply: the incompatible-office inhibition lasts only for the TENURE (per CLC's submission), while the forbidden-office prohibition lasts for the entire TERM."],
  aid:"<span class='k'>“TERM = CONTRACT. TENURE = TIRAKBO.”}</span> Nag-resign? Tapos ang tenure, tuloy pa rin ang term. 📅",
  verb:"Term is the period during which an officer is entitled to stay in office. Tenure is the period of actual incumbency."},

 {t:"Incompatible office — accept and FORFEIT", c:["Civil Liberties Union v. Executive Secretary"],
  rule:"Art. VI, Sec. 13 (1st sentence): no Senator or Member of the House may hold any other office or employment in the Government, including GOCCs or their subsidiaries, during his term WITHOUT FORFEITING HIS SEAT. A legislator MAY accept an incompatible office — the immediate effect of acceptance is FORFEITURE of his seat. Rationale: separation of powers; no single individual may perform two basic governmental functions (legislator + executive = despotism).",
  xpn:["A Senator may accept an appointment as Cabinet Secretary in his 3rd year — his tenure as Senator ends, but his term persists. The prohibition against personal appearance as counsel lasts only while he is a legislator (CLC's position: TENURE, not term — otherwise you would deprive him of his livelihood)."],
  aid:"<span class='k'>“TANGGAP = TANGGAL.”}</span> Pwede kang tumanggap, pero tanggal ka sa pwesto mo. At <span class='k'>“PERSONAL APPEARANCE = HANGGANG TENURE.”}</span>",
  verb:"No Senator or Member of the House of Representatives may hold any other office or employment in the Government... during his term without forfeiting his seat."},

 {t:"Forbidden office — appointive only, and only during the TERM it was created", 
  rule:"Art. VI, Sec. 13 (2nd sentence): a legislator shall NOT be appointed to any office which may have been CREATED or the EMOLUMENTS THEREOF INCREASED during the term for which he was elected. Emoluments = salaries, profits, revenues, compensation derived from office. CRITICAL: the prohibition applies to APPOINTMENT only — ELECTIVE offices CANNOT be forbidden offices. And the forbidden character lasts only for the TERM during which the office was created, NOT the tenure.",
  xpn:["Illustration: A Senator authors a bill creating the APPOINTIVE position of deputy vice governor, which becomes law in year 2 of his 6-year term. He CANNOT be appointed to it — not even after resigning in year 3, because the prohibition lasts the whole TERM. But in his SECOND (reelected) term, the office is no longer a forbidden office — it is only an INCOMPATIBLE office (executive), and he may accept it subject to forfeiture of his seat.", "If instead the office created was ELECTIVE, he is ELIGIBLE — he may run, because it is not a forbidden office."],
  aid:"<span class='k'>“FORBIDDEN = APPOINTIVE + CREATED THIS TERM.”}</span> Elective = pwede. Next term = hindi na forbidden (incompatible na lang).",
  verb:"There is prohibition of APPOINTMENT ONLY. Elective offices CANNOT BE forbidden offices."},

 {t:"Leeman v. Gordon: is the PNRC a GOCC? (double ruling)", c:["Leeman v. Gordon","Torres v. De Leon"],
  rule:"Gordon was a Senator AND Chairman of the Philippine National Red Cross. FIRST LOOK: there was a special law creating the PNRC pursuant to international covenants — so it should be a GOCC. BUT the Court looked at the FUNCTIONS: they were not governmental (Red Cross), so it was not “another office” within the incompatible-office rule. Gordon was not holding another office.",
  xpn:["TWIST: a later case pointed out that if a special law created it, it must be a GOCC — so the Court agreed and declared the law creating it as a GOCC UNCONSTITUTIONAL. The Red Cross then registered as a PRIVATE corporation under the SEC, consistent with Art. II, Sec. 16.", "TORRES v. DE LEON: the PNRC is SUI GENERIS — its character must be addressed case to case; in that case it was recognized as governmental for purposes of CSC's appellate disciplinary jurisdiction."],
  aid:"<span class='k'>“TIGNAN ANG FUNCTIONS, HINDI ANG PANGALAN.”}</span> At <span class='k'>“PNRC = SUI GENERIS.”}</span> Walang shortcut — case to case.",
  verb:"Functions were not governmental (Red Cross), and since it's not a government function, it cannot be considered as another office within the contemplation of the incompatible office rule."},

 {t:"Art. VII, Sec. 13 — the executives (strict prohibition)", c:["Civil Liberties Union v. Executive Secretary","Funa v. Ermita","Funa v. Agra","Betoy v. NPC","Funa v. Chairman of the CSC","In Re: Veloso"],
  rule:"The President, VP, Cabinet Members and their deputies/assistants shall NOT hold any other office or employment during their tenure, unless otherwise provided in the Constitution. They may hold another office ONLY if the FOUR REQUISITES of Civil Liberties Union are met: (1) authorized by LAW; (2) held EX OFFICIO (by reason of the original office); (3) a PRIMARY RELATIONSHIP exists between the two offices; (4) NO ADDITIONAL SALARY.",
  xpn:["FUNA v. ERMITA: an Undersecretary designated as OIC of MARINA is NOT valid. Art. IX-B, Sec. 7(2) (the general rule allowing appointive officials to hold other offices if authorized by law or the primary functions of the position) is SUBORDINATE to the special prohibition in Art. VII, Sec. 13.", "FUNA v. AGRA: Agra was Acting Solicitor General and designated Acting Secretary of Justice — over-acting. If Gloria had designated him EX OFFICIO, it would have been upheld.", "BETOY v. NPC: Cabinet Secretaries sitting ex officio as NPC board directors — VALID (all four requisites met).", "FUNA v. CHAIRMAN OF THE CSC: the CSC Chairman's designation to preside over GSIS, Pag-IBIG and PhilHealth boards is UNCONSTITUTIONAL — constitutional commissioners are NOT covered by Art. VII, Sec. 13; they are subject to the STRICTER prohibition in Art. IX-A, Sec. 2 (no other office during incumbency, PERIOD). It would also undermine the independence of the Commission."],
  xxpn:["The rule direction matters: under Art. VI, Sec. 13, the officer LOSES his original seat when he accepts an incompatible office. Under Art. VII, Sec. 13, the holding of the other office is UNCONSTITUTIONAL — but he KEEPS his first office."],
  aid:"<span class='k'>“L-E-P-N”</span> — <b>L</b>aw, <b>E</b>x officio, <b>P</b>rimary relationship, <b>N</b>o additional salary. Kulang ang isa, bagsak.",
  verb:"The authority was basically upheld by the Supreme Court, and the Court pronounced that there should be compliance with these four requisites to make for a valid holding by a Cabinet Secretary of another office."},

 {t:"Nepotism (Art. VII, Sec. 13, 2nd paragraph)", c:["Laurel v. Civil Service Commission"],
  rule:"The spouse and relatives by consanguinity or affinity within the FOURTH CIVIL DEGREE of the President shall not, during his tenure, be appointed to the Constitutional Commissions, the Office of the Ombudsman, or as Secretaries, Undersecretaries, chairmen or heads of bureaus or offices, including GOCCs and their subsidiaries. Rules on nepotism apply to APPOINTMENTS and DESIGNATIONS alike (Laurel v. CSC).",
  xpn:["NOT included: ASSISTANT SECRETARIES (they appear in the 1st paragraph but not in the nepotism list) and the JUDICIARY. Civil service rules generally use the THIRD civil degree, with exceptions for physicians, soldiers, teachers and confidential employees.", "“RANK” ≠ “POSITION”: having the rank of a Cabinet Secretary does not make you a Cabinet Secretary (In Re: Veloso — the rank of Justice of the CA does not make you a member of the judiciary)."],
  aid:"<span class='k'>“4TH DEGREE, WALANG ASSISTANT SEC.”}</span> At <span class='k'>“RANK ≠ POSITION.”}</span> Parang “CEO” sa calling card — hindi totoong CEO. 😄",
  verb:"Having the rank of a Cabinet Secretary does not make you a Cabinet Secretary."},

 {t:"Prohibited appointments (Sec. 15) and midnight appointments", c:["Aytona v. Castillo","Velicaria-Garafil v. Office of the President","De Castro v. JBC","Lacson v. Romero"],
  rule:"Art. VII, Sec. 15: within TWO MONTHS immediately before the next presidential election and UP TO THE END OF HIS TERM, the President (or Acting President) shall NOT make appointments, EXCEPT temporary appointments to executive positions when continued vacancies will prejudice public service or endanger public safety. Better name: the PROHIBITED APPOINTMENTS provision (not “midnight appointments provision”).",
  xpn:["TWO EXCEPTIONS: (1) temporary appointments to executive positions (public service / public safety); (2) APPOINTMENTS TO THE JUDICIARY (De Castro v. JBC — because the JBC filters them, and vacancies must be filled within prescribed periods).", "MIDNIGHT APPOINTMENTS are those made by an outgoing President in ANTICIPATION of his loss of appointment power (Aytona: Garcia made 350 appointments from Dec. 9–29). They are NOT per se unconstitutional — the President retains appointment power until the last day of his term. Macapagal's AO 1 revoking them was upheld because appointment is a POLITICAL QUESTION."],
  xxpn:["FOUR REQUISITES of a COMPLETE appointment (Velicaria-Garafil): (1) the President SIGNS the written appointment (no more verbal appointments); (2) a copy is SENT to the appointee; (3) the appointee RECEIVES it; (4) the appointee ACCEPTS it. If receipt or acceptance falls within the PROHIBITED PERIOD, the appointment is ILLEGAL. (Lacson v. Romero: a replacement cannot be appointed to a position that is not vacant, because the incumbent never accepted the new appointment.)"],
  aid:"<span class='k'>“2 BUWAN BAGO ELECTION = WALANG APPOINT, EXCEPT TEMPORARY EXEC + JUDICIARY.”}</span> At <span class='k'>“SIGN-SEND-RECEIVE-ACCEPT = COMPLETE.”}</span>",
  verb:"Within two months immediately before the next presidential elections and up to the end of his term, a President or Acting President shall not make appointments, except temporary appointments to executive positions when continued vacancies therein will prejudice public service or endanger public safety."},

 {t:"JBC clustering is UNCONSTITUTIONAL", c:["Aguinaldo v. Aquino","Jardeleza v. Sereno"],
  rule:"When there are simultaneous or near-simultaneous vacancies in a collegiate court (e.g., Sandiganbayan justices all reaching 70 in the same week), the JBC must submit only ONE CLUSTER for all the vacancies — not a separate cluster per vacancy. Separate clustering LIMITS the President's discretion, since he could only choose from the smaller cluster for each vacancy. He must be able to choose from the LONGER list.",
  xpn:["The JBC has supervision only from the Supreme Court — it is NOT a court and its personnel are not court personnel. The SC does NOT exercise disciplinary authority over JBC members; the OMBUDSMAN does."],
  xxpn:["JARDELEZA v. SERENO: a JBC rule requiring UNANIMOUS vote to overcome an integrity objection (effectively allowing one objection to exclude an applicant) was NULLIFIED because Jardeleza was never given an opportunity to REFUTE the objections — a departure from the most basic procedure. SC directed the JBC to include him."],
  aid:"<span class='k'>“ISANG LISTAHAN LANG PARA SA LAHAT.”}</span> At <span class='k'>“BIGYAN NG CHANCE MAG-EXPLAIN.”}</span> Due process kahit sa JBC.",
  verb:"The clustering done by the JBC was unconstitutional because it limits the President's discretion in effecting the appointments to these vacancies."},

 {t:"Acting President's appointments (Sec. 14)", 
  rule:"Appointments extended by an Acting President remain effective UNLESS REVOKED BY THE ELECTED PRESIDENT within NINETY DAYS from his assumption or reassumption of office. This shows an Acting President may exercise all the powers of the elected President, and may even make PERMANENT appointments.",
  xpn:["The exception to security of tenure: a permanent appointment may be REVOKED within the 90-day window — ordinarily a permanent appointee can only be removed for just cause with due process."],
  aid:"<span class='k'>“90 ARAW PARA I-REVOKE.”}</span>",
  verb:"Appointments extended by an Acting President shall remain effective, unless revoked by the elected President within ninety days from his assumption or reassumption of office."}
]},

{
id:"judicialpower", n:20, date:"Nov. 19 & 29", icon:"⚖️",
title:"Judicial Power, JBC & the Judicial Department",
sub:"Four requisites of judicial review, the effect of unconstitutionality, at ang operative fact doctrine. Dito lumalabas ang Norton at ang mga exception.",
rules:[
 {t:"Four requisites of judicial review", c:["Calleja v. Executive Secretary","Philippine Blooming Mills","Palencia v. People","Tijam v. Sibonghanoy"],
  rule:"(1) ACTUAL CASE OR CONTROVERSY; (2) PETITIONER with LOCUS STANDI (direct injury test = “as-applied challenge”); (3) the constitutional question must be raised at the EARLIEST POSSIBLE OPPORTUNITY (in the pleadings; never on appeal); (4) the constitutional question must be the very LIS MOTA / must be decided only if NECESSARY (policy of CONSTITUTIONAL AVOIDANCE).",
  xpn:["Requirements 1 & 2 are FLEXIBLE: the Court may set them aside for TRANSCENDENTAL IMPORTANCE, paramount public interest, far-reaching constitutional consequences, or “capable of repetition yet evading review.” And it can also apply them strictly if it does not want to decide.", "FACIAL CHALLENGE (overbreadth / void-for-vagueness) is generally NOT allowed against PENAL statutes — EXCEPT when the statute affects FREEDOM OF EXPRESSION or other fundamental rights."],
  xxpn:["EXCEPTIONS to requisite 3: (a) in CRIMINAL cases, the constitutional question may be raised ANYTIME; (b) in CIVIL cases, anytime if the determination of the constitutional issue is NECESSARY for the decision itself; (c) for JURISDICTION, anytime — EXCEPT when there is ESTOPPEL (Tijam v. Sibonghanoy — 15 years of litigation before questioning jurisdiction)."],
  aid:"<span class='k'>“A-L-E-A”</span> — <b>A</b>ctual case, <b>L</b>ocus standi, <b>E</b>arliest opportunity, <b>A</b>voidance. At <span class='k'>“PAG CRIMINAL, PWEDENG ANYTIME.”}</span>",
  verb:"If the case can be resolved on some other ground without touching the constitutionality of the measure that is challenged, then it is incumbent upon the court to rely on that other ground."},

 {t:"Presumption of constitutionality — except for free expression laws", c:["Calleja v. Executive Secretary"],
  rule:"All laws are presumed CONSTITUTIONAL — EXCEPT laws which impair or curtail FREEDOM OF EXPRESSION, which are presumed UNCONSTITUTIONAL and subjected to STRICT SCRUTINY. In strict scrutiny, the burden is on the GOVERNMENT to show: (1) a legitimate, lawful objective; (2) the measure is the LEAST INTRUSIVE means; (3) COMPELLING STATE INTEREST exists.",
  xpn:["The 4th requisite is rooted in separation of powers: the Court respects the acts of the co-equal branches, which are presumptively constitutional — the petitioner must prove otherwise."],
  aid:"<span class='k'>“FREE SPEECH = PRESUMED VOID. IBANG BATAS = PRESUMED VALID.”}</span>",
  verb:"All laws are presumed to be constitutional except laws which impair or curtail our freedom of expression. These measures are presumed to be unconstitutional."},

 {t:"Zandueta vs. Ocampo — constitutional avoidance in action", c:["Zandueta v. De La Costa","Ocampo v. Secretary of Justice"],
  rule:"ZANDUETA: a judge reorganized out of his court questioned the reorganization law on security of tenure — but he first APPLIED for (and got) a judgeship under the very same law, and only questioned it after the Commission on Appointments rejected him. SC dismissed on ESTOPPEL without reaching the constitutional issue. OCAMPO (11 years later): a judge who was immediately reorganized out filed at once; the Court HAD to decide the constitutional issue. HELD: NO violation of security of tenure — ABOLITION of the court is a valid mode of termination; there is a violation only if the abolition was in BAD FAITH (a sham).",
  xpn:["The contrast illustrates requisite 4: in Zandueta, a non-constitutional ground (estoppel) sufficed; in Ocampo, the constitutional issue had to be resolved."],
  aid:"<span class='k'>“ZANDUETA = NAKINABANG, KAYA ESTOPPED.”}</span> At <span class='k'>“ABOLITION = OK, MALIBAN KUNG SHAM.”}</span>",
  verb:"You availed yourself of a benefit under the very law that you are now questioning as to constitutionality. That is estoppel."},

 {t:"Effect of a declaration of unconstitutionality — Norton v. Shelby County", c:["Norton v. Shelby County","Municipality of Malabang v. Benito"],
  rule:"An unconstitutional law confers NO right, creates NO office, and is as though it had never been written in the statute books. The declaration RETROACTS to the date of promulgation — during the entire period, the law produced NO legal effect.",
  xpn:["This strict rule would be harsh: salaries would have to be returned, infrastructure demolished, contractors refunded (Municipality of Malabang — municipalities created by executive order). Hence the exception below."],
  aid:"<span class='k'>“VOID FROM DAY ONE.”}</span> Parang pekeng diploma — walang bisa kahit noon pa. 📜",
  verb:"That law declared unconstitutional shall basically confer no right, it creates no office, it would be as though it had never been written in the statute books."},

 {t:"Operative fact doctrine — the exception (fairness and equity)", c:["Municipality of Malabang v. Benito","Hacienda Luisita v. SAR","Araullo v. Aquino","Planters Products v. Fertiphil","Film Development Council v. Colon Heritage"],
  rule:"For purposes of FAIRNESS AND EQUITY, the effect of unconstitutionality may be merely PROSPECTIVE — recognizing that up to the point of declaration, the law produced legal effects. Applied in: Municipality of Malabang (EO-created municipalities), HACIENDA LUISITA (21 years of stock distribution → farmers still got dividends; the taking was valued in 1989, not 2011), and ARAULLO (DAP — disbursements were considered legal because Malacañang acted in good faith).",
  xpn:["NOT applied in PLANTERS PRODUCTS v. FERTIPHIL — instead, SOLUTIO INDEBITI: return the money collected under the unconstitutional Letter of Instruction. NOT applied either in Sara Duterte v. House of Representatives, even though the House merely followed precedent."],
  xxpn:["CLC's honest advice: there is NO fixed rule — the guide is fairness and equity. The strict rule remains the default; the operative fact doctrine is only the exception."],
  aid:"<span class='k'>“STRICT RULE PA RIN. OPERATIVE FACT = EXCEPTION PARA FAIR.”}</span> At <span class='k'>“PLANTERS = IBAWAS. FILM DEV = PWEDE.”}</span> Good luck. 😅",
  verb:"The strict rule remains — unconstitutional laws are total nullities; the effects of unconstitutionality retroact to the date of promulgation. Exception: operative fact doctrine, but only for purposes of fairness and equity."},

 {t:"Theory of relative constitutionality", c:["Central Bank Employees Association v. Bangko Sentral"],
  rule:"A law may be INVALID THEN but VALID NOW — and vice versa. Two phrases to remember: “if the CIRCUMSTANCES HAVE SIGNIFICANTLY CHANGED” and “if the SITUATION HAS SUBSTANTIALLY BEEN ALTERED.” In CBEA v. BSP, the law excluding rank-and-file from salary adjustments was UPHELD in the first case; 11 years later, it was STRUCK DOWN because SEVEN subsequent laws made no such distinction.",
  xpn:["This is the rare case where the Court reverses itself on the SAME law based on changed circumstances, even after the first decision became final."],
  aid:"<span class='k'>“VALID NOON, VOID NGAYON (AT VICE VERSA).”}</span> 7 bagong batas = changed circumstances.",
  verb:"A law may be invalid then, but it may be valid now. And vice versa: a law may be valid then, but it would be invalid now."},

 {t:"JBC composition, supervision, and decision-making", c:["Jardeleza v. Sereno","Limkaichong v. COMELEC"],
  rule:"Art. VIII, Sec. 8: JBC is created UNDER THE SUPERVISION OF THE SUPREME COURT — Chief Justice as ex officio Chairman; Secretary of Justice and a congressional representative as ex officio members; plus a representative of the Integrated Bar, a professor of law, a retired Supreme Court Member, and a private sector representative. Regular members are appointed by the President with CA consent for FOUR YEARS, with STAGGERED terms (4, 3, 2, 1 years for the first appointees).",
  xpn:["Art. VIII, Sec. 13 (PRIOR DELIBERATION): conclusions must be reached in CONSULTATION before the case is assigned to a Member for writing; a certification to this effect signed by the Chief Justice must be issued and attached to the record. Applies to ALL COLLEGIATE COURTS, not just the SC.", "Sec. 14 (DUE PROCESS IN DECISIONS): no decision without clearly and distinctly expressing the facts and the law; no denial of a petition for review or MR without stating the legal basis. This does NOT apply to quasi-judicial/administrative bodies (it is in Art. VIII) — but Ang Tibay requires them to state facts and law anyway.", "Sec. 15 (PERIODS): SC = 24 months; lower collegiate courts = 12 months (unless reduced by the SC); all other lower courts = 3 months. Failure to comply does NOT oust jurisdiction — at most, disciplinary sanctions."],
  aid:"<span class='k'>“24 – 12 – 3”</span> = SC, Collegiate, Trial. At <span class='k'>“SEC 13 = MAY CERTIFICATION. SEC 14 = MAY FACTS & LAW.”}</span>",
  verb:"An unpromulgated decision is not a decision. A press release issued before the decision is promulgated is not a decision, because the Justices may still change their minds."}
]},

{
id:"concom", n:21, date:"Nov. 29", icon:"🏛️",
title:"Constitutional Commissions (Art. IX)",
sub:"Staggering of terms, promotional appointments, at ang disciplinary jurisdiction ng CSC. 'Yung Funa v. Villar ang pinaka-technical dito.",
rules:[
 {t:"Staggering of terms and the rotational scheme", c:["Republic v. Imperial","Funa v. Villar"],
  rule:"Art. IX-D, Sec. 1(2): the Chairman and Commissioners are appointed by the President with CA consent for SEVEN YEARS WITHOUT REAPPOINTMENT. Of those FIRST appointed: Chairman = 7 years, one Commissioner = 5 years, the other = 3 years, without reappointment. Any vacancy is filled only for the UNEXPIRED PORTION of the predecessor's term. NO member may be appointed or designated in a TEMPORARY OR ACTING capacity.",
  xpn:["Purpose (Republic v. Imperial): to guarantee independence, so that no single President can appoint ALL the Commissioners. (CLC: this is a MYTH — the framers' math is wrong; the President has 6 years, the Commissioners have 7.)"],
  xxpn:["After the first appointees, all SUCCESSORS get full 7-year terms. But a replacement for a vacancy gets only the unexpired portion. Illustration: a Chairman with a 7-year term dies in his 5th year → his replacement has only 2 years."],
  aid:"<span class='k'>“7-5-3 FIRST. 7 FOREVER AFTER. UNEXPIRED KUNG REPLACEMENT.”}</span> At <span class='k'>“WALANG ACTING.”}</span>",
  verb:"Appointment to any vacancy shall be only for the unexpired portion of the term of the predecessor. In no case shall any Member be appointed or designated in a temporary or acting capacity."},

 {t:"Funa v. Villar: promotional appointment in an ACCIDENTAL vacancy only", c:["Funa v. Villar"],
  rule:"A Commissioner may be appointed CHAIRMAN of the same Commission — this is NOT a prohibited reappointment, because a reappointment is a SECOND appointment to the SAME position, and this is a different position. BUT a PROMOTIONAL APPOINTMENT is allowed only in an ACCIDENTAL vacancy (death, disability, resignation, removal by impeachment) — NOT in an ABSOLUTE vacancy (expiration of term, reaching retirement age). Here, the Chairman's term EXPIRED (absolute vacancy) → Villar's appointment as Chairman was INVALID.",
  xpn:["REQUISITES of a valid promotional appointment: (1) there must be an ACCIDENTAL vacancy; (2) the one promoted must have ENOUGH YEARS LEFT in his original term to cover the remainder of the higher position's term.", "PGMA first appointed Villar as ACTING Chairman — not allowed under the Constitution, so she withdrew it and appointed him Chairman instead."],
  aid:"<span class='k'>“ACCIDENTAL = PWEDE PROMOTE. ABSOLUTE = HINDI.”}</span> At <span class='k'>“DAPAT MAY NATITIRANG TAON.”}</span>",
  verb:"According to the SC, promotional appointments are permitted only in accidental vacancies."},

 {t:"COMELEC: rule-making and the equal-access clause", c:["1-United Transport Koalisyon (1-UTAK) v. COMELEC","Philippine Press Institute v. COMELEC","TELEBAP v. COMELEC"],
  rule:"COMELEC's rule-making authority comes from Art. IX-C, Sec. 2(1) (enforce and administer election laws), aside from the OEC. Art. IX-C, Sec. 4: the COMELEC may supervise/regulate the enjoyment of franchises for radio, TV and other media to ensure EQUAL OPPORTUNITY, TIME AND SPACE, and the right to reply, for public information campaigns.",
  xpn:["NEWSPAPER CASE (struck down): requiring newspapers of general circulation to reserve free space is a taking of PRIVATE PROPERTY → requires JUST COMPENSATION (eminent domain).", "TV CASE (upheld): requiring broadcast stations to reserve 30 minutes (“COMELEC Hour”) was upheld — the STATE OWNS THE AIRWAVES, and the franchise is the basis for regulation (police power).", "1-UTAK (struck down): prohibiting campaign materials in PUVs and terminals — PUVs are public utility but remain PRIVATE property whose owners enjoy free speech; the regulation was content-neutral, so intermediate scrutiny applied and it failed."],
  aid:"<span class='k'>“PAPEL = BAYAD (eminent domain). HANGIN = STATE (police power).”}</span> Print = just compensation. TV = free airtime OK.",
  verb:"Who owns the airwaves? The State. The State granted franchises to the broadcasters, and the grant of the franchise entitles the State to regulate the use of airtime through the COMELEC."},

 {t:"CSC disciplinary jurisdiction and administrative remedies", 
  rule:"The CSC disciplines appointive officials. Even failure to pay just debts is a ground. REMEDIES: suspension of NOT MORE THAN 30 DAYS or a fine of not more than 30 days' salary → FINAL AND UNAPPEALABLE (remedy: certiorari). Suspension of MORE than 30 days, higher fine, or REMOVAL → appeal to the Department Secretary → CSC En Banc → CA (Rule 43) → SC (Rule 45).",
  xpn:["An order of REMOVAL is NOT immediately executory — it becomes executory only upon AFFIRMATION by the Secretary. Once affirmed, the respondent is OUT. He may appeal, but he STAYS OUT pending appeal unless reinstated."],
  xxpn:["THE DISCIPLINARY PROCESS (7 steps): (1) preliminary investigation — JURISDICTIONAL, a formal investigation without one is VOID; (2) filing of charges — FORMAL CHARGE if the complainant is inside the organization, NOTICE OF CHARGE if from outside; (3) preventive suspension — no preventive suspension without a prior formal charge/notice of charge; (4) formal investigation and decision; (5) affirmation by the Secretary; (6) appeal (CSC → CA → SC) — respondent stays out; (7) final outcome."],
  aid:"<span class='k'>“30 DAYS = FINAL. SOBRA = APPEAL.”}</span> At <span class='k'>“PREVENTIVE ≠ PUNITIVE. WALANG CHARGE, WALANG SUSPEND.”}</span>",
  verb:"An order of removal is not immediately executory. It becomes executory only upon affirmation by the Secretary."},

 {t:"Preventive suspension: periods and grounds", 
  rule:"A preventive suspension is NOT punitive — what is prevented is the respondent: (a) tampering with evidence; (b) influencing witnesses. It cannot be the subject of a motion for reconsideration, but it CAN be appealed to the CSC. It may be reversed by the CSC if (1) not issued by the proper authority; (2) not based on a recognized ground; or (3) issued without a formal charge or notice of charge.",
  xpn:["MAXIMUM PERIODS: Civil service rules (general) = 90 days; LOCAL GOVERNMENT CODE = 60 days; Anti-Graft and Corrupt Practices Act = 90 days; OMBUDSMAN = 6 months.", "The basic grounds include dishonesty, oppression, grave misconduct."],
  aid:"<span class='k'>“90 – 60 – 90 – 6 MONTHS”}</span> = Civil Service, LGC, Anti-Graft, Ombudsman. At <span class='k'>“PREVENT: EVIDENCE + WITNESS.”}</span>",
  verb:"There is nothing punitive about an order of preventive suspension. What is to be prevented is the respondent: tampering with the evidence and influencing the witnesses."},

 {t:"Back salaries: the quick guide", c:["Gloria v. Court of Appeals","CSC v. Cruz"],
  rule:"(1) Preventive suspension REVERSED → YES, back salaries (unlawfully suspended). (2) Valid preventive suspension pending investigation, later EXONERATED → NO back salaries for the period lawfully suspended. (3) Preventive suspension PENDING APPEAL + ABSOLUTE EXONERATION by the SC + order of reinstatement → YES, back salaries. (4) Preventive suspension pending appeal, penalty merely LESSENED → NO back salaries; the time out is treated as service of the lesser penalty.",
  xpn:["TWO CONDITIONS for back salaries during preventive suspension pending appeal: (1) ABSOLUTE EXONERATION (a lessening of the penalty is not an acquittal); (2) the period of suspension was UNJUSTIFIED (beyond the 90-day maximum — CSC v. Cruz).", "AMOUNT: the old 5-year cap no longer applies. If there is an order of reinstatement, the respondent gets FULL back salaries."],
  xxpn:["PUNITIVE EFFECT illustration: removal affirmed in Year 0, appeal pending 5 years, then the SC lessens the penalty to 2 years' suspension → the 5 years already served exceeds the 2-year penalty, so the preventive suspension became PUNITIVE in character."],
  aid:"<span class='k'>“REVERSED = BAYAD. EXONERATED AFTER LAWFUL SUSPEND = WALA. LESSENED = WALA.”}</span> At <span class='k'>“FULL BACK PAY, WALANG 5-YEAR CAP.”}</span>",
  verb:"Back salaries may be claimed only upon absolute exoneration, plus a finding that the period of preventive suspension was unjustified."},

 {t:"COA: no exemption from audit", c:["Funa v. MECO","Genuino v. COA","Figueroa v. COA"],
  rule:"Art. IX-D, Sec. 3: NO law shall be passed exempting any entity of the Government or its subsidiaries, in any guise whatever, or any investment of public funds, from the jurisdiction of COA. COA has express rule-making authority under Art. IX-D, Sec. 2(2).",
  xpn:["FUNA v. MECO: MECO is a PRIVATE corporation registered with the SEC — but it is still subject to COA audit because PUBLIC FUNDS pass through it. Even a private corporation or NGO is covered as long as public funds are involved.", "GENUINO/FIGUEROA v. COA: ALL of PAGCOR's funds are covered — the PAGCOR charter's limitation on COA audit is inconsistent with Art. IX-D."],
  aid:"<span class='k'>“PUBLIC FUNDS = COA, KAHIT PRIVATE PA.”}</span> MECO at PAGCOR — 'yan ang dalawang classic.",
  verb:"Even a private corporation or an NGO is subject to COA, as long as public funds are involved."}
]},

{
id:"appropriations", n:22, date:"Nov. 3", icon:"💰",
title:"The Power to Appropriate & the DAP",
sub:"Apat na constitutional limitation sa Art. VI, Sec. 25, plus the Araullo grounds. 'Yung “augment vs. create” ang test.",
rules:[
 {t:"Two implied limitations", c:["Pascual v. Secretary of Public Works","Albon v. Fernando"],
  rule:"(1) Appropriations must be for a PUBLIC PURPOSE. (2) The amount must be DETERMINATE or at least DETERMINABLE.",
  xpn:["PASCUAL: public funds cannot be used to build feeder roads inside a PRIVATE subdivision, even if the developer promised to donate the roads back to the municipality — at the time of appropriation, it benefited a private entity. ALBON: same for roads and sidewalks in private developments.", "“NOT LESS THAN ₱5 million” = sky's the limit = NOT determinable → unconstitutional. “NOT MORE THAN ₱5 million” = a cap = determinable → valid."],
  aid:"<span class='k'>“PUBLIC PURPOSE + MAY LIMIT.”}</span> At <span class='k'>“NOT LESS THAN = VOID. NOT MORE THAN = OK.”}</span>",
  verb:"Appropriations must be for a public purpose. The amount specified in an appropriation must be determinate, or at the very least, determinable."},

 {t:"The appropriations process: from the budget to the GAA", c:["Tolentino v. Secretary of Finance","Abaya v. Ebdane"],
  rule:"Art. VII, Sec. 22: the President shall submit to Congress within 30 days from the opening of every regular session, as the basis of the general appropriations bill, a BUDGET of expenditures and sources of financing, including receipts from existing and proposed revenue measures. Art. VI, Sec. 24: appropriation bills originate EXCLUSIVELY in the House; the Senate may propose or concur with amendments. Art. VI, Sec. 29(1): no money shall be paid out of the Treasury except in pursuance of an appropriation made by law.",
  xpn:["TOLENTINO: the requirement is only that the measure ORIGINATE in the House — the Senate may amend by SUBSTITUTION, and the Senate version may become the final law.", "ABAYA v. EBDANE: the Secretary of Transportation was about to issue a Notice of Award even though there were NO APPROPRIATIONS for the project, and made urgent arrangements for the funds to be included in the NEXT GAA — an absolute admission that no funds were appropriated."],
  aid:"<span class='k'>“PRESIDENT PROPOSES → HOUSE ORIGINATES → SENATE AMENDS → GAA.”}</span> At <span class='k'>“WALANG APPROPRIATION, WALANG GASTOS.”}</span>",
  verb:"No money shall be paid out of the Treasury except in pursuance of an appropriation made by law."},

 {t:"Sec. 25(1): Congress cannot INCREASE the President's appropriations", 
  rule:"Congress may not INCREASE the appropriations recommended by the President for the operation of the Government as specified in the budget. The form, content and manner of preparation of the budget shall be prescribed by law.",
  xpn:["Illustration used by CLC: during budget hearings, asking the DepEd Secretary to add ₱70 million for scholarships would INCREASE the President's proposal → unconstitutional. UNPROGRAMMED appropriations (additions not commensurate with the projected revenues submitted by the President) are a different matter — those are windfalls and are allowed."],
  aid:"<span class='k'>“PWEDENG BABAWASAN, HINDI PWEDENG DAGDAGAN.”}</span> Budget = grocery list ni Presidente; Congress can cross out, hindi mag-add ng items.",
  verb:"The Congress may not increase the appropriations recommended by the President for the operation of the Government as specified in the budget."},

 {t:"Sec. 25(2): anti-rider provision", c:["Garcia v. Mata","Gonzales v. Macaraig"],
  rule:"No provision or enactment shall be embraced in the general appropriations bill UNLESS it relates specifically to some particular appropriation therein, and any such provision shall be LIMITED IN ITS OPERATION to the appropriation to which it relates. A RIDER is a provision alien to or not germane to the subject/purpose of the bill.",
  xpn:["GARCIA v. MATA: special rules on retirement privileges attached to an appropriation = a rider → unconstitutional.", "GONZALES v. MACARAIG: a provision on the transfer of savings had nothing to do with any particular item of appropriation → unconstitutional; can be vetoed by the President."],
  aid:"<span class='k'>“RIDER = SABIT NA WALANG KINALAMAN = BAWAL.”}</span>",
  verb:"No provision or enactment shall be embraced in the general appropriations bill unless it relates specifically to some particular appropriation therein."},

 {t:"Sec. 25(5): no transfer of appropriations; savings and augmentation", c:["Macalintal v. COMELEC","Gonzales v. Macaraig","Araullo v. Aquino","Nazareth v. Trinidad"],
  rule:"FIRST SENTENCE — the default: once appropriations are made, they may NOT be transferred. SECOND SENTENCE — the exception: the President, the Senate President, the Speaker, the Chief Justice and the heads of Constitutional Commissions may, BY LAW, be authorized to AUGMENT any item in the general appropriations law for their respective offices from SAVINGS in other items of their respective appropriations. “By law” means NOT self-executing.",
  xpn:["MACALINTAL: barangay election appropriations were transferred to Malacañang for the purchase of palay → UNCONSTITUTIONAL under the 1st sentence.", "CROSS-BORDER TRANSFERS ARE NOT ALLOWED. Transfers must be WITHIN THE TRANSFEROR'S OFFICE. DND → DepEd (same executive branch) = OK. Malacañang → Senate = cross-border = VOID. Constitutional Commissions are treated as INDEPENDENT BRANCHES — so Malacañang → COMELEC/COA vehicle purchases = VOID.", "AUGMENT vs. CREATE/IMPROVE: augmentation fills an existing DEFICIENCY in an EXISTING item (e.g., the 20-classroom, 3-storey school became insufficient due to extraordinary inflation). Building 7 floors, 50 classrooms, a penthouse and a swimming pool = changing the project, not augmenting.", "GONZALES v. MACARAIG: the authority to transfer must be given by a SEPARATE LAW, not incorporated in the GAA — precisely because of Sec. 25(2). President Ramos's partial veto of the two CONDITIONS was invalid (he can only veto ITEMS), but the conditions were also invalid under Sec. 25(2). Win-win kay Justice Herrera.", "HON. PRES. v. VALENCIA: the President approved an ITEM but vetoed the CONDITION attached to it — NOT a valid partial veto. Approval of the item necessarily includes approval of the condition.", "NAZARETH v. TRINIDAD: the DOST salary-adjustment law promised funds in the NEXT GAA — so there was no existing item to augment. The transfer was invalid. Also, an Executive Secretary cannot effect the transfer without the President's PRIOR EXPRESS instruction."],
  aid:"<span class='k'>“SAVINGS + WITHIN OFFICE + AUGMENT (NOT CREATE) + BY SEPARATE LAW.”}</span> Apat na checkpoints. Kulang ang isa, bagsak.",
  verb:"No law shall be passed authorizing any transfer of appropriations; however, the President, the President of the Senate, the Speaker of the House of Representatives, the Chief Justice of the Supreme Court, and the heads of Constitutional Commissions may, by law, be authorized to augment any item in the general appropriations law for their respective offices from savings in other items of their respective appropriations."},

 {t:"Sec. 25(3), (4), (6), (7)", 
  rule:"(3) Congress must follow STRICTLY the same procedure for its own appropriations as for other departments — to prevent SECRET or SUB ROSA appropriations. (4) A SPECIAL appropriations bill must SPECIFY THE PURPOSE and be supported by funds ACTUALLY AVAILABLE as certified by the NATIONAL TREASURER, or to be raised by a corresponding revenue proposal therein. (6) DISCRETIONARY funds shall be disbursed only for PUBLIC PURPOSES, supported by VOUCHERS, and subject to guidelines prescribed by law. (7) If Congress fails to pass the GAA by the end of the fiscal year, the GAA for the preceding fiscal year is DEEMED RE-ENACTED.",
  xpn:["EXCEPTION TO (4): in a special election under Art. VII, Sec. 10 (simultaneous vacancies in the President and VP), the National Treasurer's certification is NOT necessary and no revenue-raising measure is required — the funds may be taken from ANY existing appropriation.", "Arroyo v. Aquino on discretionary funds: they are NOT per se unconstitutional — emergency intelligence and contingency funds can be good in the hands of a good President (immediate relief, terrorism). The problem is when they end up in the hands of bad people.", "The RE-ENACTED budget limit: the re-enacted GAA is limited to the items in it, and Congress cannot change the amounts — but the President may not increase them either."],
  aid:"<span class='k'>“3-SAME. 4-CERTIFY. 6-VOUCHER. 7-REENACT.”}</span>",
  verb:"A special appropriations bill shall specify the purpose for which it is intended, and shall be supported by funds actually available as certified by the National Treasurer, or to be raised by a corresponding revenue proposal therein."},

 {t:"Araullo v. Aquino: impoundment and the DAP grounds", c:["Araullo v. Aquino","San Miguel Corporation v. Executive Secretary"],
  rule:"THE FAITHFUL EXECUTION CLAUSE (Art. VII, Sec. 17): the President must ensure that the laws be faithfully executed — this is a DUTY, not a power. The President CANNOT refuse to implement a project and thereby effectively repeal the law. IMPOUNDMENT requires BOTH: (1) ignoring/discarding the project AND (2) NOT USING the amount appropriated for it. DAP did only the first (they discarded Project A but used the money for other projects like repairing Roxas Boulevard) — that is NOT impoundment. It is the President LEGISLATING.",
  xpn:["CAN THE PRESIDENT IMPOUND AT ALL? Not per se. But he MAY impound upon PRIOR AUTHORITY FROM CONGRESS, expressly provided by law — usually triggered when the deficit reaches a certain level, so revenues can catch up. DAP lacked any such authority.", "THE THREE GROUNDS ON SAVINGS: (1) the amounts identified did NOT constitute savings (they were still needed or already obligated); (2) savings were determined AT THE BEGINNING of the fiscal year — impossible, savings exist only as the year progresses; (3) NO PRIOR CERTIFICATION from the NATIONAL TREASURER as to the existence of savings."],
  xxpn:["FOUR ILLUSTRATIONS OF TRUE SAVINGS: (a) the wharf/pier project was abandoned because a typhoon destroyed the entire pier; (b) appropriation ₱10M, spent ₱2M, difference ₱8M = savings; (c) unfilled vacant positions' salary allocations by the 3rd quarter = savings; (d) project completed at ₱600M instead of ₱1B → ₱400M = savings."],
  aid:"<span class='k'>“IMPOUNCE = DISCARD + DON'T SPEND. DAP = DISCARD + SPEND = LEGISLATE.”}</span> At <span class='k'>“DAP BAGSak: NOT SAVINGS, START OF YEAR, NO TREASURER CERT.”}</span>",
  verb:"If the President refuses to enforce a law, ultimately, what happens to that law? It effectively becomes null. It is repealed. But can the President repeal a law? Of course not."}
]},

{
id:"encroach", n:23, date:"Oct. 22 & Nov. 5", icon:"🚧",
title:"Legislative Encroachment into Judicial Power",
sub:"'Yung mga bagay na HINDI pwedeng pakialaman ng Congress: plea bargaining, practice of law, Bar results, just compensation, ancillary writs.",
rules:[
 {t:"Belgica v. Ochoa: the six grounds of PDAF's unconstitutionality", c:["Belgica v. Ochoa","Article VI, Sec. 14(3)"],
  rule:"The 2013 PDAF articles in the GAA gave individual legislators LUMP-SUM appropriations (₱70M each for House, ₱200M for Senate) with NO itemized projects, plus POST-ENACTMENT AUTHORIZATIONS: (1) to IDENTIFY projects, (2) to provide for the DIRECT RELEASE of funds, (3) to REALIGN appropriations. SIX REASONS FOR UNCONSTITUTIONALITY: (1) violation of SEPARATION OF POWERS — legislative intrusion into enforcement; (2) INVALID DELEGATION of legislative authority — individual legislators cannot amend the law; (3) violation of the rule on PRESENTMENT; (4) the President could not effectively exercise his PARTIAL VETO (no items to veto); (5) breach of LOCAL AUTONOMY (Art. II, Sec. 25; Art. X, Sec. 2) — legislators dangled the power of the purse before local executives; (6) Art. VI, Sec. 14(3) — legislators shall not intervene in any matter before any government office for their pecuniary benefit.",
  xpn:["Art. VI, Sec. 14(3) was applied here for the FIRST TIME in a Supreme Court decision."],
  aid:"<span class='k'>“6 REASONS: SoP-DP-P-PV-LA-14”</span> — Separation, Delegation, Presentment, Partial Veto, Local autonomy, Sec. 14(3).",
  verb:"Once a law, after it is promulgated, no involvement by the Congress, even the individual legislators, in the enforcement of the law."},

 {t:"Carpio-Morales v. CA: RA 6770 Sec. 14 (two paragraphs, two fates)", c:["Carpio-Morales v. CA","Fabian v. Desierto","Ruivivar v. Ombudsman"],
  rule:"CONTEXT: Binay invoked the condonation doctrine before the CA, which issued an INJUNCTION. Carpio-Morales invoked RA 6770 Sec. 14(1) (no court may enjoin the Ombudsman; only the SC). SEC. 14(1) was declared INEFFECTIVE (not unconstitutional): Congress may CONFER jurisdiction, but once conferred, it cannot interfere in the EXERCISE of that jurisdiction — and ancillary writs (injunction, attachment, garnishment, execution) are part of the EXERCISE of jurisdiction, which is a matter of RULE-MAKING for the Supreme Court. SEC. 14(2) (only the SC may hear appeals from the Ombudsman's administrative adjudications) was declared UNCONSTITUTIONAL — for the SAME reason as Sec. 27: there was NO CONSULTATION AND CONCURRENCE with the Supreme Court, as required by Art. VI, Sec. 30, whenever Congress alters the SC's jurisdiction.",
  xpn:["The distinction to memorize: JURISDICTION-CONFERRING STATUTE (within Congress's power) vs. EXERCISE OF JURISDICTION (rule-making — the Supreme Court's exclusive domain). The first paragraph involved the latter; the second paragraph involved the former without the required concurrence.", "Also recall Art. VIII, Sec. 2: Congress can define, prescribe and apportion the jurisdiction of various courts, but may NOT deprive the SC of its jurisdiction under Sec. 5 (original jurisdiction: ambassadors/consuls, certiorari, prohibition, mandamus, quo warranto, habeas corpus). And no law reorganizing the judiciary may undermine the security of tenure of its Members."],
  aid:"<span class='k'>“CONFER OK. INTERFERE SA EXERCISE = HINDI.”}</span> At <span class='k'>“SEC 14(2) = NO CONSULTATION = VOID.”}</span>",
  verb:"Once jurisdiction has properly been vested in a court, the Congress cannot interfere in the exercise by that court of its jurisdiction. Because the matter of exercise of jurisdiction, that is judicial, that is rule-making."},

 {t:"The condonation doctrine: birth, death, and the cut-off dates", c:["Pascual v. Provincial Board","Aguinaldo v. Santos","Carpio-Morales v. CA","Crebello v. OMB","OMB v. Malapitan","Gonzaga v. Garcia","OMB v. Vergara"],
  rule:"BIRTH: PASCUAL v. PROVINCIAL BOARD (1959) — a Vice Mayor's reelection CONDONED administrative offenses committed during the prior term, on the theory that the electorate knew of the charges and still voted for him (a pardon by the people). AGUINALDO v. SANTOS extended it where the offense was in the 1st term and the case was filed in the 2nd term (hence some wrongly call it the “Aguinaldo doctrine”).",
  xpn:["DEATH: CARPIO-MORALES v. CA (November 2015) ABANDONED the condonation doctrine — justification: ACCOUNTABILITY (an entire article, Art. XI, of the Constitution). Re-election no longer condones prior administrative offenses. ABANDONMENT IS PROSPECTIVE.", "THE CUT-OFF DATES: initially November 2015; then CREBELLO v. OMB changed the reckoning to the date of FINALITY, APRIL 12, 2016. OMB v. MALAPITAN (2021) said ALL THREE FACTORS must have occurred before April 12, 2016: (1) the OFFENSE was committed before the re-election; (2) the re-election was in 2013; (3) the COMPLAINT was filed before April 12, 2016.", "GONZAGA v. GARCIA (2023, LATEST — CLC EMPHASIZES THIS): the key element is that the RE-ELECTION happened before April 12, 2016. It does NOT matter when the complaint is filed — even after the 2013 elections, the doctrine applies."],
  xxpn:["OMB v. VERGARA: the re-election need NOT be to the SAME POSITION. It is enough that the official was re-elected by the SAME BODY POLITIC / same constituency. E.g., a municipal mayor who later runs for district representative, which includes the municipality — condonation still applies.", "“It is inconsequential whether the said re-election be on another public office or on an election year that is not immediately succeeding the last, as long as the electorate that re-elected the public official be the same.”"],
  aid:"<span class='k'>“PASCUAL BORN, CARPIO-MORALES KILLED, APRIL 12 2016 CUTOFF, GONZAGA SAVED.”}</span> At <span class='k'>“SAME BODY POLITIC, HINDI SAME POSITION.”}</span>",
  verb:"The most important consideration in the doctrine of condonation is the fact that the misconduct was done on a prior term and that the subject public official was eventually re-elected by the same body politic."},

 {t:"In re: Manahan — Bar results cannot be altered by law", c:["In Re: Manahan"],
  rule:"A law lowering the passing average for a particular Bar examination is an INTRUSION INTO JUDICIAL POWER. The results of Bar examinations, and the judgment pertaining to them, CANNOT be altered by law.",
  xpn:["The LEB/PhilSAT issue is the modern sequel — the Supreme Court alone can regulate admission to the practice of law."],
  aid:"<span class='k'>“BAR RESULTS = SUPREME COURT ONLY.”}</span>",
  verb:"The results of Bar examinations, and the judgment pertaining to them, cannot be altered by law."},

 {t:"Judge Pimentel v. LEB: study of law vs. practice of law", c:["Judge Pimentel v. Legal Education Board","Maynilad v. PCAB"],
  rule:"Congress may regulate the STUDY of law (police power); the PRACTICE of law is EXCLUSIVELY the Supreme Court's (Art. VIII, Sec. 5(5)). FOUR CHALLENGES in Pimentel, ALL STRUCK DOWN: (1) requiring law schools to admit ONLY PhilSAT passers — violates ACADEMIC FREEDOM (freedom to choose whom to enroll, but the LEB may still CONDUCT the PhilSAT — that is valid police power); (2) requiring law schools to hire only MASTER'S DEGREE holders — violates academic freedom (freedom to choose who will teach) — NOTE the nuance: the same master's requirement for COLLEGE teachers was upheld as valid police power; (3) requiring LEGAL APPRENTICESHIP in the curriculum — apprenticeship IS practice of law, hence SC's domain (this is why CLEP was created); (4) requiring schools to maintain MANDATORY CONTINUING LEGAL EDUCATION — MCLE is practice of law.",
  xpn:["PRACTICE OF LAW: Art. XII, Sec. 14 limits the practice of professions to Filipino citizens “save in cases prescribed by law” — but for LAW, Congress CANNOT open it to foreigners, because Art. VIII, Sec. 5(5) gives the SC exclusive power over admission to the practice of law. Hence the Korean law student/CLEP problem.", "MAYNILAD v. PCAB: a rule limiting accreditation to Filipino construction contractors, justified by Art. XII, Sec. 14, is UNCONSTITUTIONAL — the practice of professions can be done only by NATURAL PERSONS, not by juridical persons like a construction company."],
  aid:"<span class='k'>“STUDY = CONGRESS. PRACTICE = SC.”}</span> PhilSAT = OK. Forced admission = NO. Master's = NO. Apprenticeship = NO. MCLE = NO.",
  verb:"Study of law — congress, practice of law — SC yan. In short, Congress cannot intrude in matters in the practice of law."},

 {t:"Plea bargaining: Estipona, Sayre, Montierro, Mendoza", c:["Estipona v. Lobrigo","Sayre v. Xenos","People v. Montierro","Mendoza v. People"],
  rule:"ESTIPONA v. LOBRIGO: plea bargaining is governed by the RULES OF COURT — a LAW that prohibits plea bargaining in drug cases is UNCONSTITUTIONAL for violating separation of powers. SAYRE v. XENOS: DOJ guidelines for prosecutors on plea bargaining are VALID — they are INTERNAL to the DOJ and not sought to be applied outside it. MENDIZABAL/MONTIERRO: a JUDGE cannot rule on a plea bargain SOLELY on the basis of the prosecutor's internal DOJ guidelines — the court must act on the basis of ALL factors and its own independent assessment.",
  xpn:["MENDOZA v. PEOPLE: an SSS amnesty law set a SIX-MONTH period; Mendoza paid in full but outside the period, and pleaded equal protection. SC: setting aside the six-month distinction would be JUDICIAL LEGISLATION. Those who paid within and those who paid outside the period are substantially distinct. Trias politica."],
  aid:"<span class='k'>“LAW ON PLEA BARGAINING = VOID. DOJ GUIDELINES = OK. JUDGE RELYING ONLY ON GUIDELINES = MALI.”}</span> At <span class='k'>“6 MONTHS = 6 MONTHS.”}</span>",
  verb:"The basic thrust of this decision: the matter of plea bargaining — that is not Congress. That is the Rules of Court. That is the Supreme Court."},

 {t:"Just compensation is a JUDICIAL determination", c:["EPZA/PD illustration","Land Bank valuation","Lung Center v. Quezon City"],
  rule:"A law that lets the government pay “the fair market value or the assessed value, WHICHEVER IS LOWER” REMOVES from the expropriation courts their SOLE JUDICIAL POWER to determine just compensation → UNCONSTITUTIONAL, legislative encroachment on judicial power. Similarly, a DAR rule making the Land Bank's valuation CONCLUSIVE if the landowner fails to challenge it within 15 days is UNCONSTITUTIONAL — it lets the EXECUTIVE determine just compensation. The Land Bank may only RECOMMEND.",
  xpn:["Neither Congress nor the Executive can encroach on the courts' determination of just compensation in expropriation proceedings."],
  aid:"<span class='k'>“JUST COMP = COURT. HINDI CONGRESS, HINDI DAR.”}</span>",
  verb:"Neither congress nor executive can encroach on expropriation proceedings of the courts for determination of just compensation."}
]}
);
