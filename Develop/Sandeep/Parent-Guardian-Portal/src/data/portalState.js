import {wards} from './wards';

export const initialMeetings = [
  {id:'MT-118',ward:1,with:'Dr. Shalini Iyer · Class Advisor',date:'2026-11-28',time:'11:30 AM',mode:'In person',purpose:'Internal assessment review',status:'Confirmed',location:'Commerce Block · Room 105'}
];

export const initialAlerts = [
  {id:'AL-1',category:'Attendance',title:'Probability & Statistics attendance is 72.5%, below the 75% minimum',ward:0,time:'2 h ago',read:false,to:'/attendance'},
  {id:'AL-2',category:'Fees',title:'Examination and transport fees are due on 05 Dec',ward:0,time:'Today',read:false,to:'/fees'},
  {id:'AL-3',category:'Exams',title:'CIA III timetable published',ward:0,time:'Yesterday',read:false,to:'/examinations'},
  {id:'AL-4',category:'Academics',title:'Assignment overdue · Deep Learning CNN comparison',ward:0,time:'Yesterday',read:false,to:'/academics'},
  {id:'AL-5',category:'Notices',title:'Parent–Teacher Meeting circular needs acknowledgement',ward:0,time:'21 Nov',read:false,to:'/notices'},
  {id:'AL-6',category:'Fees',title:'Payment of ₹16,000 received · Receipt generated',ward:1,time:'12 Aug',read:true,to:'/fees'},
  {id:'AL-7',category:'Services',title:'Route R-14 pickup moves 10 minutes earlier',ward:0,time:'18 Nov',read:true,to:'/services'}
];

export const initialConsents = [
  {ward:0,title:'Industrial visit · Ashok Leyland, Hosur',description:'Thu 10 Dec · 7:30 AM – 5:00 PM',date:'2026-12-10',status:'Pending'},
  {ward:0,title:'NSS blood donation camp',description:'Wed 16 Dec · Campus health centre',date:'2026-12-16',status:'Pending'},
  {ward:1,title:'Annual Day 2026 · Group dance',description:'Rehearsals 4:30–6:00 PM from 01 Dec',date:'2026-12-18',status:'Pending'},
  {ward:0,title:'Internship orientation · Zoho Corporation',description:'Held 12 Oct',status:'Consented'}
];

export const initialAlertPreferences = [
  'Attendance & absence','Academic performance','Fees & payments','Examinations','Notices & circulars','Emergency'
].map((name,i)=>({name,app:true,email:i<3||i===5,sms:i===2||i===5,whatsapp:i===2||i===5}));

export const initialGuardianProfile = {
  name:'Mr. Arvind Raghavan',relationship:'Father',mobile:'+91 98430 22817',email:'arvind.raghavan@mail.in'
};

export const initialTransactions = wards.flatMap((ward,wardIndex)=>ward.fees
  .filter(fee=>fee.paid>0)
  .map((fee,index)=>({ward:wardIndex,id:`TXN${ward.id.slice(-4)}0${index}`,date:fee.due,description:fee.name,method:'UPI',amount:fee.paid,status:'Success'})));

export const meetingSlots = ['10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM'];
export const bookedMeetingSlots = ['10:00 AM','11:00 AM','11:30 AM','12:30 PM'];
export const meetingHistory = [
  {date:'12 Sep',title:'Internal assessment review',followUp:'Weekly practice sheet recommended'}
];
export const mentorUpdates = [
  {title:'Remedial sessions run Thursdays, 4:30 PM',subtitle:'Academic support · 20 Nov'},
  {title:'Weekly study-plan check-ins recommended',subtitle:'Mentor recommendation · 14 Nov'},
  {title:'Peer tutoring programme referral',subtitle:'Student support · 02 Nov'}
];
export const attendanceLogDates = ['24 Nov','23 Nov','21 Nov','20 Nov','19 Nov','18 Nov','17 Nov','16 Nov'];
export const attendanceCorrections = [
  {id:'ATC-0412',date:'14 Nov 2026',raisedBy:'Student',status:'Under review'}
];
export const examinationDates = ['2026-12-03','2026-12-05','2026-12-07','2026-12-09','2026-12-11'];
export const academicCalendarDates = [
  {date:'2026-12-18',title:'Annual Day · 5:30 PM, Main Auditorium',type:'Event',to:'/notices'},
  {date:'2027-01-19',title:'End-semester examinations begin',type:'Exam',to:'/examinations'}
];
export const timetableDays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export const timetablePeriods = ['09:00 – 09:50','09:50 – 10:40','10:55 – 11:45','11:45 – 12:35','01:30 – 02:20','02:20 – 03:10'];
export const timetableSubstitution = 'Wednesday 25 Nov, Period 3: substitute faculty Dr. N. Rajan will take this class.';
export const paymentMethods = ['UPI','Debit / Credit card','Net banking'];
export const activeSession = {device:'Chrome on Windows',location:'Coimbatore, India',status:'Current session'};
export const referenceDate = '2026-11-24';
export const meetingDate = '2026-11-28';
export const meetingDateLabel = 'Sat 28 Nov';
export const academicWeekLabel = 'Week of 23 Nov 2026';
export const defaultLeaveDate = '2026-11-30';
export const defaultMentorDate = '2026-11-27';
export const initialMentorAppointments = [
  {id:'MNT-118',topic:'Academic support plan',date:'27 Nov · 4:00 PM',status:'Approved'}
];
