// Direct rule-recall prompts; answers are paraphrases, not quotations.
const TRANSCRIPT_PROMPTS=[
'What due-process requirement applies to contempt based on allegedly false or evasive testimony in Ong?',
'Is a pending court case alone an automatic bar to a legislative inquiry?',
'What is the incompatible-office rule for legislators, and what did Liban distinguish?',
'What is the forbidden-office restriction for legislators?',
'Which appointments require Commission on Appointments confirmation under Sarmiento?',
'What is the character and duration of an ad interim appointment?',
'How does bypass differ from disapproval of an ad interim appointment?',
'What plebiscite requirement governs inclusion in an autonomous region?',
'What are the timing qualifications and competing formulations concerning condonation?',
'What limits constrain an agency’s substantive rule-making power?',
'How did Villanueva distinguish JBC publication from ONAR filing?',
'What is exhaustion of administrative remedies and what are examples of exceptions?',
'What is primary jurisdiction, and how does it affect the order of decision?',
'What are examples of the cardinal requirements of administrative due process?',
'What constitutional qualification governs foreign-owned corporations’ technical or financial assistance agreements for natural resources?',
'How does Funa v. MECO distinguish a private entity’s status from audit of public funds?',
'What is the Montierro qualification concerning prosecution objections to plea bargaining?',
'What referral rule did Maceda apply when a complaint involves judicial administrative supervision?'
];
TRANSCRIPT_Q.forEach((q,i)=>RULES_ONLY.push({topic:q[0],kind:'Rule + qualifications',q:TRANSCRIPT_PROMPTS[i],parts:[['Study paraphrase',q.rule]],source:q[4]+' · class transcript PDF p. '+q[6],url:q.url,paraphrase:true}));
