window.POLI = window.POLI || {topics:[], problems:[], viz:{}};

/* ============ PRACTICE SET 4 (fill-ins) ============ */

POLI.problems.push(
{
id:"s1", topic:"inherent", diff:"medium", tags:["hold departure","jurisdiction over person"],
stem:"A foreign national was charged before a Philippine court with an offense committed here. Before arraignment, she returned to her home country. She later moved to dismiss the case on the ground that the court had no jurisdiction over her person since she was outside the country, and that the court could not restrain her travel.",
ask:"What is the correct statement of the court's power?",
opts:[
"The court lost jurisdiction over her person when she left, so the case must be dismissed.",
"The court retains jurisdiction over the case and may, in the exercise of its inherent power, issue a hold departure order to prevent her from leaving, and her voluntary appearance or arrest would give it jurisdiction over her person.",
"The court may only confiscate the bail bond.",
"Only the Bureau of Immigration may act, and only upon a request from the prosecutor."],
ans:1,
whyRight:"Jurisdiction over the person is acquired either by arrest or by voluntary appearance. Meanwhile, a court retains jurisdiction over the case and may issue a hold departure order as an incident of its power to try and decide — otherwise the accused could defeat the proceedings by simply leaving.",
verb:"“The court has jurisdiction over the person of the accused if he is arrested or if he voluntarily appears. And to prevent him from leaving, the court may issue a hold departure order — that is an incident of its jurisdictional power.”",
whyWrong:["Wrong. Physical absence does not divest the court of jurisdiction over the case; the accused may be proceeded against in absentia after arraignment.",
"Wrong. A hold departure order is a court measure; confiscation of bail is a separate consequence.",
"Wrong. The court, not the Bureau of Immigration, is the source of the order."],
aid:"<b>“JURISDICTION = ARREST O APPEARANCE. HDO = EXTRA HAND.”}</b> Kaya ka hinahawakan kahit nasa labas ka na.",
alac:{ans:"The court retains jurisdiction over the case and may issue a hold departure order.",L:"Jurisdiction over the person is acquired by arrest or voluntary appearance; a court may issue a hold departure order as an incident of its jurisdiction over the case.",app:"She was charged while in the Philippines but left before arraignment; the court had not lost jurisdiction over the case.",C:"The court may issue the hold departure order, and jurisdiction over her person attaches upon arrest or appearance."}
},
{
id:"s2", topic:"inherent", diff:"medium", tags:["probable cause","executive vs judicial"],
stem:"In a rape case, the public prosecutor during preliminary investigation required the accused to submit counter-affidavits. Two weeks later a second panel of prosecutors conducted a clarificatory hearing and found probable cause, filing the information in court. The accused argued that the second panel's finding of probable cause pre-empted the court's own determination.",
ask:"Is the argument correct?",
opts:[
"Yes, because the prosecutor's finding of probable cause is binding on the court.",
"No, because the executive's determination of probable cause for purposes of filing an information does not pre-empt the court's separate and independent duty to determine probable cause for the issuance of a warrant of arrest.",
"Neither body determines probable cause; it is the police.",
"The court must defer until the preliminary investigation is complete and reviewed."],
ans:1,
whyRight:"There are two distinct determinations. The executive determination for purposes of filing is not the same as the judicial determination for purposes of issuing a warrant. The court must personally examine the records and the documents before issuing a warrant — it may disregard the prosecutor's finding if the records do not bear it out.",
verb:"“Probable cause for purposes of filing is determined by the prosecutor; probable cause for purposes of issuing a warrant is determined by the judge personally.”",
whyWrong:["Wrong. The prosecutor's finding is not conclusive on the court.",
"Wrong. The police supply evidence; they do not determine probable cause for filing.",
"Wrong. The court's duty is to act on the information and the records, not to wait indefinitely."],
aid:"<b>“EXECUTIVE: MAY RECORD. JUDGE: MAY WARRANT.”</b> Dalawang sindi ng probable cause.",
alac:{ans:"No.",L:"The prosecutor's determination of probable cause for filing does not bind the court's determination for the issuance of a warrant of arrest.",app:"The records and the documents remained subject to the court's personal evaluation.",C:"The court must make its own determination."}
},
{
id:"s3", topic:"environment", diff:"medium", tags:["writ of kalikasan","respondents"],
stem:"Owners of [municipal employees] discovered that a private power plant was emitting ash that affected their houses, and the affected area spans three municipalities in two provinces. The municipal employees sued the private corporation, the Department of Environment and Natural Resources, and the local government.",
ask:"Who may be the respondent in a petition for a writ of kalikasan?",
opts:[
"Only the national agency and its officials.",
"Only private corporations.",
"Any private corporation, the Department of Environment and Natural Resources, and the local government unit concerned — the writ may be issued against any government agency or private entity violating environmental laws.",
"Only the party whose activity caused the degradation, not the regulator."],
ans:2,
whyRight:"The writ of kalikasan may be filed against any government agency or private entity whose unlawful act or omission violates or threatens to violate environmental laws. That includes the regulator (DENR) and the LGU — from the moment there is an alleged violation, they are proper respondents.",
verb:"“Any private entity, instrumentality or any government agency, including a local government unit, may be a respondent in a petition for a writ of kalikasan.”",
whyWrong:["Wrong. Private entities are the most common respondents.",
"Wrong. Government agencies are equally covered.",
"Wrong. The regulator may be liable for failing to enforce the law."],
aid:"<b>“KALIKASAN = ANYONE PWEDE: PRIVATE, DENR, LGU.”}</b> Pag may pumapabaya, kasama.",
alac:{ans:"All of them may be respondents.",L:"A writ of kalikasan may issue against any government agency, including a local government unit, or private entity violating or threatening to violate environmental laws.",app:"The complaint alleged emissions affecting three municipalities across two provinces — satisfying the threshold — and implicated private and government respondents alike.",C:"All named respondents may be proceeded against."}
},
{
id:"s4", topic:"environment", diff:"medium", tags:["continuing mandamus","MMDA"],
stem:"After finding that an agency and several local governments had neglected the rehabilitation of a bay, the Court rendered judgment against them. Years later, a progress report showed incremental compliance and periodic improvements.",
ask:"May the Court issue an order requiring periodic reporting and continued action?",
opts:[
"No, because once a judgment is final, the Court cannot require continuing undertakings.",
"No, because such an order amounts to judicial legislation.",
"Yes, because in appropriate environmental cases the Court may issue a continuing mandamus — to enforce the judgment and ensure compliance, requiring periodic reports until the judgment is fully implemented.",
"Only if the legislature enacts a law authorizing it."],
ans:2,
whyRight:"MMDA v. Concerned Residents of Manila Bay: a continuing mandamus is a writ directing a party to perform an act or series of acts, requiring periodic reporting to the court until the judgment is fully implemented. It is not judicial legislation — it enforces the court's own judgment and statutory duties.",
verb:"“A continuing mandamus is an extraordinary writ directed at agencies to perform an act or series of acts to enforce the judgment, requiring periodic reports until full compliance.”",
whyWrong:["Wrong. The whole point of continuing mandamus is post-judgment supervision.",
"Wrong. It enforces the law, it does not create it.",
"Wrong. The writ's basis is constitutional and procedural."],
aid:"<b>“CONTINUING = HINDI ONE AND DONE.”}</b> Enforcement lang 'to, hindi legislation.",
alac:{ans:"Yes.",L:"A continuing mandamus may be issued in environmental cases, directing the responsible agencies to perform a series of acts and to report periodically until the judgment is implemented.",app:"The initial judgment found neglect of a statutory duty, and compliance remained incomplete.",C:"The Court may issue a continuing mandamus."}
},
{
id:"s5", topic:"inherent", diff:"hard", tags:["PHDO","prosecutor"],
stem:"A prosecutor filed a motion for a precautionary hold departure order against a respondent charged with an offense punishable by eight years, but the court declined, holding that the requisites were not met and that the prosecutor's pending preliminary investigation would be disturbed.",
ask:"Was the court correct to insist on the requisites before issuing a PHDO?",
opts:[
"No, because the court must issue the order as a matter of course once the prosecutor asks for it.",
"Yes, because the requisites must be present — probable cause for the offense, a charge punishable by six years or more, and the prosecutor's application — and the order does not pre-empt the ongoing preliminary investigation because the court retains its own duty to assess probable cause.",
"No, because the prosecutor has sole authority over the travel of the respondent.",
"Yes, but the order must instead be issued by the Department of Justice."],
ans:1,
whyRight:"The PHDO safeguards: it is issued by a court, upon probable cause for the offense, where the penalty is at least six years (or lower if the evidence shows flight), on application by the prosecution. It does not pre-empt the prosecutor's probable-cause determination for the preliminary investigation. A person subject to a PHDO may seek permission to travel by posting cash bail.",
verb:"“There are safeguards which were further established — the primary safeguard is that the application should be filed with the court and it should show probable cause.”",
whyWrong:["Wrong. The court must itself ascertain the requisites.",
"Wrong. Travel restraint orders are court-issued, not prosecutor-issued.",
"Wrong. The Department of Justice has no power to issue such orders."],
aid:"<b>“PHDO = COURT + 6 YEARS + PROBABLE CAUSE.”}</b>",
alac:{ans:"The court was correct.",L:"A precautionary hold departure order requires a court issuance, based on probable cause, on application by the prosecution, for a charge punishable by at least six years.",app:"The court found the requisites unsatisfied on the record before it.",C:"The motion was properly denied without prejudice."}
}
);
