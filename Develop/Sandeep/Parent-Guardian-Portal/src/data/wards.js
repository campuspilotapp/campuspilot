export const wards = [
  {
    id:'22AD1087', name:'Aditya Raghavan', programme:'B.Tech Artificial Intelligence & Data Science',
    department:'AI & Data Science', year:'Year III · Semester 5', section:'A', batch:'2023–2027',
    advisor:'Dr. Nandini Krishnan', mentor:'Prof. Rohit Menon', credits:'96 / 160', overall:82,
    subjects:[
      {name:'Machine Learning',code:'AD3501',present:37,total:42,faculty:'Dr. Vivek Anand',score:94},
      {name:'Deep Learning',code:'AD3502',present:35,total:40,faculty:'Dr. Priyanka Das',score:91},
      {name:'Big Data Analytics',code:'AD3503',present:30,total:40,faculty:'Prof. Imran Sheikh',score:88},
      {name:'Cloud Computing',code:'AD3504',present:33,total:38,faculty:'Dr. Lavanya Rao',score:85},
      {name:'Probability & Statistics',code:'MA3501',present:29,total:40,faculty:'Dr. Harish Bhat',score:72.5}
    ],
    fees:[
      {name:'Tuition Fee · Sem 5',amount:68000,paid:68000,due:'12 Aug 2026'},
      {name:'Examination Fee · Nov–Dec 2026',amount:3400,paid:0,due:'05 Dec 2026'},
      {name:'Transport Fee · Term 2',amount:9500,paid:0,due:'05 Dec 2026'},
      {name:'Lab & Library Fee',amount:5000,paid:5000,due:'12 Aug 2026'}
    ],
    assignments:[
      {subject:'Machine Learning',title:'Gradient boosting mini-project',due:'28 Nov 2026',status:'Pending'},
      {subject:'Deep Learning',title:'CNN architecture comparison',due:'22 Nov 2026',status:'Overdue'},
      {subject:'Big Data Analytics',title:'Spark word-count lab report',due:'15 Nov 2026',status:'Submitted',feedback:'8/10 · Add cluster configuration details'},
      {subject:'Cloud Computing',title:'Serverless deployment case study',due:'10 Dec 2026',status:'Pending'}
    ],
    route:'Route R-14 · Gandhipuram – Campus', bus:'TN 38 BX 2207',
    pickup:'Race Course Road · 07:10 AM', drop:'Main Gate · 04:45 PM',
    hostel:null, cgpa:8.35, revaluation:'Sem 4 · Data Structures retotalling · Under review', attendanceTrend:[94,91,88,85,82], internalMarks:[[44,42,9],[40,38,8],[36,33,8],[43,45,9],[31,29,6]], scholarship:{name:'Merit Scholarship',type:'Tuition waiver',amount:20000,status:'Approved'}, semesters:[8.1,8.3,8.6,8.4]
  },
  {
    id:'24BC0316', name:'Nisha Raghavan', programme:'B.Com (Honours)',
    department:'Commerce', year:'Year II · Semester 3', section:'B', batch:'2024–2027',
    advisor:'Dr. Shalini Iyer', mentor:'Prof. Karan Pillai', credits:'44 / 140', overall:87.6,
    subjects:[
      {name:'Financial Accounting',code:'BC3101',present:33,total:36,faculty:'Dr. Meenakshi Rao',score:90},
      {name:'Business Economics',code:'BC3102',present:31,total:36,faculty:'Prof. Sanjay Kapoor',score:89},
      {name:'Corporate Law',code:'BC3103',present:26,total:34,faculty:'Dr. Farhan Ali',score:88},
      {name:'Cost Accounting',code:'BC3104',present:34,total:36,faculty:'Prof. Deepa Nair',score:88},
      {name:'Business Statistics',code:'BC3105',present:32,total:36,faculty:'Dr. Tarun Bose',score:87.6}
    ],
    fees:[
      {name:'Tuition Fee · Sem 3',amount:32000,paid:16000,due:'10 Dec 2026'},
      {name:'Hostel & Mess · Term 2',amount:38000,paid:38000,due:'20 Aug 2026'},
      {name:'Examination Fee · Nov–Dec 2026',amount:2600,paid:0,due:'05 Dec 2026'}
    ],
    assignments:[
      {subject:'Financial Accounting',title:'Trial balance exercise',due:'27 Nov 2026',status:'Pending'},
      {subject:'Business Economics',title:'Demand elasticity note',due:'18 Nov 2026',status:'Submitted',feedback:'9/10 · Excellent examples'},
      {subject:'Corporate Law',title:'Case brief · Salomon v Salomon',due:'02 Dec 2026',status:'Pending'},
      {subject:'Cost Accounting',title:'Process costing numericals',due:'12 Nov 2026',status:'Submitted',feedback:'8/10 · Recheck overhead allocation'}
    ],
    route:null,bus:null,pickup:null,drop:null,
    hostel:{building:'Sarojini Women’s Hostel · Block B',room:'B-214 · Double sharing',warden:'Mrs. Revathi N.',mess:'Veg mess · Breakfast 07:30 · Lunch 12:45 · Dinner 19:30'},
    cgpa:8.75,revaluation:'No revaluation requests',attendanceTrend:[90,89,88,88,87.6],internalMarks:[[44,42,9],[40,43,9],[37,35,8],[48,47,10],[41,44,9]],scholarship:{name:'Merit-cum-Means Scholarship',type:'Tuition concession',amount:12000,status:'Credited'},semesters:[8.6,8.9]
  }
];
