export interface Pekerjaan {
  posisi: string;
  perusahaan: string;
  jenis: string;
  /** Format YYYY-MM */
  mulai: string;
  /** Format YYYY-MM. Kosongkan jika masih bekerja di sini. */
  selesai?: string;
  lokasi: string;
  /** Satu isi tampil sebagai paragraf, lebih dari satu tampil sebagai daftar. */
  detail?: string[];
}

// Urutkan dari yang terbaru. Isi mengikuti profil LinkedIn.
export const pekerjaan: Pekerjaan[] = [
  {
    posisi: 'Scrum Master',
    perusahaan: 'Group Avows',
    jenis: 'Contract',
    mulai: '2026-09',
    lokasi: 'Jakarta, Indonesia · On-site',
    detail: ['Scrum Master, part of IT Strategy and Enterprise Architecture Group at BRI'],
  },
  {
    posisi: 'IT Project Manager',
    perusahaan: 'SkyTech Solutions Inc.',
    jenis: 'Full-time',
    mulai: '2023-02',
    selesai: '2026-06',
    lokasi: 'Makati, National Capital Region, Philippines · On-site',
  },
  {
    posisi: 'Project Manager Scrum Master',
    perusahaan: 'PT Astra International Tbk',
    jenis: 'Contract',
    mulai: '2022-07',
    selesai: '2023-02',
    lokasi: 'South Jakarta, Jakarta, Indonesia',
    detail: [
      'Project Digiroom (E-Commerce)',
      'TSO (Toyota Sales Operation) Project',
      'DSO (Daihatsu Sales Operation)',
    ],
  },
  {
    posisi: 'Project Management Analyst',
    perusahaan: 'MANDIRI UTAMA FINANCE',
    jenis: 'Full-time',
    mulai: '2021-07',
    selesai: '2022-06',
    lokasi: 'Jakarta, Indonesia',
    detail: [
      'Execute project planning, documentation, project control and monitoring',
      'Ensuring that the project runs according to the specified time with the most effective cost and good quality.',
      'Identify issues, risks and communicate them to all teams and stakeholders.',
      'Making project progress report and present it to the steering committee on a regular basis.',
    ],
  },
  {
    posisi: 'Project Manager Scrum Master',
    perusahaan: 'PT. Loyalty Program Indonesia',
    jenis: 'Freelance',
    mulai: '2021-05',
    selesai: '2021-07',
    lokasi: 'East Jakarta, Jakarta, Indonesia',
    detail: [
      'Optimize internal business process',
      'Define the product strategy and roadmap',
      'Deliver MRDs (Market Requirements Document) and PRDs (Product Requirement Document) with prioritized features and corresponding justification',
      'Work with external third parties to assess partnerships and licensing opportunities',
      'Run beta and pilot programs with early-stage products and samples',
      'Perform product demos to clients',
      'Propose an overall budget to ensure success',
      'Brief and train the operational team as needed',
    ],
  },
  {
    posisi: 'IT Project Manager Scrum Master',
    perusahaan: 'PT BFI Finance Indonesia, Tbk',
    jenis: 'Contract',
    mulai: '2020-12',
    selesai: '2021-05',
    lokasi: 'Serpong, Banten, Indonesia',
    detail: [
      'Implementing and implementing projects at the Directorate of Business which are assigned according to the specified timeline',
      'Organizing Project Meetings with related departments',
      'Make a detailed project plan that will be used for the monitoring process and the progress of the project progress',
      'Carefully supervise the project implementation schedule',
      'Monitor deadlines for each assignment on individual projects as well as reporting to superiors any potential delays',
      'Create and maintain comprehensive project documentation',
      'Review the requirements of a project both before and after starting',
      'Update project progress regularly to related parties',
      'Participate in ongoing projects at the Directorate of Business.',
    ],
  },
  {
    posisi: 'Scrum Master',
    perusahaan: 'Altrovis',
    jenis: 'Freelance',
    mulai: '2020-08',
    selesai: '2020-12',
    lokasi: 'Jakarta, Indonesia',
    detail: [
      'Building a work environment in which the Scrum Team can work effectively',
      'Addressing the dynamics of the Scrum Team',
      'Ensuring a good relationship between the Scrum Team and the Product Owner',
      'Keeping the team from outside interference while the project is in progress.',
      'Running and attending Scrum Activities according to the schedule agreed upon between the Scrum Master, Altrovis, and Client',
      'Ad-Hoc meetings with a schedule tailored to client needs',
      'Ensuring the project runs according to the timeline and scope of work that has been defined together with the client and the Product Owner',
      'Acting as a communication bridge between clients and Altrovis as the user in matters relating to the project',
      'Attending daily meetings organized by Altrovis internal parties, in this case the Project Management Officer',
      'Ensuring the availability of adequate communication lines when carrying out Scrum activities and activities outside Scrum',
      'Ensuring that documents related to the project and administration are available according to the milestones that have been set',
    ],
  },
  {
    posisi: 'Project Manager Scrum Master',
    perusahaan: 'PT Qwerty Aplikasi Inovasi',
    jenis: 'Full-time',
    mulai: '2019-07',
    selesai: '2020-07',
    lokasi: 'West Jakarta',
    detail: [
      'Holding regular technical team meetings to determine progress and address any questions or challenges regarding projects',
      'Establishing and implementing training processes and strategies for all technical personnel',
      'Researching and evaluating hardware and software technology options and weigh the cost/benefit analysis when making large purchases on behalf of the company',
      'Developing a detailed project plan to monitor and tracking progress',
      'Facilitating the Daily Scrum, Sprint planning, Sprint review and Retrospective meeting at the end of the Sprint',
      'Keeping the Scrum team free from outside interference and can focus on the deliverables / Sprint Backlog process',
      'Ensuring proper use of Scrum in running projects',
      'Coaching Agile method and scrum to the team or stakeholders to add insight in carrying out ongoing / ongoing projects',
      'Conducting and build intense communication to team members, stakeholders and vendors involved in the project',
      'Helping estimating / forecasting the number of deliverables possible in an iteration based on evidence and reliable source',
      'Helping estimating and planning best practices in the software development process.',
    ],
  },
  {
    posisi: 'Support team as Software Engineer',
    perusahaan: 'PT. Mitra Infosarana',
    jenis: 'Freelance',
    mulai: '2019-05',
    selesai: '2019-06',
    lokasi: 'Indonesia',
    detail: [
      'Working on and maintaining web-based and database-based PLN AP2T and SILM (www.silm.pln.co.id) applications using VB.Net, SQL Server and manage process data using ETL Pentaho & SSIS',
      'Holding a meeting with the user for cutoff per month to discuss the performance of the running application system',
      'Solving the problem when the application system or database starts experiencing problems',
      'Conducting surveys to unit branch units (PLN) if there is a need for an update system or for the purposes of studying new raw materials',
      'Customizing AP2T applications in accordance with the requirements and requesting of the PLN Company Secretariat',
    ],
  },
  {
    posisi: 'Technical Consultant',
    perusahaan: 'PT. Optus Solution',
    jenis: 'Full-time',
    mulai: '2018-09',
    selesai: '2019-04',
    lokasi: 'Cityloft Sudirman, 26th Floor, suite 2626, JL. K.H. Mansyur, No.121, Jakarta',
    detail: [
      'Implementing IBM DB2 & IBM Datastage products',
      'Documenting project results to be reported to the project manager',
      'Monitoring the server per day and resolving issues that occur during the daily process',
      'Upgrading client server needs and coordinating it to the project team to help make decisions',
      'Creating slides and presenting them for training needs to the user',
      'Migrating data from the Oracle database to the DB2 database',
      'Migrating the server to the new server and configuring the HADR system from the primary server to the standby server',
    ],
  },
];

/** Jangkar halaman, misalnya /pekerjaan/#altrovis-2020-08 */
export const idPekerjaan = (p: Pekerjaan) =>
  `${p.perusahaan.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${p.mulai}`;
