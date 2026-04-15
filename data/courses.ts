import { Course } from '../types';

export const YEAR_1_COMMON: Course[] = [
  // Semester 1 Standard
  { id: 'y1s1-bus1370', code: 'BUS 1370', name: 'Principles of Management', credits: 3, year: 1, semester: 1, variant: 'common' },
  { id: 'y1s1-dsc1370', code: 'DSC 1370', name: 'Business Mathematics', credits: 3, year: 1, semester: 1, variant: 'common' },
  { id: 'y1s1-itc1370', code: 'ITC 1370', name: 'Information Technology for Business', credits: 3, year: 1, semester: 1, variant: 'common' },
  { id: 'y1s1-bcc1370', code: 'BCC 1370', name: 'Business Communication I', credits: 3, year: 1, semester: 1, variant: 'common' },
  
  // S1 Variants
  { id: 'y1s1-pub1270', code: 'PUB 1270', name: 'Socio Political Environment', credits: 2, year: 1, semester: 1, variant: 'common' },
  { id: 'y1s1-law1270', code: 'LAW 1270', name: 'Legal Environment', credits: 2, year: 1, semester: 1, variant: 'common' },
  { id: 'y1s1-pub1370', code: 'PUB 1370', name: 'Political Science', credits: 3, year: 1, semester: 1, variant: 'pub' },
  { id: 'y1s1-com1170', code: 'COM 1170', name: 'Introduction to Commerce', credits: 1, year: 1, semester: 1, variant: 'com' },

  // Semester 2 Standard
  { id: 'y1s2-hrm1370', code: 'HRM 1370', name: 'Human Resource Management', credits: 3, year: 1, semester: 2, variant: 'common' },
  { id: 'y1s2-dsc1371', code: 'DSC 1371', name: 'Business Statistics', credits: 3, year: 1, semester: 2, variant: 'common' },
  { id: 'y1s2-bcc1371', code: 'BCC 1371', name: 'Business Communication II', credits: 3, year: 1, semester: 2, variant: 'common' },
  
  // S2 Variants
  { id: 'y1s2-bec1370', code: 'BEC 1370', name: 'Microeconomics', credits: 3, year: 1, semester: 2, variant: 'common' },
  { id: 'y1s2-acc1370', code: 'ACC 1370', name: 'Financial Accounting and Reporting', credits: 3, year: 1, semester: 2, variant: 'common' },
  { id: 'y1s2-com1371', code: 'COM 1371', name: 'Microeconomics for Commerce', credits: 3, year: 1, semester: 2, variant: 'com' },
  { id: 'y1s2-com1372', code: 'COM 1372', name: 'Financial Accounting for Commerce', credits: 3, year: 1, semester: 2, variant: 'com' },
  { id: 'y1s2-emv1170', code: 'EMV 1170', name: 'Real Estate Seminar', credits: 1, year: 1, semester: 2, variant: 'emv' },
  { id: 'y1s2-itc1171', code: 'ITC 1171', name: 'BIS Seminar', credits: 1, year: 1, semester: 2, variant: 'itc' },
];

export const DEPT_SPECIFIC: Record<string, Course[]> = {
  'acc': [
    { id: 'acc21-2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'acc21-2371', code: 'ACC 2371', name: 'Accounting Information Systems and ERP Applications', credits: 3, year: 2, semester: 1 },
    { id: 'acc21-2272', code: 'ACC 2272', name: 'Personal and Professional Development (S1)', credits: 0, year: 2, semester: 1 },
    { id: 'acc21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'acc21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'acc21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'acc21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'acc22-2373', code: 'ACC 2373', name: 'Advanced Financial Accounting and Reporting', credits: 3, year: 2, semester: 2 },
    { id: 'acc22-2374', code: 'ACC 2374', name: 'Computerized Accounting', credits: 3, year: 2, semester: 2 },
    { id: 'acc22-2272', code: 'ACC 2272', name: 'Personal and Professional Development (S2)', credits: 2, year: 2, semester: 2 },
    { id: 'acc22-bus2371', code: 'BUS 2371', name: 'Organizational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'acc22-fin2372', code: 'FIN 2372', name: 'Advanced Corporate Finance', credits: 3, year: 2, semester: 2 },
    { id: 'acc22-law2372', code: 'LAW 2372', name: 'Business and Corporate Law', credits: 3, year: 2, semester: 2 },
    { id: 'acc31-3270', code: 'ACC 3270', name: 'Accounting and Financial Modeling', credits: 2, year: 3, semester: 1 },
    { id: 'acc31-3371', code: 'ACC 3371', name: 'Advanced Management Accounting', credits: 3, year: 3, semester: 1 },
    { id: 'acc31-3372', code: 'ACC 3372', name: 'Auditing and Assurance Services', credits: 3, year: 3, semester: 1 },
    { id: 'acc31-3373', code: 'ACC 3373', name: 'Corporate Reporting', credits: 3, year: 3, semester: 1 },
    { id: 'acc31-3374', code: 'ACC 3374', name: 'Taxation', credits: 3, year: 3, semester: 1 },
    { id: 'acc31-3475', code: 'ACC 3475', name: 'Internship in Accounting and Finance I (S1)', credits: 0, year: 3, semester: 1 },
    { id: 'acc32-3376', code: 'ACC 3376', name: 'Artificial Intelligence and Data Analytics in Accounting', credits: 3, year: 3, semester: 2 },
    { id: 'acc32-3377', code: 'ACC 3377', name: 'Corporate Sustainability Accounting', credits: 3, year: 3, semester: 2 },
    { id: 'acc32-3475', code: 'ACC 3475', name: 'Internship in Accounting and Finance I (S2)', credits: 4, year: 3, semester: 2 },
    { id: 'acc32-fin3375', code: 'FIN 3375', name: 'Investment and Portfolio Management', credits: 3, year: 3, semester: 2 },
    { id: 'acc32-elec', code: 'ACC-ELEC-Y3-S2', name: 'Accounting Elective (Y3 S2)', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'ACC 3378', name: 'Forensic Accounting' },
      { code: 'ACC 3379', name: 'Advanced Taxation and Tax Planning' },
      { code: 'FIN 3376', name: 'International Financial Management' },
      { code: 'FIN 3377', name: 'Bank Management' },
      { code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications' },
      { code: 'LAW 3372', name: 'International Trade and Investment Law' },
      { code: 'ENT 3383', name: 'Entrepreneurship and Business Development' }
    ]},
    { id: 'acc41-4370', code: 'ACC 4370', name: 'Governance, Ethics and Risk Management', credits: 3, year: 4, semester: 1 },
    { id: 'acc41-4371', code: 'ACC 4371', name: 'Accounting Theory and Contemporary Issues', credits: 3, year: 4, semester: 1 },
    { id: 'acc41-4372', code: 'ACC 4372', name: 'Research Methodology and Proposal Writing', credits: 3, year: 4, semester: 1 },
    { id: 'acc41-4673', code: 'ACC 4673', name: 'Internship in Accounting and Finance II (S1)', credits: 0, year: 4, semester: 1 },
    { id: 'acc41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'acc42-4374', code: 'ACC 4374', name: 'Strategic Management Accounting', credits: 3, year: 4, semester: 2 },
    { id: 'acc42-4375', code: 'ACC 4375', name: 'Business Analysis and Valuation', credits: 3, year: 4, semester: 2 },
    { id: 'acc42-4673', code: 'ACC 4673', name: 'Internship in Accounting and Finance II (S2)', credits: 6, year: 4, semester: 2 },
    { id: 'acc42-grad-choice', code: 'ACC-GRAD-PATH-V2', name: 'Choice of Graduation Path (Dissertation or Research Report Path)', credits: 6, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'ACC 4677', name: 'Option II: Dissertation', credits: 6 },
      { code: 'ACC 4376 + 4378', name: 'Option I: Research Report + Adv Auditing & Assurance', credits: 6 },
      { code: 'ACC 4376 + 4379', name: 'Option I: Research Report + Public Sector Accounting & Fin', credits: 6 },
      { code: 'ACC 4376 + 4380', name: 'Option I: Research Report + Blockchain in Accounting', credits: 6 },
      { code: 'ACC 4376 + FIN 4378', name: 'Option I: Research Report + Contemporary Issues in Finance', credits: 6 },
      { code: 'ACC 4376 + FIN 4379', name: 'Option I: Research Report + Entrepreneurial Finance', credits: 6 },
      { code: 'ACC 4376 + LAW 4372', name: 'Option I: Research Report + Commercial Administrative Law', credits: 6 },
      { code: 'ACC 4376 + LAW 4373', name: 'Option I: Research Report + ICT Law', credits: 6 },
      { code: 'ACC 4376 + ENT 4378', name: 'Option I: Research Report + Managing Creativity & Innovation', credits: 6 }
    ]}
  ],
  'bus': [
    { id: 'bus21-2370', code: 'BUS 2370', name: 'Managing Personal and Managerial Competencies', credits: 3, year: 2, semester: 1 },
    { id: 'bus21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'bus21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'bus21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'bus21-acc2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'bus21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'bus22-2372', code: 'BUS 2372', name: 'Business in Society', credits: 3, year: 2, semester: 2 },
    { id: 'bus22-2373', code: 'BUS 2373', name: 'Business Psychology', credits: 3, year: 2, semester: 2 },
    { id: 'bus22-ent2374', code: 'ENT 2374', name: 'Entrepreneurship and Business Development', credits: 3, year: 2, semester: 2 },
    { id: 'bus22-law2374', code: 'LAW 2374', name: 'Business Law', credits: 3, year: 2, semester: 2 },
    { id: 'bus22-itc2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'bus31-3370', code: 'BUS 3370', name: 'Organisational Behaviour', credits: 3, year: 3, semester: 1 },
    { id: 'bus31-3371', code: 'BUS 3371', name: 'Business Innovation', credits: 3, year: 3, semester: 1 },
    { id: 'bus31-3372', code: 'BUS 3372', name: 'Managing for Productivity and Quality', credits: 3, year: 3, semester: 1 },
    { id: 'bus31-dsc3370', code: 'DSC 3370', name: 'Operations Research', credits: 3, year: 3, semester: 1 },
    { id: 'bus31-law3370', code: 'LAW 3370', name: 'New Dimensions in Business Law', credits: 3, year: 3, semester: 1 },
    { id: 'bus31-itc3371', code: 'ITC 3371', name: 'Management Information Systems and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'bus32-3373', code: 'BUS 3373', name: 'Business Ethics and Corporate Social Responsibility', credits: 3, year: 3, semester: 2 },
    { id: 'bus32-3374', code: 'BUS 3374', name: 'Contemporary Issues in Management', credits: 3, year: 3, semester: 2 },
    { id: 'bus32-3375', code: 'BUS 3375', name: 'Knowledge Management', credits: 3, year: 3, semester: 2 },
    { id: 'bus32-3376', code: 'BUS 3376', name: 'Leadership and Cross-Cultural Management', credits: 3, year: 3, semester: 2 },
    { id: 'bus32-res-opt', code: 'BUS-RES-OPT', name: 'Research Option', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'BUS 3377', name: 'Research Methodology (Option 01)' },
      { code: 'BUS 3378', name: 'Research Methods in Management (Option 02)' }
    ]},
    { id: 'bus41-core1', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'bus41-core2', code: 'ITC 4380', name: 'Digital Economy and Future of Work', credits: 3, year: 4, semester: 1 },
    { id: 'bus41-research-path', code: 'BUS-PATH-Y4S1', name: 'Graduation Pathway (Option 01 or 02)', credits: 6, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'BUS 4670', name: 'Option 01: Dissertation', credits: 6 },
      { code: 'BUS 4371', name: 'Option 02: Research Project in Management', credits: 3 }
    ]},
    { id: 'bus41-elective', code: 'BUS-ELEC-Y4S1', name: 'Y4 S1 Elective (Required for Option 02)', credits: 3, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'BUS 4372', name: 'Business Management Internship' },
      { code: 'BUS 4373', name: 'Indigenous Approaches to Management' },
      { code: 'BUS 4374', name: 'Sustainability and Environmental Management' },
      { code: 'BUS 4377', name: 'Business Development: Formation and Implementation I' },
      { code: 'BEC 4370', name: 'Development Economics' },
      { code: 'BEC 4374', name: 'Project Management' },
      { code: 'DSC 4370', name: 'Service Management' },
      { code: 'DSC 4376', name: 'Data Analysis for Managers' },
      { code: 'HRM 4374', name: 'Human Resource Development' }
    ]},
    { id: 'bus42-core1', code: 'BUS 4375', name: 'International Business Management', credits: 3, year: 4, semester: 2 },
    { id: 'bus42-core2', code: 'BUS 4376', name: 'Organisational Change and Development', credits: 3, year: 4, semester: 2 },
    { id: 'bus42-intern-opt', code: 'BUS-INTERN-Y4S2', name: 'Internship / Development Option', credits: 6, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'BUS 4671', name: 'Internship in Management (Option 01)', credits: 6 },
      { code: 'BUS 4672', name: 'Business Development: Formation and Implementation II (Option 02)', credits: 6 }
    ]}
  ],
  'bec': [
    { id: 'bec21-2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'bec21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'bec21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'bec21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'bec21-acc2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'bec21-bcc2276', code: 'BCC 2276', name: 'English for Business Economics I (S1)', credits: 0, year: 2, semester: 1 },
    { id: 'bec22-2371', code: 'BEC 2371', name: 'Advanced Economics', credits: 3, year: 2, semester: 2 },
    { id: 'bec22-bus2371', code: 'BUS 2371', name: 'Organisational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'bec22-itc2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'bec22-2372', code: 'BEC 2372', name: 'Mathematical Economics', credits: 3, year: 2, semester: 2 },
    { id: 'bec22-bcc2276', code: 'BCC 2276', name: 'English for Business Economics I (S2)', credits: 2, year: 2, semester: 2 },
    { id: 'bec22-elective', code: 'BEC-ELEC-Y2S2', name: 'Year 2 S2 Elective', credits: 3, year: 2, semester: 2, isElective: true, electiveOptions: [
      { code: 'FIN 2372', name: 'Advanced Corporate Finance' },
      { code: 'DSC 2371', name: 'Supply Chain Management' },
      { code: 'ENT 2375', name: 'Entrepreneurship' }
    ]},
    // Year 3 Semester I (15 Credits Total)
    { id: 'bec31-3370', code: 'BEC 3370', name: 'Managerial Economics', credits: 3, year: 3, semester: 1 },
    { id: 'bec31-3371', code: 'BEC 3371', name: 'Econometrics', credits: 3, year: 3, semester: 1 },
    { id: 'bec31-dsc3370', code: 'DSC 3370', name: 'Operations Research', credits: 3, year: 3, semester: 1 },
    { id: 'bec31-itc3371', code: 'ITC 3371', name: 'MIS and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'bec31-3372', code: 'BEC 3372', name: 'International Economic Relations', credits: 3, year: 3, semester: 1, specialization: 'DS' },
    { id: 'bec31-3373', code: 'BEC 3373', name: 'International Investment and Finance', credits: 3, year: 3, semester: 1, specialization: 'IEB' },
    { id: 'bec31-bnk-elec', code: 'BEC-BNK-ELEC-Y3S1', name: 'Banking Elective', credits: 3, year: 3, semester: 1, specialization: 'BNK', isElective: true, electiveOptions: [
      { code: 'FIN 3371', name: 'Business Valuation Theory and Applications' },
      { code: 'FIN 3372', name: 'Credit and Treasury Management' }
    ]},
    { id: 'bec31-3180', code: 'BEC 3180', name: 'Personal and Professional Development (Annual)', credits: 0, year: 3, semester: 1 },
    { id: 'bec31-bcc3273', code: 'BCC 3273', name: 'English for Business Economics II (Annual)', credits: 0, year: 3, semester: 1 },

    // Year 3 Semester II (18 Credits Total)
    { id: 'bec32-3374', code: 'BEC 3374', name: 'Project Management', credits: 3, year: 3, semester: 2 },
    { id: 'bec32-3375', code: 'BEC 3375', name: 'Monetary Economics', credits: 3, year: 3, semester: 2 },
    { id: 'bec32-3180', code: 'BEC 3180', name: 'Personal and Professional Development', credits: 1, year: 3, semester: 2 },
    { id: 'bec32-bcc3273', code: 'BCC 3273', name: 'English for Business Economics II', credits: 2, year: 3, semester: 2 },
    // BNK Path
    { id: 'bec32-3376', code: 'BEC 3376', name: 'Commercial Banking', credits: 3, year: 3, semester: 2, specialization: 'BNK' },
    { id: 'bec32-3377-bnk', code: 'BEC 3377', name: 'Financial Economics', credits: 3, year: 3, semester: 2, specialization: 'BNK' },
    { id: 'bec32-bnk-elec-pool', code: 'BEC-BNK-ELEC-Y3S2', name: 'BNK Elective', credits: 3, year: 3, semester: 2, specialization: 'BNK', isElective: true, electiveOptions: [
      { code: 'FIN 3375', name: 'Investment and Portfolio Management' },
      { code: 'FIN 3373', name: 'Financial Modelling and Forecasting' },
      { code: 'FIN 3377', name: 'Bank Management' }
    ]},
    // DS Path
    { id: 'bec32-3378', code: 'BEC 3378', name: 'Economics of Innovation', credits: 3, year: 3, semester: 2, specialization: 'DS' },
    { id: 'bec32-3379', code: 'BEC 3379', name: 'Labour Economics', credits: 3, year: 3, semester: 2, specialization: 'DS' },
    { id: 'bec32-ds-elec-pool', code: 'BEC-DS-ELEC-Y3S2', name: 'DS Elective', credits: 3, year: 3, semester: 2, specialization: 'DS', isElective: true, electiveOptions: [
      { code: 'LAW 3374', name: 'Labour Law and Industrial Relations' },
      { code: 'BEC 3377', name: 'Financial Economics' }
    ]},
    // IEB Path
    { id: 'bec32-dsc3380', code: 'DSC 3380', name: 'International Logistic Management', credits: 3, year: 3, semester: 2, specialization: 'IEB' },
    { id: 'bec32-fin3376', code: 'FIN 3376', name: 'International Financial Management', credits: 3, year: 3, semester: 2, specialization: 'IEB' },
    { id: 'bec32-ieb-elec-pool', code: 'BEC-IEB-ELEC-Y3S2', name: 'IEB Elective', credits: 3, year: 3, semester: 2, specialization: 'IEB', isElective: true, electiveOptions: [
      { code: 'BEC 3377', name: 'Financial Economics' },
      { code: 'DSC 3379', name: 'International Procurement and Supply Chain Management' }
    ]},

    // Year 4 Semester I (15 Credits Total)
    { id: 'bec41-4370', code: 'BEC 4370', name: 'Development Economics', credits: 3, year: 4, semester: 1 },
    { id: 'bec41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'bec41-4371', code: 'BEC 4371', name: 'Research Methodology', credits: 3, year: 4, semester: 1 },
    { id: 'bec41-4372', code: 'BEC 4372', name: 'International Trade and Payments', credits: 3, year: 4, semester: 1 },
    { id: 'bec41-bnk-elec', code: 'BEC-BNK-ELEC-Y4S1', name: 'BNK Elective', credits: 3, year: 4, semester: 1, specialization: 'BNK', isElective: true, electiveOptions: [
      { code: 'FIN 4372', name: 'Financial Risk Management' },
      { code: 'FIN 4374', name: 'Insurance and Actuarial Finance' },
      { code: 'BEC 4377', name: 'Industrial Training' }
    ]},
    { id: 'bec41-ds-elec', code: 'BEC-DS-ELEC-Y4S1', name: 'DS Elective', credits: 3, year: 4, semester: 1, specialization: 'DS', isElective: true, electiveOptions: [
      { code: 'BEC 4373', name: 'Environmental Economics' },
      { code: 'BEC 4377', name: 'Industrial Training' }
    ]},
    { id: 'bec41-ieb-elec', code: 'BEC-IEB-ELEC-Y4S1', name: 'IEB Elective', credits: 3, year: 4, semester: 1, specialization: 'IEB', isElective: true, electiveOptions: [
      { code: 'LAW 4370', name: 'International Trade and Investment Law' },
      { code: 'BEC 4377', name: 'Industrial Training' }
    ]},

    // Year 4 Semester II (15 Credits Total)
    { id: 'bec42-4375', code: 'BEC 4375', name: 'Money and Banking', credits: 3, year: 4, semester: 2, specialization: 'BNK' },
    { id: 'bec42-4376-ds', code: 'BEC 4376', name: 'Contemporary Issues in Global Economy', credits: 3, year: 4, semester: 2, specialization: 'DS' },
    { id: 'bec42-4376-ieb', code: 'BEC 4376', name: 'Contemporary Issues in Global Economy', credits: 3, year: 4, semester: 2, specialization: 'IEB' },
    { id: 'bec42-4678', code: 'BEC 4678', name: 'Internship Training', credits: 6, year: 4, semester: 2 },
    { id: 'bec42-4679', code: 'BEC 4679', name: 'Independent Study in Business Economics', credits: 6, year: 4, semester: 2 }
  ],
  'com': [
    { id: 'com21-2370', code: 'COM 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'com21-2371', code: 'COM 2371', name: 'Cost and Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'com21-2372', code: 'COM 2372', name: 'Computerized Accounting Systems', credits: 3, year: 2, semester: 1 },
    { id: 'com21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'com21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'com21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'com22-2373', code: 'COM 2373', name: 'Theory and Practice of Banking', credits: 3, year: 2, semester: 2 },
    { id: 'com22-2374', code: 'COM 2374', name: 'Theory and Practice of Trade', credits: 3, year: 2, semester: 2 },
    { id: 'com22-2375', code: 'COM 2375', name: 'Auditing and Assurance', credits: 3, year: 2, semester: 2 },
    { id: 'com22-bus2371', code: 'BUS 2371', name: 'Organisational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'com22-law2372', code: 'LAW 2372', name: 'Business and Corporate Law', credits: 3, year: 2, semester: 2 },
    { id: 'com22-2176', code: 'COM 2176', name: 'Managerial Skills Development II', credits: 1, year: 2, semester: 2 },
    { id: 'com31-3370', code: 'COM 3370', name: 'International Trade and Economic Relations', credits: 3, year: 3, semester: 1 },
    { id: 'com31-3371', code: 'COM 3371', name: 'Taxation', credits: 3, year: 3, semester: 1 },
    { id: 'com31-3372', code: 'COM 3372', name: 'Management Science', credits: 3, year: 3, semester: 1 },
    { id: 'com31-itc3371', code: 'ITC 3371', name: 'MIS and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'com31-elec', code: 'COM-ELEC-Y3S1', name: 'Y3 S1 Elective', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'COM 3373', name: 'Sustainable Commerce' },
      { code: 'DSC 3374', name: 'Service Management' },
      { code: 'HRM 3371', name: 'Employee Safety and Health Management' },
      { code: 'LAW 3371', name: 'Commercial Administrative Law' }
    ]},
    { id: 'com32-3374', code: 'COM 3374', name: 'Research Methodology', credits: 3, year: 3, semester: 2 },
    { id: 'com32-3375', code: 'COM 3375', name: 'Development Economics', credits: 3, year: 3, semester: 2 },
    { id: 'com32-3376', code: 'COM 3376', name: 'Advanced Financial Accounting and Reporting', credits: 3, year: 3, semester: 2 },
    { id: 'com32-dsc3381', code: 'DSC 3381', name: 'Supply Chain Management', credits: 3, year: 3, semester: 2 },
    { id: 'com32-3177', code: 'COM 3177', name: 'Managerial Skills Development III', credits: 1, year: 3, semester: 2 },
    { id: 'com32-elec', code: 'COM-ELEC-Y3S2', name: 'Y3 S2 Elective', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'DSC 3376', name: 'Logistics and Transportation Management' },
      { code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications' },
      { code: 'MAR 3386', name: 'Hospitality and Tourism Marketing' },
      { code: 'MAR 3388', name: 'International Marketing' }
    ]},
    { id: 'com41-4370', code: 'COM 4370', name: 'International Accounting', credits: 3, year: 4, semester: 1 },
    { id: 'com41-4371', code: 'COM 4371', name: 'Financing of International Trade', credits: 3, year: 4, semester: 1 },
    { id: 'com41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'com41-law4370', code: 'LAW 4370', name: 'International Trade and Investment Law', credits: 3, year: 4, semester: 1 },
    { id: 'com41-intern-s1', code: 'COM 4672', name: 'Internship (Part I)', credits: 0, year: 4, semester: 1 },
    { id: 'com41-diss-s1', code: 'COM 4673', name: 'Dissertation (Part I)', credits: 0, year: 4, semester: 1 },
    { id: 'com41-elec', code: 'COM-ELEC-Y4S1', name: 'Y4 S1 Elective', credits: 3, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'COM 4374', name: 'Financial Investigation & Forensic Accounting' },
      { code: 'COM 4375', name: 'Project Management' },
      { code: 'FIN 4374', name: 'Insurance and Actuarial Finance' },
      { code: 'MAR 4375', name: 'Entrepreneurial Marketing and Marketing Innovations' }
    ]},
    { id: 'com42-diss-s2', code: 'COM 4673', name: 'Dissertation (Part II)', credits: 6, year: 4, semester: 2 },
    { id: 'com42-professional-path', code: 'COM-PATH-V2', name: 'Professional Training Selection (12 Credits Semester Total)', credits: 6, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'COM 4672', name: 'Option 1: Internship (Part II)', credits: 6 },
      { code: 'COM 4376 + HRM 4375', name: 'Option 2: Non-Internship Path (Contemporary Issues + Personal Quality Dev)', credits: 6 }
    ]}
  ],
  'dsc': [
    { id: 'dsc21-2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'dsc21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'dsc21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'dsc21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'dsc21-acc2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'dsc21-bcc2270', code: 'BCC 2270', name: 'Practical Communication for Operations Management', credits: 2, year: 2, semester: 1 },
    { id: 'dsc22-2371', code: 'DSC 2371', name: 'Supply Chain Management', credits: 3, year: 2, semester: 2 },
    { id: 'dsc22-2372', code: 'DSC 2372', name: 'Technology Management', credits: 3, year: 2, semester: 2 },
    { id: 'dsc22-itc2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'dsc22-ent2375', code: 'ENT 2375', name: 'Entrepreneurship', credits: 3, year: 2, semester: 2 },
    { id: 'dsc22-bus2371', code: 'BUS 2371', name: 'Organizational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'dsc22-bcc2175', code: 'BCC 2175', name: 'Effective Writing for Academic Purposes', credits: 1, year: 2, semester: 2 },
    { id: 'dsc31-3370', code: 'DSC 3370', name: 'Operations Research', credits: 3, year: 3, semester: 1 },
    { id: 'dsc31-3371', code: 'DSC 3371', name: 'Data Analysis for Managers', credits: 3, year: 3, semester: 1 },
    { id: 'dsc31-3372', code: 'DSC 3372', name: 'Quality Management', credits: 3, year: 3, semester: 1 },
    { id: 'dsc31-bec3370', code: 'BEC 3370', name: 'Managerial Economics', credits: 3, year: 3, semester: 1 },
    { id: 'dsc31-itc3371', code: 'ITC 3371', name: 'MIS and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'dsc31-elec', code: 'DSC-ELEC-Y3S1', name: 'Y3 S1 Elective', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'DSC 3373', name: 'Project Management' },
      { code: 'HRM 3371', name: 'Employee Safety and Health Management' }
    ]},
    { id: 'dsc32-3375', code: 'DSC 3375', name: 'Research Methodology for Operations Management', credits: 3, year: 3, semester: 2 },
    { id: 'dsc32-3376', code: 'DSC 3376', name: 'Logistics and Transportation Management', credits: 3, year: 3, semester: 2 },
    { id: 'dsc32-3377', code: 'DSC 3377', name: 'Advanced Operations Research', credits: 3, year: 3, semester: 2 },
    { id: 'dsc32-3378', code: 'DSC 3378', name: 'Operations System Design and Management', credits: 3, year: 3, semester: 2 },
    { id: 'dsc32-bus3379', code: 'BUS 3379', name: 'International Business Management', credits: 3, year: 3, semester: 2 },
    { id: 'dsc32-itc3377', code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications', credits: 3, year: 3, semester: 2 },
    { id: 'dsc41-4370', code: 'DSC 4370', name: 'Service Management', credits: 3, year: 4, semester: 1 },
    { id: 'dsc41-4371', code: 'DSC 4371', name: 'Operation Planning and Control', credits: 3, year: 4, semester: 1 },
    { id: 'dsc41-4272', code: 'DSC 4272', name: 'Personality and Skill Development', credits: 2, year: 4, semester: 1 },
    { id: 'dsc41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'dsc41-elec', code: 'DSC-ELEC-Y4S1', name: 'Y4 S1 Elective', credits: 1, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'DSC 4173', name: 'Business Forecasting', credits: 1 },
      { code: 'DSC 4174', name: 'Business Intelligence Management', credits: 1 },
      { code: 'DSC 4175', name: 'Data Analysis Methods in Research', credits: 1 }
    ]},
    { id: 'dsc42-choice-1', code: 'DSC-Y4S2-P1', name: 'Graduation Path Choice (Module 1)', credits: 6, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'DSC 4677', name: 'Option 1: Research Study in Operations Management', credits: 6 },
      { code: 'DSC 4678', name: 'Option 2: Research Project in Operations Management', credits: 6 }
    ]},
    { id: 'dsc42-choice-2', code: 'DSC-Y4S2-P2', name: 'Graduation Path Choice (Module 2)', credits: 6, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'DSC 4679', name: 'Option 2: Internship', credits: 6 },
      { code: 'DSC-ELEC', name: 'Option 1: Elective Requirements', credits: 6 }
    ]}
  ],
  'ent': [
    // Year 1 S1: 16 credits
    { id: 'ent11-bus1370', code: 'BUS 1370', name: 'Principles of Management', credits: 3, year: 1, semester: 1 },
    { id: 'ent11-dsc1370', code: 'DSC 1370', name: 'Business Mathematics', credits: 3, year: 1, semester: 1 },
    { id: 'ent11-itc1370', code: 'ITC 1370', name: 'Information Technology for Business', credits: 3, year: 1, semester: 1 },
    { id: 'ent11-pub1270', code: 'PUB 1270', name: 'Socio Political Environment', credits: 2, year: 1, semester: 1 },
    { id: 'ent11-law1270', code: 'LAW 1270', name: 'Legal Environment', credits: 2, year: 1, semester: 1 },
    { id: 'ent11-bcc1370', code: 'BCC 1370', name: 'Business Communication I', credits: 3, year: 1, semester: 1 },

    // Year 1 S2: 15 credits
    { id: 'ent12-hrm1370', code: 'HRM 1370', name: 'Human Resource Management', credits: 3, year: 1, semester: 2 },
    { id: 'ent12-dsc1371', code: 'DSC 1371', name: 'Business Statistics', credits: 3, year: 1, semester: 2 },
    { id: 'ent12-bec1370', code: 'BEC 1370', name: 'Microeconomics', credits: 3, year: 1, semester: 2 },
    { id: 'ent12-acc1370', code: 'ACC 1370', name: 'Financial Accounting and Reporting', credits: 3, year: 1, semester: 2 },
    { id: 'ent12-bcc1371', code: 'BCC 1371', name: 'Business Communication II', credits: 3, year: 1, semester: 2 },

    // Year 2 Semester I (20 Credits Total)
    { id: 'ent21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'ent21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'ent21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'ent21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'ent21-2370', code: 'ENT 2370', name: 'Entrepreneurship and SMEs', credits: 3, year: 2, semester: 1 },
    { id: 'ent21-acc2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'ent21-bcc2272', code: 'BCC 2272', name: 'Effective Communication for Entrepreneurs', credits: 2, year: 2, semester: 1 },
    
    // Year 2 Semester II (18 Credits Total)
    { id: 'ent22-2371', code: 'ENT 2371', name: 'Managing Creativity and Innovation', credits: 3, year: 2, semester: 2 },
    { id: 'ent22-2372', code: 'ENT 2372', name: 'New Venture Creation', credits: 3, year: 2, semester: 2 },
    { id: 'ent22-2373', code: 'ENT 2373', name: 'Intelligence and Belief Management', credits: 3, year: 2, semester: 2 },
    { id: 'ent22-bus2371', code: 'BUS 2371', name: 'Organizational Behavior', credits: 3, year: 2, semester: 2 },
    { id: 'ent22-law2376', code: 'LAW 2376', name: 'Legal Aspects of Entrepreneurship', credits: 3, year: 2, semester: 2 },
    // Option 01
    { id: 'ent22-itc2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2, specialization: 'BUS ENT' },
    // Option 02
    { id: 'ent22-ent2376', code: 'ENT 2376', name: 'Corporate Entrepreneurship', credits: 3, year: 2, semester: 2, specialization: 'COR ENT' },

    // Year 3 Semester I (18 Credits Total)
    { id: 'ent31-3370', code: 'ENT 3370', name: 'Fundamentals in Business Planning', credits: 3, year: 3, semester: 1 },
    { id: 'ent31-dsc3371', code: 'DSC 3371', name: 'Data Analysis for Managers', credits: 3, year: 3, semester: 1 },
    { id: 'ent31-itc3371', code: 'ITC 3371', name: 'MIS and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'ent31-bec3370', code: 'BEC 3370', name: 'Managerial Economics', credits: 3, year: 3, semester: 1 },
    // Option 1
    { id: 'ent31-opt1-p1', code: 'ENT 3371', name: 'Professional Skills Development I', credits: 3, year: 3, semester: 1, specialization: 'BUS ENT' },
    { id: 'ent31-opt1-p2', code: 'ENT 3373', name: 'Business Development Seminars I', credits: 3, year: 3, semester: 1, specialization: 'BUS ENT' },
    // Option 2 (Choose 2)
    { id: 'ent31-opt2-s1', code: 'ENT-Y3S1-OPT2-P1', name: 'Option 02 Elective Choice 1', credits: 3, year: 3, semester: 1, specialization: 'COR ENT', isElective: true, electiveOptions: [
      { code: 'ENT 3371', name: 'Professional Skills Development I' },
      { code: 'ACC 3372', name: 'Auditing and Assurance Services' },
      { code: 'MAR 3376', name: 'Agriculture and Food Marketing' },
      { code: 'ITC 3374', name: 'Information Technology Project Management' }
    ]},
    { id: 'ent31-opt2-s2', code: 'ENT-Y3S1-OPT2-P2', name: 'Option 02 Elective Choice 2', credits: 3, year: 3, semester: 1, specialization: 'COR ENT', isElective: true, electiveOptions: [
      { code: 'ENT 3371', name: 'Professional Skills Development I' },
      { code: 'ACC 3372', name: 'Auditing and Assurance Services' },
      { code: 'MAR 3376', name: 'Agriculture and Food Marketing' },
      { code: 'ITC 3374', name: 'Information Technology Project Management' }
    ]},

    // Year 3 Semester II (18 Credits Total)
    { id: 'ent32-3375', code: 'ENT 3375', name: 'Managing Entrepreneurial Growth', credits: 3, year: 3, semester: 2 },
    { id: 'ent32-3377', code: 'ENT 3377', name: 'Research Methodology', credits: 3, year: 3, semester: 2 },
    { id: 'ent32-3378', code: 'ENT 3378', name: 'Global Business Management', credits: 3, year: 3, semester: 2 },
    { id: 'ent32-bcc3372', code: 'BCC 3372', name: 'Academic Writing', credits: 3, year: 3, semester: 2 },
    // Option 1
    { id: 'ent32-opt1-p1', code: 'ENT 3374', name: 'Business Plan Development', credits: 3, year: 3, semester: 2, specialization: 'BUS ENT' },
    { id: 'ent32-opt1-p2', code: 'ENT 3382', name: 'Business Development Seminars II', credits: 3, year: 3, semester: 2, specialization: 'BUS ENT' },
    // Option 2 (Choose 2)
    { id: 'ent32-opt2-s1', code: 'ENT-Y3S2-OPT2-P1', name: 'Option 02 Elective Choice 1', credits: 3, year: 3, semester: 2, specialization: 'COR ENT', isElective: true, electiveOptions: [
      { code: 'DSC 3381', name: 'Supply Chain Management' },
      { code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications' },
      { code: 'ACC 3381', name: 'Taxation' },
      { code: 'ACC 3377', name: 'Corporate Sustainability Accounting' },
      { code: 'BEC 3374', name: 'Project Management' },
      { code: 'FIN 3379', name: 'Entrepreneurial Finance' }
    ]},
    { id: 'ent32-opt2-s2', code: 'ENT-Y3S2-OPT2-P2', name: 'Option 02 Elective Choice 2', credits: 3, year: 3, semester: 2, specialization: 'COR ENT', isElective: true, electiveOptions: [
      { code: 'DSC 3381', name: 'Supply Chain Management' },
      { code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications' },
      { code: 'ACC 3381', name: 'Taxation' },
      { code: 'ACC 3377', name: 'Corporate Sustainability Accounting' },
      { code: 'BEC 3374', name: 'Project Management' },
      { code: 'FIN 3379', name: 'Entrepreneurial Finance' }
    ]},

    // Year 4 Semester I (14 Credits Total)
    { id: 'ent41-4370', code: 'ENT 4370', name: 'Contemporary Issues in Entrepreneurship', credits: 3, year: 4, semester: 1 },
    { id: 'ent41-4271', code: 'ENT 4271', name: 'Research Study I', credits: 2, year: 4, semester: 1 },
    { id: 'ent41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    // Option 1
    { id: 'ent41-opt1-p1', code: 'ENT 4372', name: 'Professional Skills Development II', credits: 3, year: 4, semester: 1, specialization: 'BUS ENT' },
    { id: 'ent41-opt1-p2', code: 'BEC 4370', name: 'Development Economics', credits: 3, year: 4, semester: 1, specialization: 'BUS ENT' },
    // Option 2 (Choose 2)
    { id: 'ent41-opt2-s1', code: 'ENT-Y4S1-OPT2-P1', name: 'Option 02 Elective Choice 1', credits: 3, year: 4, semester: 1, specialization: 'COR ENT', isElective: true, electiveOptions: [
      { code: 'ENT 4372', name: 'Professional Skills Development II' },
      { code: 'ENT 4373', name: 'Sustainable Entrepreneurship' },
      { code: 'BEC 4370', name: 'Development Economics' },
      { code: 'FIN 4375', name: 'Corporate Documentation and Reporting' },
      { code: 'ITC 4373', name: 'Advanced Enterprise Resource Planning Systems' },
      { code: 'ACC 4370', name: 'Governance, Ethics and Risk Management' },
      { code: 'MAR 4376', name: 'Customer Relationship Management' }
    ]},
    { id: 'ent41-opt2-s2', code: 'ENT-Y4S1-OPT2-P2', name: 'Option 02 Elective Choice 2', credits: 3, year: 4, semester: 1, specialization: 'COR ENT', isElective: true, electiveOptions: [
      { code: 'ENT 4372', name: 'Professional Skills Development II' },
      { code: 'ENT 4373', name: 'Sustainable Entrepreneurship' },
      { code: 'BEC 4370', name: 'Development Economics' },
      { code: 'FIN 4375', name: 'Corporate Documentation and Reporting' },
      { code: 'ITC 4373', name: 'Advanced Enterprise Resource Planning Systems' },
      { code: 'ACC 4370', name: 'Governance, Ethics and Risk Management' },
      { code: 'MAR 4376', name: 'Customer Relationship Management' }
    ]},

    // Year 4 Semester II (10 Credits Total)
    { id: 'ent42-4475', code: 'ENT 4475', name: 'Research Study II', credits: 4, year: 4, semester: 2 },
    // Option 1
    { id: 'ent42-4673', code: 'ENT 4673', name: 'Business Start-up and Development Project', credits: 6, year: 4, semester: 2, specialization: 'BUS ENT' },
    // Option 2
    { id: 'ent42-4674', code: 'ENT 4674', name: 'Internship in Entrepreneurship', credits: 6, year: 4, semester: 2, specialization: 'COR ENT' }
  ],
  'emv': [
    // Year 2 Semester I (15 Credits Total)
    { id: 'emv21-2271', code: 'EMV 2271', name: 'Building Construction', credits: 2, year: 2, semester: 1 },
    { id: 'emv21-2283', code: 'EMV 2283', name: 'Property Drawing and Documentation', credits: 2, year: 2, semester: 1 },
    { id: 'emv21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'emv21-2386', code: 'EMV 2386', name: 'Land Economics', credits: 3, year: 2, semester: 1 },
    { id: 'emv21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'emv21-law2270', code: 'LAW 2270', name: 'Law of Contract and Delict', credits: 2, year: 2, semester: 1 },

    // Year 2 Semester II (18 Credits Total)
    { id: 'emv22-2377', code: 'EMV 2377', name: 'Principles of Valuation', credits: 3, year: 2, semester: 2 },
    { id: 'emv22-2379', code: 'EMV 2379', name: 'Geographic Information Systems', credits: 3, year: 2, semester: 2 },
    { id: 'emv22-2280', code: 'EMV 2280', name: 'Institutional Framework for Real Estate', credits: 2, year: 2, semester: 2 },
    { id: 'emv22-2282', code: 'EMV 2282', name: 'Environment and Sustainable Real Estate', credits: 2, year: 2, semester: 2 },
    { id: 'emv22-2384', code: 'EMV 2384', name: 'Surveying and Levelling', credits: 3, year: 2, semester: 2 },
    { id: 'emv22-2285', code: 'EMV 2285', name: 'Building Pathology', credits: 2, year: 2, semester: 2 },
    { id: 'emv22-2387', code: 'EMV 2387', name: 'Building Cost Estimation', credits: 3, year: 2, semester: 2 },

    // Year 3 Semester I (15 Credits Total)
    { id: 'emv31-3370', code: 'EMV 3370', name: 'Property Law', credits: 3, year: 3, semester: 1 },
    { id: 'emv31-3272', code: 'EMV 3272', name: 'Real Estate Market Analysis', credits: 2, year: 3, semester: 1 },
    { id: 'emv31-3373', code: 'EMV 3373', name: 'Urban and Regional Planning I', credits: 3, year: 3, semester: 1 },
    { id: 'emv31-3382', code: 'EMV 3382', name: 'Advanced Valuation', credits: 3, year: 3, semester: 1 },
    { id: 'emv31-3183', code: 'EMV 3183', name: 'Non-Statutory Valuation Report', credits: 1, year: 3, semester: 1 },
    { id: 'emv31-3386', code: 'EMV 3386', name: 'Real Estate Development and Management', credits: 3, year: 3, semester: 1 },

    // Year 3 Semester II (14 Credits Total)
    { id: 'emv32-3376', code: 'EMV 3376', name: 'Real Estate Investment Analysis', credits: 3, year: 3, semester: 2 },
    { id: 'emv32-3281', code: 'EMV 3281', name: 'Construction Project Management', credits: 2, year: 3, semester: 2 },
    { id: 'emv32-3284', code: 'EMV 3284', name: 'Agricultural Valuation', credits: 2, year: 3, semester: 2 },
    { id: 'emv32-3185', code: 'EMV 3185', name: 'Agricultural Valuation Report', credits: 1, year: 3, semester: 2 },
    { id: 'emv32-3287', code: 'EMV 3287', name: 'Applied Valuation I', credits: 2, year: 3, semester: 2 },
    { id: 'emv32-3188', code: 'EMV 3188', name: 'Asset Valuation Report for Financial Statements', credits: 1, year: 3, semester: 2 },
    { id: 'emv32-3389', code: 'EMV 3389', name: 'Urban and Regional Planning II and Studio Work', credits: 3, year: 3, semester: 2 },

    // Year 4 Semester I (13 Credits Total)
    { id: 'emv41-4270', code: 'EMV 4270', name: 'Research Methodology', credits: 2, year: 4, semester: 1 },
    { id: 'emv41-4271', code: 'EMV 4271', name: 'Contemporary Developments in Real Estate', credits: 2, year: 4, semester: 1 },
    { id: 'emv41-4372', code: 'EMV 4372', name: 'Urban Economics', credits: 3, year: 4, semester: 1 },
    { id: 'emv41-4385', code: 'EMV 4385', name: 'Applied Valuation II', credits: 3, year: 4, semester: 1 },
    { id: 'emv41-4186', code: 'EMV 4186', name: 'Statutory Valuation Report', credits: 1, year: 4, semester: 1 },
    { id: 'emv41-elec', code: 'EMV-Y4S1-ELEC', name: 'One Elective Choice (Table 01)', credits: 2, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'EMV 4287', name: 'Business Valuation' },
      { code: 'EMV 4288', name: 'Environmental Valuation' },
      { code: 'EMV 4289', name: 'Housing and Settlement Planning' },
      { code: 'EMV 4290', name: 'Disaster Response Planning' },
      { code: 'EMV 4291', name: 'Corporate Property & Assets Management' },
      { code: 'EMV 4292', name: 'Property Technology and Digital Solutions' },
      { code: 'EMV 4293', name: 'Advanced Geographic Information Systems and Applications' },
      { code: 'EMV 4294', name: 'Land Management' }
    ]},
    { id: 'emv41-4682-cont', code: 'EMV 4682', name: 'Independent Research Study (Continued to S2)', credits: 0, year: 4, semester: 1 },

    // Year 4 Semester II (13 Credits Total)
    { id: 'emv42-4682', code: 'EMV 4682', name: 'Independent Research Study', credits: 6, year: 4, semester: 2 },
    { id: 'emv42-4683', code: 'EMV 4683', name: 'Internship', credits: 6, year: 4, semester: 2 },
    { id: 'emv42-4184', code: 'EMV 4184', name: 'Ethics and Professional Development', credits: 1, year: 4, semester: 2 }
  ],
  'fin': [
    { id: 'fin21-2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'fin21-2371', code: 'FIN 2371', name: 'Financial Mathematics', credits: 3, year: 2, semester: 1 },
    { id: 'fin21-acc2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },
    { id: 'fin21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'fin21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'fin21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'fin22-2372', code: 'FIN 2372', name: 'Advanced Corporate Finance', credits: 3, year: 2, semester: 2 },
    { id: 'fin22-bus2371', code: 'BUS 2371', name: 'Organisational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'fin22-itc2371', code: 'ITC 2371', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'fin22-law2373', code: 'LAW 2373', name: 'Corporate Law', credits: 3, year: 2, semester: 2 },
    { id: 'fin22-2273', code: 'FIN 2273', name: 'Professional Skills Development', credits: 2, year: 2, semester: 2 },
    { id: 'fin22-itc2277', code: 'ITC 2277', name: 'Programming in Python', credits: 2, year: 2, semester: 2 },
    { id: 'fin31-3370', code: 'FIN 3370', name: 'Financial Derivatives', credits: 3, year: 3, semester: 1 },
    { id: 'fin31-3371', code: 'FIN 3371', name: 'Business Valuation Theory and Applications', credits: 3, year: 3, semester: 1 },
    { id: 'fin31-bec3370', code: 'BEC 3370', name: 'Managerial Economics', credits: 3, year: 3, semester: 1 },
    { id: 'fin31-bec3371', code: 'BEC 3371', name: 'Econometrics', credits: 3, year: 3, semester: 1 },
    { id: 'fin31-itc3371', code: 'ITC 3371', name: 'MIS and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'fin31-elec1', code: 'FIN-ELEC1-Y3S1', name: 'Elective 1', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'FIN 3372', name: 'Credit and Treasury Management' },
      { code: 'ACC 3374', name: 'Taxation' },
      { code: 'DSC 3370', name: 'Operations Research' }
    ]},
    { id: 'fin32-3373', code: 'FIN 3373', name: 'Financial Modeling and Forecasting', credits: 3, year: 3, semester: 2 },
    { id: 'fin32-3374', code: 'FIN 3374', name: 'Research Methodology', credits: 3, year: 3, semester: 2 },
    { id: 'fin32-3375', code: 'FIN 3375', name: 'Investment and Portfolio Management', credits: 3, year: 3, semester: 2 },
    { id: 'fin32-3376', code: 'FIN 3376', name: 'International Financial Management', credits: 3, year: 3, semester: 2 },
    { id: 'fin32-3377', code: 'FIN 3377', name: 'Bank Management', credits: 3, year: 3, semester: 2 },
    { id: 'fin32-elec2', code: 'FIN-ELEC2-Y3S2', name: 'Elective 2', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'FIN 3380', name: 'Python for Finance' },
      { code: 'ENT 3385', name: 'Entrepreneurship' },
      { code: 'BEC 3375', name: 'Monetary Economics' },
      { code: 'DSC 3381', name: 'Supply Chain Management' },
      { code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications' },
      { code: 'BEC 3374', name: 'Project Management' }
    ]},
    { id: 'fin41-4370', code: 'FIN 4370', name: 'Financial Analysis', credits: 3, year: 4, semester: 1 },
    { id: 'fin41-4371', code: 'FIN 4371', name: 'Internship I', credits: 3, year: 4, semester: 1 },
    { id: 'fin41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'fin41-elec3', code: 'FIN-ELEC3-Y4S1', name: 'Elective 3', credits: 3, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'FIN 4372', name: 'Financial Risk Management' },
      { code: 'FIN 4373', name: 'Real Estate Finance' },
      { code: 'FIN 4374', name: 'Insurance and Actuarial Finance' },
      { code: 'FIN 4375', name: 'Corporate Documentation and Reporting' },
      { code: 'BEC 4370', name: 'Development Economics' }
    ]},
    { id: 'fin42-core', code: 'FIN 4376', name: 'Corporate Governance and Business Ethics', credits: 3, year: 4, semester: 2 },
    { id: 'fin42-grad-choice', code: 'FIN-Y4S2-GRAD', name: 'Choice of Graduation Path (Dissertation or Research Project)', credits: 6, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'FIN 4677', name: 'Option 1: Dissertation', credits: 6 },
      { code: 'FIN 4382', name: 'Option 2: Research Project', credits: 3 }
    ]},
    { id: 'fin42-elec4', code: 'FIN-ELEC4', name: 'Elective 4 (Option 1/2 Pool)', credits: 3, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'FIN 4378', name: 'Contemporary Issues in Finance' },
      { code: 'FIN 4379', name: 'Entrepreneurial Finance' },
      { code: 'FIN 4380', name: 'Cyber Risks, Blockchain and Investments' },
      { code: 'FIN 4381', name: 'Financial Services and Regulations' },
      { code: 'FIN 4383', name: 'Internship II' }
    ]},
    { id: 'fin42-elec5', code: 'FIN-ELEC5', name: 'Elective 5 (Required for Option 2)', credits: 3, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'FIN 4378', name: 'Contemporary Issues in Finance' },
      { code: 'FIN 4379', name: 'Entrepreneurial Finance' },
      { code: 'FIN 4380', name: 'Cyber Risks, Blockchain and Investments' },
      { code: 'FIN 4381', name: 'Financial Services and Regulations' },
      { code: 'FIN 4383', name: 'Internship II' }
    ]}
  ],
  'hrm': [
    { id: 'hrm21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'hrm21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'hrm21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'hrm21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'hrm21-2370', code: 'HRM 2370', name: 'Human Resourcing', credits: 3, year: 2, semester: 1 },
    { id: 'hrm21-bcc2171', code: 'BCC 2171', name: 'Professional Communication I', credits: 1, year: 2, semester: 1 },
    { id: 'hrm22-2371', code: 'HRM 2371', name: 'Performance Evaluation and Management', credits: 3, year: 2, semester: 2 },
    { id: 'hrm22-2372', code: 'HRM 2372', name: 'Personal Quality Development', credits: 3, year: 2, semester: 2 },
    { id: 'hrm22-2270', code: 'HRM 2270', name: 'Self and Professional Development', credits: 2, year: 2, semester: 2 },
    { id: 'hrm22-bus2371', code: 'BUS 2371', name: 'Organizational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'hrm22-itc2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'hrm22-bcc2173', code: 'BCC 2173', name: 'Professional Communication II', credits: 1, year: 2, semester: 2 },
    { id: 'hrm31-3370', code: 'HRM 3370', name: 'Human Resource Development', credits: 3, year: 3, semester: 1 },
    { id: 'hrm31-3371', code: 'HRM 3371', name: 'Employee Safety and Health Management', credits: 3, year: 3, semester: 1 },
    { id: 'hrm31-3372', code: 'HRM 3372', name: 'Work Psychology and Counselling', credits: 3, year: 3, semester: 1 },
    { id: 'hrm31-elec1', code: 'HRM-ELEC1-Y3S1', name: 'Elective List I', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'HRM 3373', name: 'HRM: Buddhist Approaches' },
      { code: 'HRM 3374', name: 'Public Sector HRM' },
      { code: 'ACC 3380', name: 'Management Accounting' },
      { code: 'BUS 3371', name: 'Business Innovation' },
      { code: 'BUS 3372', name: 'Managing for Productivity and Quality' },
      { code: 'DSC 3370', name: 'Operations Research' },
      { code: 'ITC 3371', name: 'MIS and ERP Applications' }
    ]},
    { id: 'hrm31-3270', code: 'HRM 3270', name: 'Sustainable HRM', credits: 2, year: 3, semester: 1 },
    { id: 'hrm31-bcc3170', code: 'BCC 3170', name: 'Professional Communication III', credits: 1, year: 3, semester: 1 },
    { id: 'hrm32-3375', code: 'HRM 3375', name: 'Rewards Management', credits: 3, year: 3, semester: 2 },
    { id: 'hrm32-3376', code: 'HRM 3376', name: 'Human Resource Information Systems', credits: 3, year: 3, semester: 2 },
    { id: 'hrm32-elec2', code: 'HRM-ELEC2-Y3S2', name: 'Elective List II', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'HRM 3377', name: 'High Performance Work Systems' },
      { code: 'HRM 3378', name: 'Innovation and Change for HRM' },
      { code: 'HRM 3379', name: 'HR Analytics' },
      { code: 'BUS 3373', name: 'Business Ethics and Corporate Social Responsibility' },
      { code: 'BUS 3375', name: 'Knowledge Management' },
      { code: 'BUS 3376', name: 'Leadership and Cross Cultural Management' }
    ]},
    { id: 'hrm32-bec3270', code: 'BEC 3270', name: 'Economics of Labour', credits: 2, year: 3, semester: 2 },
    { id: 'hrm32-law3273', code: 'LAW 3273', name: 'Labour Law', credits: 2, year: 3, semester: 2 },
    { id: 'hrm32-3170', code: 'HRM 3170', name: 'Industrial Relations', credits: 1, year: 3, semester: 2 },
    { id: 'hrm32-bcc3171', code: 'BCC 3171', name: 'Academic Writing', credits: 1, year: 3, semester: 2 },
    { id: 'hrm41-4370', code: 'HRM 4370', name: 'International HRM', credits: 3, year: 4, semester: 1 },
    { id: 'hrm41-4371', code: 'HRM 4371', name: 'Contemporary Issues in HRM', credits: 3, year: 4, semester: 1 },
    { id: 'hrm41-4670', code: 'HRM 4670', name: 'Internship in HRM (S1)', credits: 0, year: 4, semester: 1 },
    { id: 'hrm41-4270', code: 'HRM 4270', name: 'Research Methodology for HRM', credits: 2, year: 4, semester: 1 },
    { id: 'hrm41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'hrm41-dsc4175', code: 'DSC 4175', name: 'Data Analysis Methods in Research', credits: 1, year: 4, semester: 1 },
    { id: 'hrm42-4372', code: 'HRM 4372', name: 'Advanced HRM', credits: 3, year: 4, semester: 2 },
    { id: 'hrm42-4373', code: 'HRM 4373', name: 'Sri Lankan Applications in HRM and IR', credits: 3, year: 4, semester: 2 },
    { id: 'hrm42-4670', code: 'HRM 4670', name: 'Internship in HRM (S2)', credits: 6, year: 4, semester: 2 },
    { id: 'hrm42-4671', code: 'HRM 4671', name: 'Independent Research Study', credits: 6, year: 4, semester: 2 }
  ],
  'itc': [
    { id: 'itc21-2370', code: 'ITC 2370', name: 'Computer Programming', credits: 3, year: 2, semester: 1 },
    { id: 'itc21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'itc21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'itc21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'itc21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'itc21-2171', code: 'ITC 2171', name: 'Personality & Skills Development (PSD) 1', credits: 1, year: 2, semester: 1 },
    { id: 'itc22-2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'itc22-2373', code: 'ITC 2373', name: 'Database Design and Development', credits: 3, year: 2, semester: 2 },
    { id: 'itc22-2374', code: 'ITC 2374', name: 'Systems Analysis and Design', credits: 3, year: 2, semester: 2 },
    { id: 'itc22-2375', code: 'ITC 2375', name: 'Web-based Application Development', credits: 3, year: 2, semester: 2 },
    { id: 'itc22-bus2371', code: 'BUS 2371', name: 'Organizational Behavior', credits: 3, year: 2, semester: 2 },
    { id: 'itc22-bcc2174', code: 'BCC 2174', name: 'Professional Communication', credits: 1, year: 2, semester: 2 },
    { id: 'itc22-2176', code: 'ITC 2176', name: 'Personality & Skills Development (PSD) 2', credits: 1, year: 2, semester: 2 },
    { id: 'itc31-3370', code: 'ITC 3370', name: 'Information Technology Infrastructure', credits: 3, year: 3, semester: 1 },
    { id: 'itc31-3371', code: 'ITC 3371', name: 'Management Information Systems and ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'itc31-acc3380', code: 'ACC 3380', name: 'Management Accounting', credits: 3, year: 3, semester: 1 },
    { id: 'itc31-3172', code: 'ITC 3172', name: 'Personality & Skills Development (PSD) 3', credits: 1, year: 3, semester: 1 },
    { id: 'itc31-elec1', code: 'ITC-ELEC1-Y3S1', name: 'Y3 S1 Elective Slot A', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'ITC 3373', name: 'Object Oriented Programming' },
      { code: 'ITC 3374', name: 'Information Technology Project Management' },
      { code: 'ITC 3375', name: 'Software Engineering' },
      { code: 'DSC 3373', name: 'Project Management' },
      { code: 'DSC 3371', name: 'Data Analysis for Managers' },
      { code: 'DSC 3370', name: 'Operations Research' }
    ]},
    { id: 'itc31-elec2', code: 'ITC-ELEC2-Y3S1', name: 'Y3 S1 Elective Slot B', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'ITC 3373', name: 'Object Oriented Programming' },
      { code: 'ITC 3374', name: 'Information Technology Project Management' },
      { code: 'ITC 3375', name: 'Software Engineering' },
      { code: 'DSC 3373', name: 'Project Management' },
      { code: 'DSC 3371', name: 'Data Analysis for Managers' },
      { code: 'DSC 3370', name: 'Operations Research' }
    ]},
    { id: 'itc31-elec3', code: 'ITC-ELEC3-Y3S1', name: 'Y3 S1 Elective Slot C', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'ITC 3373', name: 'Object Oriented Programming' },
      { code: 'ITC 3374', name: 'Information Technology Project Management' },
      { code: 'ITC 3375', name: 'Software Engineering' },
      { code: 'DSC 3373', name: 'Project Management' },
      { code: 'DSC 3371', name: 'Data Analysis for Managers' },
      { code: 'DSC 3370', name: 'Operations Research' }
    ]},
    { id: 'itc32-3376', code: 'ITC 3376', name: 'Enterprise Architecture', credits: 3, year: 3, semester: 2 },
    { id: 'itc32-3377', code: 'ITC 3377', name: 'Digital Business Management and Enterprise Applications', credits: 3, year: 3, semester: 2 },
    { id: 'itc32-3378', code: 'ITC 3378', name: 'Research Methodology', credits: 3, year: 3, semester: 2 },
    { id: 'itc32-3179', code: 'ITC 3179', name: 'Personality & Skills Development (PSD) 4', credits: 1, year: 3, semester: 2 },
    { id: 'itc32-elec1', code: 'ITC-ELEC1-Y3S2', name: 'Y3 S2 Elective Slot A', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'ITC 3380', name: 'Programming applications and Frameworks' },
      { code: 'ITC 3381', name: 'Software Quality Assurance' },
      { code: 'ITC 3382', name: 'Information Systems Auditing and Control' },
      { code: 'ITC 3383', name: 'User Experience Engineering' },
      { code: 'ENT 3384', name: 'Managing Creativity and Innovation' },
      { code: 'DSC 3381', name: 'Supply Chain Management' }
    ]},
    { id: 'itc32-elec2', code: 'ITC-ELEC2-Y3S2', name: 'Y3 S2 Elective Slot B', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'ITC 3380', name: 'Programming applications and Frameworks' },
      { code: 'ITC 3381', name: 'Software Quality Assurance' },
      { code: 'ITC 3382', name: 'Information Systems Auditing and Control' },
      { code: 'ITC 3383', name: 'User Experience Engineering' },
      { code: 'ENT 3384', name: 'Managing Creativity and Innovation' },
      { code: 'DSC 3381', name: 'Supply Chain Management' }
    ]},
    { id: 'itc32-elec3', code: 'ITC-ELEC3-Y3S2', name: 'Y3 S2 Elective Slot C', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'ITC 3380', name: 'Programming applications and Frameworks' },
      { code: 'ITC 3381', name: 'Software Quality Assurance' },
      { code: 'ITC 3382', name: 'Information Systems Auditing and Control' },
      { code: 'ITC 3383', name: 'User Experience Engineering' },
      { code: 'ENT 3384', name: 'Managing Creativity and Innovation' },
      { code: 'DSC 3381', name: 'Supply Chain Management' }
    ]},
    { id: 'itc41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'itc41-grad-res', code: 'ITC-GRAD-RES', name: 'Research Pathway Elective', credits: 6, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'ITC 4670', name: 'Research Study in Information Systems', credits: 6 },
      { code: 'ITC 4671', name: 'Information Systems Development Research Project', credits: 6 }
    ]},
    { id: 'itc41-tech-elec', code: 'ITC-TECH-ELEC-Y4S1', name: 'Advanced Tech Elective', credits: 3, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'ITC 4372', name: 'Professional Ethics and ICT Law' },
      { code: 'ITC 4373', name: 'Advanced Enterprise Resource Planning Systems' },
      { code: 'ITC 4374', name: 'Virtualization and Cloud Computing' },
      { code: 'ITC 4375', name: 'Artificial Intelligence Applications' }
    ]},
    { id: 'itc42-4676', code: 'ITC 4676', name: 'Internship in Information Systems', credits: 6, year: 4, semester: 2 },
    { id: 'itc42-4377', code: 'ITC 4377', name: 'Business Process Management', credits: 3, year: 4, semester: 2 },
    { id: 'itc42-opt-elec', code: 'ITC-OPT-ELEC-Y4S2', name: 'Management Elective Slot', credits: 3, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'ITC 4378', name: 'Advanced Business Analytics' },
      { code: 'ITC 4379', name: 'Information Systems Security & Risk Management' },
      { code: 'BUS 4376', name: 'Organizational Change and Development' }
    ]}
  ],
  'mar': [
    { id: 'mar21-2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'mar21-2371', code: 'MAR 2371', name: 'Communication Skills I', credits: 3, year: 2, semester: 1 },
    { id: 'mar21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'mar21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'mar21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'mar21-2272', code: 'MAR 2272', name: 'Fine Arts', credits: 2, year: 2, semester: 1 },
    { id: 'mar22-2373', code: 'MAR 2373', name: 'Consumer Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'mar22-2374', code: 'MAR 2374', name: 'Sports and Personality Development I', credits: 3, year: 2, semester: 2 },
    { id: 'mar22-bus2371', code: 'BUS 2371', name: 'Organizational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'mar22-2275', code: 'MAR 2275', name: 'Advanced Marketing Management', credits: 2, year: 2, semester: 2 },
    { id: 'mar22-2276', code: 'MAR 2276', name: 'Communication Skills II', credits: 2, year: 2, semester: 2 },
    { id: 'mar22-law2271', code: 'LAW 2271', name: 'Legal Aspects in Marketing', credits: 2, year: 2, semester: 2 },
    { id: 'mar31-3370', code: 'MAR 3370', name: 'Integrated Marketing Communications', credits: 3, year: 3, semester: 1 },
    { id: 'mar31-acc3380', code: 'ACC 3380', name: 'Management Accounting', credits: 3, year: 3, semester: 1 },
    { id: 'mar31-3271', code: 'MAR 3271', name: 'Research Methodology', credits: 2, year: 3, semester: 1 },
    { id: 'mar31-3272', code: 'MAR 3272', name: 'Communication Skills III', credits: 2, year: 3, semester: 1 },
    { id: 'mar31-3273', code: 'MAR 3273', name: 'Sales Force Management', credits: 2, year: 3, semester: 1 },
    { id: 'mar31-3274', code: 'MAR 3274', name: 'Professionalism in Marketing', credits: 2, year: 3, semester: 1 },
    { id: 'mar31-3175', code: 'MAR 3175', name: 'Sports and Personality Development II', credits: 1, year: 3, semester: 1 },
    { id: 'mar31-elec', code: 'MAR-ELEC-Y3S1', name: 'Marketing Elective I', credits: 2, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'MAR 3276', name: 'Agriculture and Food Marketing' },
      { code: 'MAR 3277', name: 'Creative Strategy and Media Planning' },
      { code: 'MAR 3278', name: 'Marketing Metrics' },
      { code: 'ITC 3284', name: 'ERP Applications' }
    ]},
    { id: 'mar32-3379', code: 'MAR 3379', name: 'Product and Brand Management', credits: 3, year: 3, semester: 2 },
    { id: 'mar32-3380', code: 'MAR 3380', name: 'Services Marketing', credits: 3, year: 3, semester: 2 },
    { id: 'mar32-itc3385', code: 'ITC 3385', name: 'Business Analytics', credits: 3, year: 3, semester: 2 },
    { id: 'mar32-3281', code: 'MAR 3281', name: 'Marketing Research', credits: 2, year: 3, semester: 2 },
    { id: 'mar32-3282', code: 'MAR 3282', name: 'Digital Marketing', credits: 2, year: 3, semester: 2 },
    { id: 'mar32-3283', code: 'MAR 3283', name: 'Strategic Marketing', credits: 2, year: 3, semester: 2 },
    { id: 'mar32-elec', code: 'MAR-ELEC-Y3S2', name: 'Marketing Elective II', credits: 2, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'MAR 3284', name: 'Retail and Shopper Marketing' },
      { code: 'MAR 3284', name: 'Retail and Shopper Marketing' },
      { code: 'MAR 3285', name: 'Crisis Communication' },
      { code: 'MAR 3286', name: 'Hospitality and Tourism Marketing' },
      { code: 'MAR 3287', name: 'Entertainment and Event Marketing' }
    ]},
    { id: 'mar41-4370', code: 'MAR 4370', name: 'Software Applications for Marketing Research', credits: 3, year: 4, semester: 1 },
    { id: 'mar41-4271', code: 'MAR 4271', name: 'Network Marketing', credits: 2, year: 4, semester: 1 },
    { id: 'mar41-4272', code: 'MAR 4272', name: 'Sustainability Marketing', credits: 2, year: 4, semester: 1 },
    { id: 'mar41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'mar41-elec', code: 'MAR-ELEC-Y4S1', name: 'Marketing Elective III', credits: 2, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'MAR 4274', name: 'Advanced Digital Marketing' },
      { code: 'MAR 4275', name: 'Entrepreneurial Marketing and Marketing Innovations' },
      { code: 'MAR 4276', name: 'Customer Relationship Management' }
    ]},
    // Year 4 Semester II (Option 01: 14 Cr total, Option 02: 14 Cr total)
    { id: 'mar42-4678', code: 'MAR 4678', name: 'Internship', credits: 6, year: 4, semester: 2 }, // Both options
    { id: 'mar42-4284', code: 'MAR 4284', name: 'Marketing Analytics', credits: 2, year: 4, semester: 2 }, // Both options
    { id: 'mar42-4677', code: 'MAR 4677', name: 'Dissertation', credits: 6, year: 4, semester: 2, specialization: 'Option 01' },
    { id: 'mar42-4379', code: 'MAR 4379', name: 'Research Project', credits: 3, year: 4, semester: 2, specialization: 'Option 02' },
    { id: 'mar42-elec', code: 'MAR-Y4S2-ELEC', name: 'Marketing Elective (Choose One)', credits: 3, year: 4, semester: 2, specialization: 'Option 02', isElective: true, electiveOptions: [
      { code: 'MAR 4380', name: 'International Marketing' },
      { code: 'MAR 4381', name: 'Advanced Services Marketing' },
      { code: 'MAR 4382', name: 'Territory Management' },
      { code: 'MAR 4383', name: 'Technology Marketing' }
    ]}
  ],
  'pub': [
    // Year 2 Semester I (18 Credits)
    { id: 'pub21-2370', code: 'PUB 2370', name: 'Sociology and Psychology', credits: 3, year: 2, semester: 1 },
    { id: 'pub21-bec2370', code: 'BEC 2370', name: 'Macroeconomics', credits: 3, year: 2, semester: 1 },
    { id: 'pub21-fin2370', code: 'FIN 2370', name: 'Financial Management', credits: 3, year: 2, semester: 1 },
    { id: 'pub21-mar2370', code: 'MAR 2370', name: 'Marketing Management', credits: 3, year: 2, semester: 1 },
    { id: 'pub21-dsc2370', code: 'DSC 2370', name: 'Operations Management', credits: 3, year: 2, semester: 1 },
    { id: 'pub21-acc2370', code: 'ACC 2370', name: 'Management Accounting', credits: 3, year: 2, semester: 1 },

    // Year 2 Semester II (15 Credits)
    { id: 'pub22-itc2372', code: 'ITC 2372', name: 'Business Analytics', credits: 3, year: 2, semester: 2 },
    { id: 'pub22-bus2371', code: 'BUS 2371', name: 'Organizational Behaviour', credits: 3, year: 2, semester: 2 },
    { id: 'pub22-2371', code: 'PUB 2371', name: 'Theory and Practice of Public Administration', credits: 3, year: 2, semester: 2 },
    { id: 'pub22-2372', code: 'PUB 2372', name: 'Development Administration', credits: 3, year: 2, semester: 2 },
    { id: 'pub22-2373', code: 'PUB 2373', name: 'Managing Rural and Urban Development', credits: 3, year: 2, semester: 2 },

    // Year 3 Semester I (15 Credits)
    { id: 'pub31-3370', code: 'PUB 3370', name: 'Public Management', credits: 3, year: 3, semester: 1 },
    { id: 'pub31-3371', code: 'PUB 3371', name: 'Public Finance', credits: 3, year: 3, semester: 1 },
    { id: 'pub31-3372', code: 'PUB 3372', name: 'Research Methodology', credits: 3, year: 3, semester: 1 },
    { id: 'pub31-itc3371', code: 'ITC 3371', name: 'Management Information Systems & ERP Applications', credits: 3, year: 3, semester: 1 },
    { id: 'pub31-elec', code: 'PUB-ELEC-Y3S1', name: 'Public Management Elective I', credits: 3, year: 3, semester: 1, isElective: true, electiveOptions: [
      { code: 'DSC 3370', name: 'Operations Research' },
      { code: 'DSC 3371', name: 'Data Analysis for Managers' },
      { code: 'ACC 3372', name: 'Auditing and Assurance Services' },
      { code: 'PUB 3373', name: 'Managing Local Government' }
    ]},

    // Year 3 Semester II (15 Credits)
    { id: 'pub32-3674', code: 'PUB 3674', name: 'Independent Research Study', credits: 6, year: 3, semester: 2 },
    { id: 'pub32-3375', code: 'PUB 3375', name: 'Public Policy Analysis', credits: 3, year: 3, semester: 2 },
    { id: 'pub32-3376', code: 'PUB 3376', name: 'Procurement Management', credits: 3, year: 3, semester: 2 },
    { id: 'pub32-elec', code: 'PUB-ELEC-Y3S2', name: 'Public Management Elective II', credits: 3, year: 3, semester: 2, isElective: true, electiveOptions: [
      { code: 'PUB 3377', name: 'Empirical Policy Analysis' },
      { code: 'PUB 3378', name: 'Environmental Management' },
      { code: 'PUB 3379', name: 'Managerial Skills and Competencies' },
      { code: 'ACC 3381', name: 'Taxation' }
    ]},

    // Year 4 Semester I (15 Credits)
    { id: 'pub41-4370', code: 'PUB 4370', name: 'E-Governance', credits: 3, year: 4, semester: 1 },
    { id: 'pub41-4371', code: 'PUB 4371', name: 'Public Sector Accounting and Finance', credits: 3, year: 4, semester: 1 },
    { id: 'pub41-4372', code: 'PUB 4372', name: 'Constitutional and Administrative Law', credits: 3, year: 4, semester: 1 },
    { id: 'pub41-bus4370', code: 'BUS 4370', name: 'Strategic Management', credits: 3, year: 4, semester: 1 },
    { id: 'pub41-elec', code: 'PUB-ELEC-Y4S1', name: 'Public Management Elective III', credits: 3, year: 4, semester: 1, isElective: true, electiveOptions: [
      { code: 'PUB 4373', name: 'Internship I' },
      { code: 'PUB 4374', name: 'Contemporary Issues in Development' },
      { code: 'PUB 4375', name: 'Comparative Public Administration' },
      { code: 'PUB 4376', name: 'Disaster Management' }
    ]},

    // Year 4 Semester II (12 Credits)
    { id: 'pub42-4377', code: 'PUB 4377', name: 'Project Management', credits: 3, year: 4, semester: 2 },
    { id: 'pub42-4378', code: 'PUB 4378', name: 'International Relations', credits: 3, year: 4, semester: 2 },
    { id: 'pub42-4379', code: 'PUB 4379', name: 'Development Policy and Management', credits: 3, year: 4, semester: 2 },
    { id: 'pub42-elec', code: 'PUB-ELEC-Y4S2', name: 'Public Management Elective IV', credits: 3, year: 4, semester: 2, isElective: true, electiveOptions: [
      { code: 'PUB 4380', name: 'Internship II' },
      { code: 'PUB 4381', name: 'Conflict Resolution and Mediation' },
      { code: 'PUB 4382', name: 'Public Relations' },
      { code: 'LAW 4371', name: 'Commercial Law' }
    ]}
  ]
};