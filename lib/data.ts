// SAMPLE DATA ONLY. Not real recruitment announcements.
const rows = [
 ["ssc-cgl","Combined Graduate Level","Staff Selection Commission","SSC","Central","All India","Graduate",12000,"2026-12-10","2027-01-09"],
 ["upsc-cse","Civil Services Examination","Union Public Service Commission","UPSC","Central","All India","Graduate",950,"2027-01-13","2027-02-02"],
 ["rrb-je","Junior Engineer","Railway Recruitment Board","Railways","Central","All India","Diploma",2500,"2026-12-01","2026-12-31"],
 ["ibps-po","Probationary Officer","IBPS","Banking","Central","All India","Graduate",4400,"2026-11-01","2026-11-28"],
 ["army-tes","Technical Entry Scheme","Indian Army","Defence","Central","All India","12th Pass",90,"2026-12-15","2027-01-14"],
 ["ts-police","Police Constable","Telangana Police Recruitment Board","Police","State","Telangana","12th Pass",9000,"2026-12-05","2027-01-05"],
 ["up-teacher","Assistant Teacher","UP Education Selection Commission","Teaching","State","Uttar Pradesh","Graduate",7600,"2026-12-20","2027-01-19"],
 ["kl-clerk","Lower Division Clerk","Kerala Public Service Commission","State PSC","State","Kerala","10th Pass",640,"2026-12-12","2027-01-15"],
 ["dl-nurse","Staff Nurse","Delhi Health Department","Medical","State","Delhi","Diploma",1100,"2026-12-18","2027-01-17"],
] as const;
const base = rows.map(([slug,title,org,category,level,state,qualification,vacancies,opens,closes]) =>
  ({slug,title,org,category,level,state,qualification,vacancies,opens,closes,updated:"2026-12-26",type: slug === "army-tes" ? "Training entry" : slug === "dl-nurse" ? "Contract" : "Permanent",url:"https://example.gov.in/"+slug}));
export type Job = { slug:string; title:string; org:string; category:string; level:string; state:string; qualification:string; type:string; vacancies:number; opens:string; closes:string; updated:string; url:string; applyUrl:string; age:string; fee:string; pay:string; selection:string; exam:string; syllabus:string; sample:boolean };
export const status = (j: Job) => {
  const today = new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});
  return today < j.opens ? "Upcoming" : today > j.closes ? "Closed" : "Open";
};
export const date = (d: string) => new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
export const states = "Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chhattisgarh,Goa,Gujarat,Haryana,Himachal Pradesh,Jharkhand,Karnataka,Kerala,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal,Andaman and Nicobar Islands,Chandigarh,Dadra and Nagar Haveli and Daman and Diu,Delhi,Jammu and Kashmir,Ladakh,Lakshadweep,Puducherry".split(",");
export const categories = ["Banking","Railways","Defence","Police","Teaching","Engineering","Medical","PSU","UPSC","SSC","Research","10th Pass","12th Pass","Graduate","Diploma"];
type Notice = [exam:string, org:string, date:string, note:string];
export const notices: Record<string,{title:string;label:string;action:string;items:Notice[]}> = {
 "admit-cards":{title:"Admit cards",label:"Released",action:"Download admit card",items:[["CHSL Tier II","SSC","2026-12-24","Exam on 8 Jan 2027"],["NTPC Stage I","RRB","2026-12-22","Exam on 5 Jan 2027"]]},
 results:{title:"Results",label:"Published",action:"Download result",items:[["Clerk Mains","IBPS","2026-12-23","Sample result"],["Group II Services","TGPSC","2026-12-19","Sample result"]]},
 "answer-keys":{title:"Answer keys",label:"Published",action:"Download answer key",items:[["GD Constable","SSC","2026-12-21","Provisional. Exam on 12 Dec 2026"],["CTET","CBSE","2026-12-18","Final. Exam on 29 Nov 2026"]]},
 exams:{title:"Upcoming examinations",label:"Exam date",action:"View details",items:[["CDS I (Defence)","UPSC","2027-04-11","Applications open"],["Sub Inspector (Police)","State Police Board","2027-02-21","Applications closed"]]},
};
export const info: Record<string,[string,string[]]> = {
 about:["About SunRise",["SunRise is an independent information portal. It is not a government website and has no official endorsement."]],
 faq:["Frequently asked questions",["Is this official? No. Always confirm details in the official notification.","Where are saved jobs kept? Only in this browser."]],
 disclaimer:["Disclaimer",["All listings are sample data for demonstration. Do not act on them."]],
 privacy:["Privacy policy",["Saved jobs, recently viewed jobs, searches and theme stay in your browser. Nothing is sent to a server."]],
 terms:["Terms and conditions",["Information is provided without warranty. Verify it with the recruiting organisation."]],
 "how-to-apply":["How to apply",["Read the full notification and check eligibility.","Register only on the official website.","Upload documents in the stated size and format.","Pay the fee, submit, and keep the acknowledgement."]],
 preparation:["Exam preparation",["Start with the official syllabus and previous papers.","Take timed mock tests and review mistakes weekly."]],
};
// Sample details per job: age, fee, pay, selection, exam, syllabus
const details: Record<string,string[]> = {
 "ssc-cgl":["18 to 32 years","₹100","₹25,500 to ₹1,42,400","Tier I, Tier II, document check","Computer-based, two tiers","Maths, reasoning, English, general awareness"],
 "upsc-cse":["21 to 32 years","₹100","From ₹56,100","Prelims, mains, interview","Two objective prelim papers, nine written mains papers","General studies, aptitude, essay, optional subject"],
 "rrb-je":["18 to 36 years","₹500","From ₹35,400","CBT I, CBT II, documents, medical","Two computer-based stages","Engineering discipline, maths, reasoning, science"],
 "ibps-po":["20 to 30 years","₹850","From ₹48,480","Prelims, mains, interview","Objective and descriptive papers","Reasoning, quantitative aptitude, English, banking awareness"],
 "army-tes":["16.5 to 19.5 years","Nil","Stipend during training, then Level 10","Shortlisting, SSB interview, medical","No written test","SSB psychology, group and interview tasks"],
 "ts-police":["18 to 25 years","₹800","₹24,280 to ₹72,850","Prelim, physical test, final exam","Objective papers and physical events","Arithmetic, reasoning, general studies, Telangana topics"],
 "up-teacher":["21 to 40 years","₹600","₹35,400 to ₹1,12,400","Written exam, documents","Objective paper","Teaching aptitude, subject paper, general knowledge"],
 "kl-clerk":["18 to 36 years","Nil","₹26,500 to ₹60,700","Written exam, documents","Objective paper, 100 marks","General knowledge, maths, English, Malayalam"],
 "dl-nurse":["18 to 30 years","₹100","₹44,900 consolidated (sample)","Written test, documents","Objective paper","Nursing subjects, general awareness, reasoning"],
};
export const sampleJobs: Job[] = base.map(j => { const [age,fee,pay,selection,exam,syllabus] = details[j.slug]; return { ...j, age,fee,pay,selection,exam,syllabus, applyUrl: j.url+"/apply", sample: true }; });
export const updates = ["Sample: RRB JE applications close on 31 Dec 2026","Sample: SSC CHSL Tier II admit cards released","Sample: IBPS Clerk Mains result published"];
