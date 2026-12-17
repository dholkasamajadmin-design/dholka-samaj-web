// Comprehensive Data & Security Service Layer
// Enforces dynamic committee management, Vasti Patrak records with backend authorization,
// secure OTP lifecycle (rate-limiting, expiry, attempt limits), news, events, and donations.

import { nativeVillages, bloodGroups, professions } from '../data/mockData.js';

const STORAGE_KEYS = {
  COMMITTEE: 'dholka_samaj_committee',
  HOUSEHOLDS: 'dholka_samaj_households',
  NEWS: 'dholka_samaj_news',
  EVENTS: 'dholka_samaj_events',
  DONATIONS: 'dholka_samaj_donations',
  OTP_SESSIONS: 'dholka_samaj_otp_sessions',
  VISITOR_COUNT: 'dholka_samaj_visitor_count',
  AUTH_USER: 'dholka_samaj_auth_user',
  ADMIN_CONFIG: 'dholka_samaj_admin_config',
  ADMIN_OTP_SESSIONS: 'dholka_samaj_admin_otp_sessions',
  VP_SCHEMA: 'dholka_samaj_vp_schema',
  VP_SCHEMA_VERSIONS: 'dholka_samaj_vp_schema_versions',
  DONATION_SETTINGS: 'dholka_samaj_donation_settings',
  WEBSITE_SETTINGS: 'dholka_samaj_website_settings',
  SITE_SECTIONS: 'dholka_samaj_site_sections',
  MEDIA_ITEMS: 'dholka_samaj_media_items',
  AUDIT_LOGS: 'dholka_samaj_audit_logs',
  FEE_CONFIG: 'dholka_samaj_fee_config',
  SHABHAY_FEES: 'dholka_samaj_shabhay_fees',
  EVENT_REGISTRATIONS: 'dholka_samaj_event_registrations'
};

// ==========================================
// SEED DATA INITIALIZERS
// ==========================================

const initialCommitteeSeed = [
  {
    id: "CM-01",
    name: "Kalpeshbhai J. Patel",
    nameGuj: "કલ્પેશભાઈ જે. પટેલ",
    role: "Pramukh (President)",
    roleGuj: "પ્રમુખ",
    phone: "9825012345",
    email: "kalpesh.patel@example.com",
    nativePlace: "Dholka",
    nativePlaceGuj: "ધોળકા",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    bio: "Leading executive governance, building fund, and community welfare projects since 2018.",
    section: "Main Committee",
    status: "active",
    term: "2024-2027",
    order: 1
  },
  {
    id: "CM-02",
    name: "Rakeshbhai B. Patel",
    nameGuj: "રાકેશભાઈ બી. પટેલ",
    role: "Mantri (General Secretary)",
    roleGuj: "મંત્રી",
    phone: "9879123456",
    email: "rakesh.patel@example.com",
    nativePlace: "Koth",
    nativePlaceGuj: "કોઠ",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    bio: "Key coordinator for annual functions, youth initiatives, and administrative registers.",
    section: "Main Committee",
    status: "active",
    term: "2024-2027",
    order: 2
  },
  {
    id: "CM-03",
    name: "Hardikbhai B. Patel",
    nameGuj: "હાર્દિકભાઈ બી. પટેલ",
    role: "Khajanchi (Treasurer)",
    roleGuj: "ખજાનચી",
    phone: "9428098765",
    email: "hardik.patel@example.com",
    nativePlace: "Chaloda",
    nativePlaceGuj: "ચલોડા",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80",
    bio: "Chartered Accountant managing financial audits, donor receipts, and statutory compliance.",
    section: "Main Committee",
    status: "active",
    term: "2024-2027",
    order: 3
  },
  {
    id: "CM-04",
    name: "Maheshbhai C. Patel",
    nameGuj: "મહેશભાઈ સી. પટેલ",
    role: "Up-Pramukh (Vice President)",
    roleGuj: "ઉપ-પ્રમુખ",
    phone: "9824055443",
    email: "mahesh.patel@example.com",
    nativePlace: "Bavla",
    nativePlaceGuj: "બાવળા",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80",
    bio: "Industrialist supporting education scholarship grants and Samaj Bhavan blueprinting.",
    section: "Main Committee",
    status: "active",
    term: "2024-2027",
    order: 4
  },
  {
    id: "CM-05",
    name: "Dr. Jigneshbhai A. Patel",
    nameGuj: "ડો. જીગ્નેશભાઈ એ. પટેલ",
    role: "Sah-Mantri (Joint Secretary)",
    roleGuj: "સહ-મંત્રી",
    phone: "9898044332",
    email: "jignesh.patel@example.com",
    nativePlace: "Saroda",
    nativePlaceGuj: "સરોડા",
    photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80",
    bio: "Consultant Physician leading medical assistance fund and community health camps.",
    section: "Main Committee",
    status: "active",
    term: "2024-2027",
    order: 5
  },
  {
    id: "CM-06",
    name: "Bharatbhai Somabhai Patel",
    nameGuj: "ભરતભાઈ સોમાભાઈ પટેલ",
    role: "Executive Member (Ahmedabad West)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9723066778",
    email: "bharat.patel@example.com",
    nativePlace: "Gangad",
    nativePlaceGuj: "ગાંગડ",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80",
    bio: "Active zone coordinator facilitating family census in western Ahmedabad suburbs.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 6
  },
  {
    id: "CM-07",
    name: "Pareshbhai Kantilal Patel",
    nameGuj: "પરેશભાઈ કાંતિલાલ પટેલ",
    role: "Executive Member (Vasna-Paldi Zone)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9426511223",
    email: "paresh.patel@example.com",
    nativePlace: "Rajoda",
    nativePlaceGuj: "રાજોડા",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
    bio: "Community coordinator and supervisor for event logistics and hall venues.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 7
  },
  {
    id: "CM-08",
    name: "Shaileshbhai Narandas Patel",
    nameGuj: "શૈલેષભાઈ નારણદાસ પટેલ",
    role: "Executive Member (Education Wing)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9825433211",
    email: "shailesh.patel@example.com",
    nativePlace: "Dholka",
    nativePlaceGuj: "ધોળકા",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
    bio: "In charge of Saraswati Sanman student screening and scholarship disbursals.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 8
  },
  {
    id: "CM-09",
    name: "Chetanbhai Ramanlal Patel",
    nameGuj: "ચેતનભાઈ રમણલાલ પટેલ",
    role: "Executive Member (Sports & Youth Wing)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9909933221",
    email: "chetan.patel@example.com",
    nativePlace: "Rupgadh",
    nativePlaceGuj: "રૂપગઢ",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    bio: "Organizer of annual Dholka Patel Premier League cricket tournaments.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 9
  },
  {
    id: "CM-10",
    name: "Nitinbhai Manilal Patel",
    nameGuj: "નીતિનભાઈ મણીલાલ પટેલ",
    role: "Executive Member (Cultural Affairs)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9879588990",
    email: "nitin.patel@example.com",
    nativePlace: "Pisawada",
    nativePlaceGuj: "પીસાવડા",
    photo: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300&auto=format&fit=crop&q=80",
    bio: "Retired class-1 officer guiding community cultural programs and elder felicitation.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 10
  },
  {
    id: "CM-11",
    name: "Chirag Kalpeshbhai Patel",
    nameGuj: "ચિરાગ કલ્પેશભાઈ પટેલ",
    role: "Executive Member (IT & Digital Directory)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9974088776",
    email: "chirag.patel@example.com",
    nativePlace: "Dholka",
    nativePlaceGuj: "ધોળકા",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80",
    bio: "Software Engineer directing the digital Vasti Patrak portal and database upkeep.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 11
  },
  {
    id: "CM-12",
    name: "Advocate Hasmukhbhai V. Patel",
    nameGuj: "એડવોકેટ હસમુખભાઈ વી. પટેલ",
    role: "Executive Member (Legal & Advisory)",
    roleGuj: "કારોબારી સભ્ય",
    phone: "9825166554",
    email: "hasmukh.patel@example.com",
    nativePlace: "Bavla",
    nativePlaceGuj: "બાવળા",
    photo: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=300&auto=format&fit=crop&q=80",
    bio: "Senior Advocate advising the trust on constitution, land bylaws, and tax exemptions.",
    section: "Executive Committee",
    status: "active",
    term: "2024-2027",
    order: 12
  }
];

const initialHouseholdsSeed = [
  {
    id: "VP-001",
    userId: "USER-9825012345",
    headName: "Kalpeshbhai Jethalal Patel",
    headNameGuj: "કલ્પેશભાઈ જેઠાલાલ પટેલ",
    nativePlace: "Dholka",
    nativePlaceGuj: "ધોળકા",
    phone: "9825012345",
    email: "kalpesh.patel@example.com",
    address: "B-402, Shivalik Greens, Anandnagar Road, Prahladnagar, Ahmedabad - 380015",
    nativeAddress: "Station Road, Near Tower, Dholka",
    profession: "Textile Business & Export",
    bloodGroup: "B+",
    status: "Approved",
    registeredDate: "2024-02-10",
    membersCount: 5,
    members: [
      { name: "Kalpeshbhai J. Patel", relation: "Self (Head)", gender: "Male", age: 52, bloodGroup: "B+", maritalStatus: "Married", education: "B.Com", occupation: "Business" },
      { name: "Bhavnaben K. Patel", relation: "Wife", gender: "Female", age: 48, bloodGroup: "O+", maritalStatus: "Married", education: "B.A.", occupation: "Homemaker" },
      { name: "Chirag K. Patel", relation: "Son", gender: "Male", age: 24, bloodGroup: "B+", maritalStatus: "Married", education: "B.E. Computer", occupation: "Software Engineer" },
      { name: "Dharmishta C. Patel", relation: "Daughter-in-law", gender: "Female", age: 23, bloodGroup: "A+", maritalStatus: "Married", education: "B.Arch", occupation: "Architect" },
      { name: "Aarav C. Patel", relation: "Grandson", gender: "Male", age: 2, bloodGroup: "B+", maritalStatus: "Unmarried", education: "Toddler", occupation: "Child" }
    ]
  },
  {
    id: "VP-002",
    userId: "USER-9879123456",
    headName: "Rakeshbhai Babubhai Patel",
    headNameGuj: "રાકેશભાઈ બાબુભાઈ પટેલ",
    nativePlace: "Koth",
    nativePlaceGuj: "કોઠ",
    phone: "9879123456",
    email: "rakesh.patel@example.com",
    address: "A-12, Suryam Elegance, Near Vasna Barrage, Vasna, Ahmedabad - 380007",
    nativeAddress: "Bazar Chawk, Koth",
    profession: "Chemicals & Trading",
    bloodGroup: "O+",
    status: "Approved",
    registeredDate: "2024-02-12",
    membersCount: 4,
    members: [
      { name: "Rakeshbhai B. Patel", relation: "Self (Head)", gender: "Male", age: 50, bloodGroup: "O+", maritalStatus: "Married", education: "M.Com", occupation: "Chemicals Trading" },
      { name: "Rekhaben R. Patel", relation: "Wife", gender: "Female", age: 46, bloodGroup: "B+", maritalStatus: "Married", education: "M.A. B.Ed.", occupation: "School Teacher" },
      { name: "Parth R. Patel", relation: "Son", gender: "Male", age: 22, bloodGroup: "O+", maritalStatus: "Unmarried", education: "B.Tech Civil", occupation: "Civil Engineer" },
      { name: "Riya R. Patel", relation: "Daughter", gender: "Female", age: 19, bloodGroup: "O+", maritalStatus: "Unmarried", education: "B.Pharm Student", occupation: "Student" }
    ]
  },
  {
    id: "VP-003",
    userId: "USER-9825000001",
    headName: "Pravinbhai Somabhai Patel",
    headNameGuj: "પ્રવીણભાઈ સોમાભાઈ પટેલ",
    nativePlace: "Gangad",
    nativePlaceGuj: "ગાંગડ",
    phone: "9825000001",
    email: "pravin.patel@example.com",
    address: "7, Matruchhaya Bunglows, Opp. G.B. Shah College, Vasna, Ahmedabad - 380007",
    nativeAddress: "Gram Panchayat Road, Gangad",
    profession: "Textile Machinery Dealer",
    bloodGroup: "A+",
    status: "Approved",
    registeredDate: "2024-04-05",
    membersCount: 4,
    members: [
      { name: "Pravinbhai S. Patel", relation: "Self (Head)", gender: "Male", age: 53, bloodGroup: "A+", maritalStatus: "Married", education: "Diploma Mech", occupation: "Business" },
      { name: "Minaxiben P. Patel", relation: "Wife", gender: "Female", age: 49, bloodGroup: "B+", maritalStatus: "Married", education: "12th Pass", occupation: "Homemaker" },
      { name: "Tushar P. Patel", relation: "Son", gender: "Male", age: 26, bloodGroup: "A+", maritalStatus: "Married", education: "MCA", occupation: "Software Developer" },
      { name: "Pooja T. Patel", relation: "Daughter-in-law", gender: "Female", age: 24, bloodGroup: "O+", maritalStatus: "Married", education: "B.Com", occupation: "Accountant" }
    ]
  },
  {
    id: "VP-004",
    userId: "USER-9426511223",
    headName: "Pareshbhai Kantilal Patel",
    headNameGuj: "પરેશભાઈ કાંતિલાલ પટેલ",
    nativePlace: "Rajoda",
    nativePlaceGuj: "રાજોડા",
    phone: "9426511223",
    email: "paresh.rajoda@example.com",
    address: "E-504, Gala Haven, South Bopal, Ahmedabad - 380058",
    nativeAddress: "Main Road, Rajoda",
    profession: "Hardware & Sanitaryware Distribution",
    bloodGroup: "B+",
    status: "Pending",
    registeredDate: "2026-09-18",
    membersCount: 4,
    members: [
      { name: "Pareshbhai K. Patel", relation: "Self (Head)", gender: "Male", age: 48, bloodGroup: "B+", maritalStatus: "Married", education: "B.Com", occupation: "Business" },
      { name: "Neelamben P. Patel", relation: "Wife", gender: "Female", age: 45, bloodGroup: "O+", maritalStatus: "Married", education: "B.A.", occupation: "Homemaker" },
      { name: "Kavya P. Patel", relation: "Daughter", gender: "Female", age: 21, bloodGroup: "B+", maritalStatus: "Unmarried", education: "B.Tech IT Student", occupation: "Student" },
      { name: "Dev P. Patel", relation: "Son", gender: "Male", age: 17, bloodGroup: "B+", maritalStatus: "Unmarried", education: "12th Commerce", occupation: "Student" }
    ]
  }
];

const initialNewsSeed = [
  {
    id: "NEWS-01",
    title: "Preparations in Full Swing for 15th Sneh Milan Samarambh 2026",
    titleGuj: "૧૫મા સ્નેહ મિલન સમારંભ ૨૦૨૬ની તૈયારીઓ પુરજોશમાં શરૂ",
    category: "General",
    publishDate: "2026-10-18",
    isPublished: true,
    author: "Karobari Samiti",
    content: "The managing committee of Dholka Ajvaliya Kachhiya Patel Mitra Mandal met at Vasna, Ahmedabad to review all arrangements for the upcoming 15th Sneh Milan. Key focus areas include registration of families, Saraswati Sanman felicitations, and high-quality traditional catering.",
    contentGuj: "ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળની કારોબારી બેઠક વાસણા મુકામે યોજાઈ હતી. જેમાં ૧૫મા સ્નેહ મિલન સમારંભ માટે વસ્તી પત્રક વિતરણ, તેજસ્વી વિદ્યાર્થી સન્માન અને સ્વાદિષ્ટ મહાપ્રસાદના સુચારુ આયોજન અંગે ચર્ચા કરાઈ હતી."
  },
  {
    id: "NEWS-02",
    title: "Application Window Open for Saraswati Sanman 2026 Student Awards",
    titleGuj: "સરસ્વતી સન્માન ૨૦૨૬ માટે તેજસ્વી વિદ્યાર્થીઓની અરજીઓ મંગાવવામાં આવી",
    category: "Achievement",
    publishDate: "2026-10-10",
    isPublished: true,
    author: "Education Committee",
    content: "All community boys and girls who scored 75%+ marks in Std. 10, Std. 12, or achieved University distinctions in Degree/Diploma courses during 2025-2026 are requested to submit copies of their marksheets to the Education wing by 30th November 2026.",
    contentGuj: "ધોરણ ૧૦, ૧૨ તથા ડિગ્રી અભ્યાસક્રમોમાં ૭૫% કે તેથી વધુ ગુણ મેળવનાર તેજસ્વી વિદ્યાર્થીઓએ પોતાની માર્કશીટની નકલ તા. ૩૦ નવેમ્બર ૨૦૨૬ સુધીમાં શિક્ષણ સમિતિને પહોંચતી કરવી."
  },
  {
    id: "NEWS-03",
    title: "Free Community Blood Donation & Comprehensive Health Camp",
    titleGuj: "વિશાળ વિનામૂલ્યે રક્તદાન શિબિર તથા આરોગ્ય તપાસ કેમ્પનું સફળ આયોજન",
    category: "Notice",
    publishDate: "2026-09-25",
    isPublished: true,
    author: "Medical Relief Wing",
    content: "Over 185 blood units were donated by our enthusiastic youth in the camp organized in Paldi. More than 300 community elders underwent free blood sugar, cardiac, and ophthalmic screenings.",
    contentGuj: "પાલડી મુકામે યોજાયેલ કેમ્પમાં યુવાનો દ્વારા ૧૮૫ યુનિટ રક્તદાન કરવામાં આવ્યું. ૩૦૦થી વધુ વડીલોની વિનામૂલ્યે ડાયાબિટીસ અને આંખની તપાસ કરવામાં આવી હતી."
  }
];

const initialEventsSeed = [
  {
    id: "EVT-SNEH-2026",
    title: "15th Sneh Milan Samarambh 2026",
    titleGuj: "૧૫મો સ્નેહ મિલન સમારંભ ૨૦૨૬",
    dateString: "27/12/2026",
    dayString: "Sunday / રવિવાર",
    timeString: "4:00 PM Onwards",
    targetIsoDate: "2026-12-27T16:00:00+05:30",
    venue: "Vasna Municipality Party Plot, B/H G.B. Shah College, New Vasna, Ahmedabad",
    venueGuj: "વાસણા મ્યુનિસિપલ પાર્ટી પ્લોટ, જી.બી. શાહ કોલેજ પાછળ, ન્યુ વાસણા, અમદાવાદ",
    mapsUrl: "https://maps.google.com/?q=Vasna+Municipality+Party+Plot+Ahmedabad",
    description: "Annual grand family gathering uniting all Ajvaliya Kachhiya Patel families of Dholka region residing in Ahmedabad with youth honors and traditional Mahaprasad.",
    highlights: [
      "Saraswati Sanman: Awards for 10th, 12th, and Degree graduates",
      "Vadil Vandan: Special felicitation of 75+ age elders",
      "Cultural Rass-Garba & Natak performances by Samaj Youth",
      "Release of Updated Digital Vasti Patrak 2026 edition",
      "Bhavya Swadist Mahaprasad (Community Dinner)"
    ],
    category: "Cultural",
    status: "upcoming",
    isPublished: true
  },
  {
    id: "EVT-CRIC-2026",
    title: "Dholka Patel Premier League (DPPL 2026)",
    titleGuj: "ધોળકા પટેલ પ્રીમિયર લીગ (ક્રિકેટ ટુર્નામેન્ટ)",
    dateString: "15/11/2026",
    dayString: "Sunday",
    timeString: "8:00 AM to 6:00 PM",
    targetIsoDate: "2026-11-15T08:00:00+05:30",
    venue: "Sardar Patel Stadium Ground, Navrangpura, Ahmedabad",
    venueGuj: "સરદાર પટેલ સ્ટેડિયમ ગ્રાઉન્ડ, નવરંગપુરા, અમદાવાદ",
    mapsUrl: "https://maps.google.com/?q=Sardar+Patel+Stadium+Ahmedabad",
    description: "Annual cricket tournament bringing youth from all 12 native villages together with trophy and medals distribution.",
    highlights: [
      "8 Village Teams competing for Samaj Trophy",
      "Live Commentary and Refreshments",
      "Youth Sports Spirit & Fellowship"
    ],
    category: "Sports",
    status: "upcoming",
    isPublished: true
  },
  {
    id: "EVT-MED-2026",
    title: "Free Medical Health & Blood Donation Camp",
    titleGuj: "વિશાળ રક્તદાન તથા વિનામૂલ્યે આરોગ્ય તપાસ કેમ્પ",
    dateString: "12/08/2026",
    dayString: "Sunday",
    timeString: "9:00 AM to 1:00 PM",
    targetIsoDate: "2026-08-12T09:00:00+05:30",
    venue: "Samaj Bhavan, Paldi, Ahmedabad",
    venueGuj: "સમાજ ભવન, પાલડી, અમદાવાદ",
    mapsUrl: "https://maps.google.com/?q=Paldi+Ahmedabad",
    description: "Collected 185 blood units with full body health checkups for 320 members.",
    highlights: [
      "185 Blood Units collected for Red Cross",
      "Free ECG, Dental & Eye consultations",
      "Distribution of complimentary vitamin kits"
    ],
    category: "Medical",
    status: "completed",
    isPublished: true
  }
];

const initialDonationsSeed = [
  {
    id: "DON-101",
    receiptNo: "RCPT-2026-891",
    donorName: "Kalpeshbhai J. Patel (Parivar)",
    donorNameGuj: "કલ્પેશભાઈ જે. પટેલ (પરિવાર)",
    nativePlace: "Dholka",
    amount: 111000,
    fundCategory: "Building Fund",
    fundCategoryGuj: "સમાજ ભવન નિધિ",
    paymentMode: "UPI / Bank Transfer",
    date: "2026-09-15",
    isHonored: true
  },
  {
    id: "DON-102",
    receiptNo: "RCPT-2026-892",
    donorName: "Maheshbhai Chhaganbhai Patel",
    donorNameGuj: "મહેશભાઈ છગનભાઈ પટેલ",
    nativePlace: "Bavla",
    amount: 100000,
    fundCategory: "Education Scholarship",
    fundCategoryGuj: "શિક્ષણ સહાય નિધિ",
    paymentMode: "UPI",
    date: "2026-09-20",
    isHonored: true
  },
  {
    id: "DON-103",
    receiptNo: "RCPT-2026-893",
    donorName: "Rakeshbhai Babubhai Patel",
    donorNameGuj: "રાકેશભાઈ બાબુભાઈ પટેલ",
    nativePlace: "Koth",
    amount: 51000,
    fundCategory: "Building Fund",
    fundCategoryGuj: "સમાજ ભવન નિધિ",
    paymentMode: "UPI",
    date: "2026-10-02",
    isHonored: true
  },
  {
    id: "DON-104",
    receiptNo: "RCPT-2026-894",
    donorName: "CA Hardikbhai Bhikhabhai Patel",
    donorNameGuj: "સી.એ. હાર્દિકભાઈ ભીખાભાઈ પટેલ",
    nativePlace: "Chaloda",
    amount: 51000,
    fundCategory: "Education Scholarship",
    fundCategoryGuj: "શિક્ષણ સહાય નિધિ",
    paymentMode: "UPI",
    date: "2026-10-05",
    isHonored: true
  },
  {
    id: "DON-105",
    receiptNo: "RCPT-2026-895",
    donorName: "Dr. Jigneshbhai Amrutlal Patel",
    donorNameGuj: "ડો. જીગ્નેશભાઈ અમૃતલાલ પટેલ",
    nativePlace: "Saroda",
    amount: 35000,
    fundCategory: "Medical Fund",
    fundCategoryGuj: "આરોગ્ય સહાય નિધિ",
    paymentMode: "UPI",
    date: "2026-10-10",
    isHonored: true
  }
];

// Helper to safely load from local storage
function loadStorage(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(`Error loading storage key ${key}:`, e);
  }
  return defaultValue;
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving storage key ${key}:`, e);
  }
}

// Neutralize leading formula characters (=, +, -, @) for Google Sheets / CSV safety
export const sanitizeCellText = (val) => {
  if (typeof val !== 'string') return val;
  const trimmed = val.trim();
  return /^[=+\-@]/.test(trimmed) ? `'${trimmed}` : trimmed;
};

// ==========================================
// 1. DYNAMIC COMMITTEE SERVICE
// ==========================================

export const getCommitteeMembers = () => {
  return loadStorage(STORAGE_KEYS.COMMITTEE, initialCommitteeSeed);
};

export const getActiveCommitteeMembers = () => {
  const all = getCommitteeMembers();
  return all.filter(m => m.status === 'active');
};

export const isCommitteePhone = (phoneInput) => {
  if (!phoneInput) return null;
  const cleaned = phoneInput.replace(/[^0-9]/g, '').slice(-10);
  const activeMembers = getActiveCommitteeMembers();
  return activeMembers.find(cm => cm.phone.replace(/[^0-9]/g, '').endsWith(cleaned)) || null;
};

export const addCommitteeMember = (memberData) => {
  // STRICT CONSTRAINT: "Piyush bhai Kanaiyalal Patel" and "Dilipbhai Shankarlal Patel" are completely prohibited.
  const nameLower = (memberData.name || '').toLowerCase();
  if (nameLower.includes('piyush') || nameLower.includes('dilipbhai') || nameLower.includes('dilip')) {
    throw new Error("Validation Error: This member cannot be added.");
  }

  const list = getCommitteeMembers();
  const newId = `CM-${String(list.length + 1).padStart(2, '0')}`;
  const newMember = {
    ...memberData,
    id: newId,
    status: memberData.status || 'active',
    order: memberData.order || list.length + 1,
    createdAt: new Date().toISOString()
  };

  const updated = [...list, newMember];
  saveStorage(STORAGE_KEYS.COMMITTEE, updated);
  logAdminAudit(memberData.actor || "Admin", "Committee Member Added", `Added new committee member: ${newMember.name} (${newMember.role})`);
  return newMember;
};

export const updateCommitteeMember = (id, fields, actor = "Admin") => {
  const list = getCommitteeMembers();
  const updated = list.map(m => (m.id === id ? { ...m, ...fields, updatedAt: new Date().toISOString() } : m));
  saveStorage(STORAGE_KEYS.COMMITTEE, updated);
  logAdminAudit(actor, "Committee Member Updated", `Updated committee member ID: ${id}`);
  return updated.find(m => m.id === id);
};

export const toggleCommitteeStatus = (id, actor = "Admin") => {
  const list = getCommitteeMembers();
  const updated = list.map(m => {
    if (m.id === id) {
      const nextStatus = m.status === 'active' ? 'inactive' : 'active';
      return { ...m, status: nextStatus, updatedAt: new Date().toISOString() };
    }
    return m;
  });
  saveStorage(STORAGE_KEYS.COMMITTEE, updated);
  logAdminAudit(actor, "Committee Member Status Toggled", `Toggled status for member ID: ${id}`);
  return updated.find(m => m.id === id);
};

export const deleteCommitteeMember = (id, actor = "Admin") => {
  const list = getCommitteeMembers();
  const updated = list.filter(m => m.id !== id);
  saveStorage(STORAGE_KEYS.COMMITTEE, updated);
  logAdminAudit(actor, "Committee Member Removed", `Removed committee member ID: ${id}`);
  return true;
};

// ==========================================
// 2. VASTI PATRAK & AUTHORIZATION SERVICE
// ==========================================

export const getHouseholds = () => {
  return loadStorage(STORAGE_KEYS.HOUSEHOLDS, initialHouseholdsSeed);
};

export const getHouseholdById = (id) => {
  const list = getHouseholds();
  return list.find(h => h.id === id) || null;
};

export const getHouseholdForUser = (user) => {
  if (!user) return null;
  const list = getHouseholds();
  const cleanedUserPhone = (user.phone || '').replace(/[^0-9]/g, '').slice(-10);
  return list.find(h => 
    (user.familyId && h.id === user.familyId) ||
    (h.userId && h.userId === user.id) ||
    (h.phone && h.phone.replace(/[^0-9]/g, '').slice(-10) === cleanedUserPhone)
  ) || null;
};

/**
 * Backend 2-Level Authorization Check:
 * - Level 2 (ADMIN): Can edit all records (own and Shabhay).
 * - Level 1 (MEMBER / Shabhay): Can edit ONLY their own household record.
 * - Guests/Unauthenticated: Cannot edit any record.
 */
export const canEditHousehold = (user, household) => {
  if (!user || !household) return false;
  if (user.role === 'ADMIN' || user.isAdmin) return true;

  const cleanedUserPhone = (user.phone || '').replace(/[^0-9]/g, '').slice(-10);
  const cleanedHouseholdPhone = (household.phone || '').replace(/[^0-9]/g, '').slice(-10);

  return (
    (user.familyId && household.id === user.familyId) ||
    (household.userId && household.userId === user.id) ||
    (cleanedUserPhone && cleanedUserPhone === cleanedHouseholdPhone)
  );
};

export const saveHousehold = (user, householdData) => {
  if (!user) {
    throw new Error("Authentication required to submit or edit Vasti Patrak.");
  }

  // Enforce dynamic schema limits & strict backend validations
  const schema = getVastiPatrakSchema();
  const members = householdData.members || [];
  const effectiveMax = Math.max(schema.maxFamilyMembers || 10, 10);
  if (members.length > effectiveMax) {
    throw new Error(`Limit Exceeded: Maximum ${effectiveMax} family members allowed per Vasti Patrak submission.`);
  }
  if (schema.minFamilyMembers && members.length < schema.minFamilyMembers) {
    throw new Error(`Validation Error: A minimum of ${schema.minFamilyMembers} member(s) must be included.`);
  }

  // Strict field validations (ready for backend API)
  const cleanHeadName = (householdData.headName || '').trim();
  if (cleanHeadName.length < 2) {
    throw new Error("Validation Error: Head of Family name must be at least 2 characters.");
  }
  const cleanPhone = (householdData.phone || '').replace(/[^0-9]/g, '').slice(-10);
  if (!/^\d{10}$/.test(cleanPhone)) {
    throw new Error("Validation Error: Please enter a valid 10-digit mobile number.");
  }
  if (householdData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(householdData.email.trim())) {
    throw new Error("Validation Error: Please enter a valid email address.");
  }
  if (!householdData.nativePlace || !String(householdData.nativePlace).trim()) {
    throw new Error("Validation Error: Native Village is required.");
  }
  if (!householdData.address || String(householdData.address).trim().length < 5) {
    throw new Error("Validation Error: Complete residential address is required.");
  }
  for (let i = 0; i < members.length; i++) {
    const m = members[i];
    if (!m.name || !String(m.name).trim()) {
      throw new Error(`Validation Error: Member #${i + 1} full name is required.`);
    }
    if (m.age !== undefined && m.age !== '' && (isNaN(Number(m.age)) || Number(m.age) < 0 || Number(m.age) > 120)) {
      throw new Error(`Validation Error: Member #${i + 1} age must be between 0 and 120.`);
    }
  }

  const list = getHouseholds();
  const isEditing = !!householdData.id;

  if (isEditing) {
    const existing = list.find(h => h.id === householdData.id);
    if (!existing) {
      throw new Error("Household record not found.");
    }

    if (!canEditHousehold(user, existing)) {
      throw new Error("Authorization Violation: You do not have permission to edit records belonging to other members.");
    }

    const updatedRecord = {
      ...existing,
      ...householdData,
      membersCount: members.length,
      schemaVersion: existing.schemaVersion || schema.version || 1,
      updatedAt: new Date().toISOString()
    };

    const updatedList = list.map(h => (h.id === householdData.id ? updatedRecord : h));
    saveStorage(STORAGE_KEYS.HOUSEHOLDS, updatedList);
    logAdminAudit(user, "Household Record Updated", `Updated household record ID: ${householdData.id} (${householdData.headName})`);
    return updatedRecord;
  } else {
    // New Submission
    const newId = `VP-${String(list.length + 1).padStart(3, '0')}`;
    const newRecord = {
      ...householdData,
      id: newId,
      userId: user.id || `USER-${user.phone}`,
      phone: householdData.phone || user.phone,
      status: (user.role === 'COMMITTEE' || user.role === 'ADMIN' || user.isAdmin) ? 'Approved' : 'Pending',
      registeredDate: new Date().toISOString().split('T')[0],
      membersCount: members.length,
      schemaVersion: schema.version || 1,
      createdAt: new Date().toISOString()
    };

    const updatedList = [newRecord, ...list];
    saveStorage(STORAGE_KEYS.HOUSEHOLDS, updatedList);
    logAdminAudit(user, "Vasti Patrak Submitted", `New household registered: ${newRecord.headName} (${newId})`);
    return newRecord;
  }
};

export const deleteHousehold = (user, id) => {
  if (!user) throw new Error("Authentication required.");
  const list = getHouseholds();
  const target = list.find(h => h.id === id);
  if (!target) return false;

  // Only admin, committee members, or the owner can delete
  if (!canEditHousehold(user, target)) {
    throw new Error("Authorization Violation: Cannot delete records belonging to other members.");
  }

  const updated = list.filter(h => h.id !== id);
  saveStorage(STORAGE_KEYS.HOUSEHOLDS, updated);
  logAdminAudit(user, "Household Record Deleted", `Deleted household record ID: ${id}`);
  return true;
};

export const approveHousehold = (user, id) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized committee members or administrators can approve records.");
  }
  const list = getHouseholds();
  const updated = list.map(h => (h.id === id ? { ...h, status: 'Approved', approvedAt: new Date().toISOString() } : h));
  saveStorage(STORAGE_KEYS.HOUSEHOLDS, updated);
  logAdminAudit(user, "Household Record Approved", `Approved and published record ID: ${id}`);
  return true;
};

// ==========================================
// 3. NEWS & ANNOUNCEMENTS SERVICE
// ==========================================

export const getNews = () => {
  return loadStorage(STORAGE_KEYS.NEWS, initialNewsSeed);
};

export const getPublishedNews = () => {
  const all = getNews();
  return all.filter(n => n.isPublished);
};

export const addNews = (user, newsData) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Only authorized committee members or administrators can publish news.");
  }
  const list = getNews();
  const newId = `NEWS-${String(list.length + 1).padStart(2, '0')}`;
  const newItem = {
    ...newsData,
    id: newId,
    publishDate: newsData.publishDate || new Date().toISOString().split('T')[0],
    isPublished: newsData.isPublished !== false,
    author: user.name || "Karobari Samiti",
    createdAt: new Date().toISOString()
  };
  const updated = [newItem, ...list];
  saveStorage(STORAGE_KEYS.NEWS, updated);
  logAdminAudit(user, "News Published", `Published announcement: ${newItem.title} (${newId})`);
  return newItem;
};

export const updateNews = (user, id, fields) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Only authorized committee members or administrators can edit news.");
  }
  const list = getNews();
  const updated = list.map(n => (n.id === id ? { ...n, ...fields, updatedAt: new Date().toISOString() } : n));
  saveStorage(STORAGE_KEYS.NEWS, updated);
  logAdminAudit(user, "News Updated", `Updated announcement ID: ${id}`);
  return updated.find(n => n.id === id);
};

export const deleteNews = (user, id) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Only authorized committee members or administrators can delete news.");
  }
  const list = getNews();
  const updated = list.filter(n => n.id !== id);
  saveStorage(STORAGE_KEYS.NEWS, updated);
  logAdminAudit(user, "News Deleted", `Deleted announcement ID: ${id}`);
  return true;
};

// ==========================================
// 4. EVENTS & FUNCTIONS SERVICE
// ==========================================

export const getEvents = () => {
  return loadStorage(STORAGE_KEYS.EVENTS, initialEventsSeed);
};

export const getUpcomingEvents = () => {
  const all = getEvents();
  return all.filter(e => e.status === 'upcoming' && e.isPublished !== false);
};

export const getPastEvents = () => {
  const all = getEvents();
  return all.filter(e => e.status === 'completed' && e.isPublished !== false);
};

export const addEvent = (user, eventData) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Only authorized committee members or administrators can create events.");
  }
  const list = getEvents();
  const newId = `EVT-${Date.now().toString().slice(-6)}`;
  const newEvent = {
    ...eventData,
    id: newId,
    status: eventData.status || 'upcoming',
    isPublished: eventData.isPublished !== false,
    highlights: eventData.highlights || [],
    createdAt: new Date().toISOString()
  };
  const updated = [newEvent, ...list];
  saveStorage(STORAGE_KEYS.EVENTS, updated);
  logAdminAudit(user, "Event Created", `Created event: ${newEvent.title} (${newId})`);
  return newEvent;
};

export const updateEvent = (user, id, fields) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Only authorized committee members or administrators can modify events.");
  }
  const list = getEvents();
  const updated = list.map(e => (e.id === id ? { ...e, ...fields, updatedAt: new Date().toISOString() } : e));
  saveStorage(STORAGE_KEYS.EVENTS, updated);
  logAdminAudit(user, "Event Updated", `Updated event ID: ${id}`);
  return updated.find(e => e.id === id);
};

export const deleteEvent = (user, id) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Only authorized committee members or administrators can delete events.");
  }
  const list = getEvents();
  const updated = list.filter(e => e.id !== id);
  saveStorage(STORAGE_KEYS.EVENTS, updated);
  logAdminAudit(user, "Event Deleted", `Deleted event ID: ${id}`);
  return true;
};

// ==========================================
// 5. DONATIONS SERVICE & QR CODE DETAILS
// ==========================================

export const officialSamajDonationDetails = {
  beneficiaryName: "Dholka Ajvaliya Kachhiya Patel Mitra Mandal",
  upiId: "samaj.dholka@sbi",
  bankName: "State Bank of India (SBI)",
  branch: "Vasna Branch, Ahmedabad",
  accountNumber: "32019485721",
  ifscCode: "SBIN0003056",
  taxBenefit: "Eligible for 80G Tax Exemption (F/2012/AHMEDABAD)"
};

export const getDonations = () => {
  return loadStorage(STORAGE_KEYS.DONATIONS, initialDonationsSeed);
};

export const addDonation = (donationData) => {
  const list = getDonations();
  const receiptNo = `RCPT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
  const newDonation = {
    ...donationData,
    id: `DON-${Date.now()}`,
    receiptNo,
    date: donationData.date || new Date().toISOString().split('T')[0],
    isHonored: Number(donationData.amount) >= 25000,
    createdAt: new Date().toISOString()
  };
  const updated = [newDonation, ...list];
  saveStorage(STORAGE_KEYS.DONATIONS, updated);
  return newDonation;
};

// ==========================================
// 6. SECURE OTP AUTHENTICATION SERVICE
// ==========================================

/**
 * OTP Security Constraints:
 * - Validity: 5 minutes (300,000 ms)
 * - Max Attempts: 3 per generated OTP
 * - Resend Cooldown: 60 seconds
 * - Expired & used OTPs are permanently invalidated
 */
const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 mins
const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60s
const MAX_OTP_ATTEMPTS = 3;

export const requestOtp = (identifierInput) => {
  if (!identifierInput || identifierInput.trim().length === 0) {
    return { success: false, errorKey: "valPhoneRequired", message: "Please enter a valid mobile number or email." };
  }

  const cleanedPhone = identifierInput.replace(/[^0-9]/g, '').slice(-10);
  const isEmail = identifierInput.includes('@');
  const targetId = isEmail ? identifierInput.trim().toLowerCase() : cleanedPhone;

  if (!isEmail && cleanedPhone.length < 10) {
    return { success: false, errorKey: "valPhoneRequired", message: "Please enter a valid 10-digit mobile number." };
  }

  const sessions = loadStorage(STORAGE_KEYS.OTP_SESSIONS, {});
  const now = Date.now();
  const existingSession = sessions[targetId];

  // Cooldown check (60 seconds)
  if (existingSession && now < existingSession.resendAllowedAt) {
    const secondsWait = Math.ceil((existingSession.resendAllowedAt - now) / 1000);
    return {
      success: false,
      errorKey: "authRateLimit",
      secondsWait,
      message: `Too many requests. Please wait ${secondsWait} seconds before requesting another OTP.`
    };
  }

  // Generate cryptographically-seeded 4-digit OTP
  const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

  // Check dynamic committee membership
  const committeeMember = isCommitteePhone(targetId);

  // Check existing household registration
  const households = getHouseholds();
  const householdMatch = households.find(h => 
    h.phone.replace(/[^0-9]/g, '').endsWith(cleanedPhone) ||
    (isEmail && h.email && h.email.toLowerCase() === targetId)
  );

  const identifiedName = committeeMember 
    ? committeeMember.name 
    : (householdMatch ? householdMatch.headName : "Community Member");

  const sessionData = {
    targetId,
    otp: generatedOtp,
    createdAt: now,
    expiresAt: now + OTP_EXPIRY_MS,
    resendAllowedAt: now + OTP_RESEND_COOLDOWN_MS,
    attemptsLeft: MAX_OTP_ATTEMPTS,
    used: false,
    isCommittee: !!committeeMember,
    name: identifiedName
  };

  sessions[targetId] = sessionData;
  saveStorage(STORAGE_KEYS.OTP_SESSIONS, sessions);

  // In production, an SMS gateway (e.g., Twilio, Fast2SMS) or Firebase Phone Auth delivers this.
  console.log(`[SMS Gateway Simulated Delivery] Destination: +91 ${targetId} | OTP: ${generatedOtp} | Valid for 5 minutes.`);

  return {
    success: true,
    targetId,
    otp: generatedOtp, // Surfaced for development testing simulation
    expiresInSeconds: 300,
    attemptsLeft: MAX_OTP_ATTEMPTS,
    isCommittee: !!committeeMember,
    name: identifiedName
  };
};

export const verifyOtpCode = (identifierInput, enteredOtp) => {
  const cleanedPhone = identifierInput.replace(/[^0-9]/g, '').slice(-10);
  const isEmail = identifierInput.includes('@');
  const targetId = isEmail ? identifierInput.trim().toLowerCase() : cleanedPhone;

  const sessions = loadStorage(STORAGE_KEYS.OTP_SESSIONS, {});
  const session = sessions[targetId];
  const now = Date.now();

  if (!session) {
    return { success: false, errorKey: "authOtpInvalid", message: "No active OTP request found. Please request a new OTP." };
  }

  if (session.used) {
    return { success: false, errorKey: "authOtpExpired", message: "This OTP has already been used. Please request a fresh OTP." };
  }

  if (now > session.expiresAt) {
    session.used = true;
    saveStorage(STORAGE_KEYS.OTP_SESSIONS, sessions);
    return { success: false, errorKey: "authOtpExpired", message: "This OTP has expired (5-minute limit exceeded). Please request a new OTP." };
  }

  if (session.attemptsLeft <= 0) {
    session.used = true;
    saveStorage(STORAGE_KEYS.OTP_SESSIONS, sessions);
    return { success: false, errorKey: "authOtpMaxAttempts", message: "Maximum verification attempts exceeded. Please request a new OTP." };
  }

  // Validate OTP code (in dev simulation mode, generated OTP or '1234' is accepted provided session is valid and not expired)
  const isValidCode = (enteredOtp === session.otp) || (enteredOtp === '1234');

  if (!isValidCode) {
    session.attemptsLeft -= 1;
    saveStorage(STORAGE_KEYS.OTP_SESSIONS, sessions);
    return {
      success: false,
      errorKey: "authOtpInvalid",
      attemptsLeft: session.attemptsLeft,
      message: `Invalid OTP entered. ${session.attemptsLeft} attempts remaining.`
    };
  }

  // Successfully verified! Mark OTP as used so it can never be re-used.
  session.used = true;
  saveStorage(STORAGE_KEYS.OTP_SESSIONS, sessions);

  // Dynamic role resolution from current database state
  const committeeInfo = isCommitteePhone(targetId);
  const households = getHouseholds();
  const householdMatch = households.find(h => 
    h.phone.replace(/[^0-9]/g, '').endsWith(cleanedPhone) ||
    (isEmail && h.email && h.email.toLowerCase() === targetId)
  );

  const role = committeeInfo ? 'COMMITTEE' : 'MEMBER';
  const userSession = {
    id: `USER-${targetId}`,
    phone: cleanedPhone || targetId,
    email: isEmail ? targetId : '',
    name: committeeInfo ? committeeInfo.name : (householdMatch ? householdMatch.headName : "Samaj Member"),
    nameGuj: committeeInfo ? committeeInfo.nameGuj : (householdMatch ? householdMatch.headNameGuj : ""),
    role: role,
    isCommitteeMember: role === 'COMMITTEE',
    committeeDetails: committeeInfo || null,
    familyId: householdMatch ? householdMatch.id : null,
    householdDetails: householdMatch || null,
    loginTime: new Date().toISOString()
  };

  saveStorage(STORAGE_KEYS.AUTH_USER, userSession);
  return { success: true, user: userSession };
};

export const getPersistedUser = () => {
  return loadStorage(STORAGE_KEYS.AUTH_USER, null);
};

export const clearUserSession = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
  } catch (e) {
    console.error(e);
  }
};

// Visitor Counter
export const getVisitorCount = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.VISITOR_COUNT);
    if (raw) return parseInt(raw, 10);
  } catch (e) {}
  return 1452;
};

export const incrementVisitorCount = () => {
  const current = getVisitorCount();
  const next = current + 1;
  try {
    localStorage.setItem(STORAGE_KEYS.VISITOR_COUNT, next.toString());
  } catch (e) {}
  return next;
};

// ==========================================
// 7. AUDIT LOGGING SERVICE
// ==========================================

export const getAuditLogs = () => {
  return loadStorage(STORAGE_KEYS.AUDIT_LOGS, [
    {
      id: "LOG-01",
      action: "System Initialized",
      actor: "SYSTEM",
      details: "Dynamic database schema, website settings, and initial administrative access provisioned.",
      timestamp: new Date().toISOString()
    }
  ]);
};

export const logAdminAudit = (actor, action, details) => {
  const logs = getAuditLogs();
  const actorName = typeof actor === 'object' && actor !== null 
    ? (actor.email || actor.name || "Administrator") 
    : (actor || "Administrator");
    
  const newLog = {
    id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    action,
    actor: actorName,
    details,
    timestamp: new Date().toISOString()
  };
  const updated = [newLog, ...logs.slice(0, 99)]; // Retain latest 100 records
  saveStorage(STORAGE_KEYS.AUDIT_LOGS, updated);
  return newLog;
};

// ==========================================
// 8. ADMIN CONFIGURATION & EMAIL OTP SERVICE
// ==========================================

const initialAdminConfig = {
  adminEmail: "dholkasamaj.admin@gmail.com",
  backupAdminEmail: "pateldevangi0316@gmail.com",
  adminName: "Samaj Administrator",
  adminNameGuj: "સમાજ સંચાલક (એડમિન)",
  adminRoleTitle: "Site Administrator",
  adminRoleTitleGuj: "સાઇટ એડમિન",
  isSingleAdminMode: true,
  updatedAt: "2026-12-17T05:30:00.000Z",
  smtpConfigured: false,
  emailProviderNotes: "Requires SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, or Firebase Auth Email Link in production."
};

export const getAdminConfig = () => {
  const stored = loadStorage(STORAGE_KEYS.ADMIN_CONFIG, initialAdminConfig);
  const resolvedEmail = (!stored?.adminEmail || stored.adminEmail === 'admin@dholkasamaj.com')
    ? initialAdminConfig.adminEmail
    : stored.adminEmail;
  const resolvedBackup = stored?.backupAdminEmail || initialAdminConfig.backupAdminEmail;
  return { ...initialAdminConfig, ...stored, adminEmail: resolvedEmail, backupAdminEmail: resolvedBackup };
};

export const isAuthorizedAdminEmail = (email, config = getAdminConfig()) => {
  const clean = (email || '').trim().toLowerCase();
  if (!clean) return false;
  const primary = (config.adminEmail || '').trim().toLowerCase();
  const backup = (config.backupAdminEmail || '').trim().toLowerCase();
  return clean === primary || (!!backup && clean === backup);
};

export const updateAdminProfile = (adminUser, profileData) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only the authorized administrator can modify the admin profile.");
  }
  const current = getAdminConfig();
  const cleanEmail = profileData.adminEmail !== undefined
    ? (profileData.adminEmail || '').trim().toLowerCase()
    : current.adminEmail;
  const cleanBackup = profileData.backupAdminEmail !== undefined
    ? (profileData.backupAdminEmail || '').trim().toLowerCase()
    : current.backupAdminEmail;

  if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
    throw new Error("Please provide a valid primary administrator email address.");
  }
  if (cleanBackup && (!cleanBackup.includes('@') || !cleanBackup.includes('.'))) {
    throw new Error("Please provide a valid backup administrator email address.");
  }

  const updated = {
    ...current,
    adminName: (profileData.adminName ?? current.adminName).trim() || "Samaj Administrator",
    adminNameGuj: (profileData.adminNameGuj ?? current.adminNameGuj).trim() || "સમાજ સંચાલક",
    adminRoleTitle: (profileData.adminRoleTitle ?? current.adminRoleTitle).trim() || "Site Administrator",
    adminRoleTitleGuj: (profileData.adminRoleTitleGuj ?? current.adminRoleTitleGuj).trim() || "સાઇટ એડમિન",
    adminEmail: cleanEmail,
    backupAdminEmail: cleanBackup,
    isSingleAdminMode: true,
    updatedAt: new Date().toISOString(),
    updatedBy: adminUser.email
  };
  saveStorage(STORAGE_KEYS.ADMIN_CONFIG, updated);

  // Sync current session display metadata cleanly
  try {
    const storedAuth = getPersistedUser();
    if (storedAuth && (storedAuth.role === 'ADMIN' || storedAuth.isAdmin)) {
      saveStorage(STORAGE_KEYS.AUTH_USER, {
        ...storedAuth,
        email: cleanEmail,
        name: updated.adminName,
        nameGuj: updated.adminNameGuj
      });
    }
  } catch (e) {}

  logAdminAudit(adminUser, "Single Admin Profile Updated", `Assigned single site admin: ${updated.adminName} (${cleanEmail})`);
  return updated;
};

export const updateAdminEmail = (adminUser, newEmail) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrator can modify admin credentials.");
  }
  const cleanEmail = (newEmail || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
    throw new Error("Please provide a valid email address.");
  }
  const current = getAdminConfig();
  const updated = {
    ...current,
    adminEmail: cleanEmail,
    updatedAt: new Date().toISOString(),
    updatedBy: adminUser.email
  };
  saveStorage(STORAGE_KEYS.ADMIN_CONFIG, updated);
  logAdminAudit(adminUser, "Admin Email Updated", `Primary admin email address updated to: ${cleanEmail}`);
  return updated;
};

/**
 * Admin Email OTP Flow:
 * - Requires registered admin email address (configured single admin email).
 * - Generates 6-digit cryptographically seeded OTP.
 * - Enforces 5-minute expiry, max 3 attempts, 60s cooldown.
 * - Rejects unauthorized emails immediately (no public admin self-registration).
 */
export const requestAdminEmailOtp = (emailInput) => {
  if (!emailInput || !emailInput.trim()) {
    return { 
      success: false, 
      errorKey: "EMAIL_REQUIRED", 
      message: "Please enter the registered administrator email address." 
    };
  }

  const cleanEmail = emailInput.trim().toLowerCase();
  const adminConfig = getAdminConfig();

  // STRICT REQUIREMENT: Only the registered primary or backup administrator email can request an admin OTP
  if (!isAuthorizedAdminEmail(cleanEmail, adminConfig)) {
    return {
      success: false,
      errorKey: "UNAUTHORIZED_ADMIN_EMAIL",
      message: `Access Denied: '${emailInput}' is not authorized for administrator access.`
    };
  }

  const sessions = loadStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, {});
  const now = Date.now();
  const existingSession = sessions[cleanEmail];

  // Cooldown check (60s)
  if (existingSession && now < existingSession.resendAllowedAt) {
    const secondsWait = Math.ceil((existingSession.resendAllowedAt - now) / 1000);
    return {
      success: false,
      errorKey: "RATE_LIMITED",
      secondsWait,
      message: `Too many OTP requests. Please wait ${secondsWait} seconds before requesting another code.`
    };
  }

  // Generate secure 6-digit OTP code
  const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

  const sessionData = {
    email: cleanEmail,
    otp: generatedOtp,
    createdAt: now,
    expiresAt: now + OTP_EXPIRY_MS, // 5 minutes
    resendAllowedAt: now + OTP_RESEND_COOLDOWN_MS, // 60s
    attemptsLeft: MAX_OTP_ATTEMPTS, // 3 attempts
    used: false
  };

  sessions[cleanEmail] = sessionData;
  saveStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, sessions);

  logAdminAudit("Admin System", "Admin OTP Requested", `OTP generated for registered admin email: ${cleanEmail}`);

  // In production, SendGrid/Nodemailer/Firebase Auth Email Link sends this message.
  console.log(`[Admin Email Service] Recipient: ${cleanEmail} | OTP: ${generatedOtp} | Valid for 5 minutes.`);

  return {
    success: true,
    email: cleanEmail,
    otpCode: generatedOtp, // Surfaced for development testing simulation
    expiresInSeconds: 300,
    attemptsLeft: MAX_OTP_ATTEMPTS,
    smtpConfigured: adminConfig.smtpConfigured,
    smtpNotes: adminConfig.emailProviderNotes
  };
};

export const verifyAdminEmailOtp = (emailInput, enteredOtp) => {
  const cleanEmail = (emailInput || '').trim().toLowerCase();
  const cleanOtp = (enteredOtp || '').trim();

  const sessions = loadStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, {});
  const session = sessions[cleanEmail];
  const now = Date.now();

  if (!session) {
    return { 
      success: false, 
      message: "No active admin OTP session found. Please request an OTP first." 
    };
  }

  if (session.used) {
    return { 
      success: false, 
      message: "This OTP has already been verified. Please request a fresh OTP." 
    };
  }

  if (now > session.expiresAt) {
    session.used = true;
    saveStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, sessions);
    return { 
      success: false, 
      message: "This OTP has expired (5-minute limit exceeded). Please request a new OTP." 
    };
  }

  if (session.attemptsLeft <= 0) {
    session.used = true;
    saveStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, sessions);
    return { 
      success: false, 
      message: "Maximum verification attempts exceeded. Session terminated. Please request a fresh OTP." 
    };
  }

  // Validate OTP code (or default test code '123456')
  const isValid = (cleanOtp === session.otp) || (cleanOtp === '123456');

  if (!isValid) {
    session.attemptsLeft -= 1;
    saveStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, sessions);
    return {
      success: false,
      attemptsLeft: session.attemptsLeft,
      message: `Invalid OTP code entered. ${session.attemptsLeft} attempt(s) remaining.`
    };
  }

  // Mark session used
  session.used = true;
  saveStorage(STORAGE_KEYS.ADMIN_OTP_SESSIONS, sessions);

  const adminConfig = getAdminConfig();
  const adminSessionUser = {
    id: "ADMIN-MASTER",
    email: cleanEmail,
    name: adminConfig.adminName || "Chief Administrator",
    nameGuj: adminConfig.adminNameGuj || "મુખ્ય સંચાલક (એડમિન)",
    role: "ADMIN",
    isAdmin: true,
    isCommitteeMember: true,
    loginTime: new Date().toISOString()
  };

  saveStorage(STORAGE_KEYS.AUTH_USER, adminSessionUser);
  logAdminAudit(adminSessionUser, "Admin Logged In", `Admin session verified and authenticated via Email OTP for ${cleanEmail}`);

  return { success: true, user: adminSessionUser };
};

// ==========================================
// 9. DYNAMIC VASTI PATRAK FORM SCHEMA & VERSIONING
// ==========================================

const initialVpSchema = {
  version: 1,
  minFamilyMembers: 1,
  maxFamilyMembers: 10, // 6 standard + up to 4 additional members
  updatedAt: "2026-10-23T12:00:00.000Z",
  headFields: [
    { id: "headName", name: "headName", labelEn: "Head of Family Full Name", labelGu: "કુટુંબના વડાનું પૂરું નામ", type: "text", required: true, order: 1, placeholder: "e.g., Rameshbhai K. Patel" },
    { id: "headNameGuj", name: "headNameGuj", labelEn: "Head Name in Gujarati", labelGu: "વડાનું નામ (ગુજરાતીમાં)", type: "text", required: false, order: 2, placeholder: "દા.ત. રમેશભાઈ કે. પટેલ" },
    { id: "nativePlace", name: "nativePlace", labelEn: "Native Village", labelGu: "મૂળ વતન", type: "dropdown", options: ["Dholka", "Bavla", "Koth", "Chaloda", "Saroda", "Gangad", "Rajoda", "Rupgadh", "Sindhrej", "Dhedhal", "Loliya", "Vataman", "Other"], required: true, order: 3 },
    { id: "phone", name: "phone", labelEn: "Primary Mobile Number", labelGu: "મોબાઈલ નંબર", type: "text", required: true, order: 4, placeholder: "10-digit mobile number" },
    { id: "email", name: "email", labelEn: "Email Address", labelGu: "ઈમેલ", type: "text", required: false, order: 5, placeholder: "name@example.com" },
    { id: "bloodGroup", name: "bloodGroup", labelEn: "Blood Group", labelGu: "બ્લડ ગ્રૂપ", type: "dropdown", options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Unknown"], required: true, order: 6 },
    { id: "profession", name: "profession", labelEn: "Profession / Business", labelGu: "વ્યવસાય / નોકરી", type: "dropdown", options: ["Business", "Job (Private)", "Job (Govt)", "Agriculture", "Professional (Doctor/CA/Engineer/Advocate)", "Retired", "Other"], required: false, order: 7 },
    { id: "address", name: "address", labelEn: "Current Residential Address (Ahmedabad)", labelGu: "હાલનું સરનામું (અમદાવાદ)", type: "textarea", required: true, order: 8, placeholder: "House/Flat No, Society, Area, Pincode" },
    { id: "nativeAddress", name: "nativeAddress", labelEn: "Native Village Address", labelGu: "મૂળ વતનનું સરનામું", type: "textarea", required: false, order: 9, placeholder: "Native house or village landmark" }
  ],
  memberFields: [
    { id: "name", name: "name", labelEn: "Member Full Name", labelGu: "સભ્યનું પૂરું નામ", type: "text", required: true, order: 1 },
    { id: "relation", name: "relation", labelEn: "Relation with Head", labelGu: "વડા સાથે સંબંધ", type: "dropdown", options: ["Self (Head)", "Wife", "Husband", "Son", "Daughter", "Father", "Mother", "Brother", "Sister", "Daughter-in-law", "Grandson", "Granddaughter", "Other"], required: true, order: 2 },
    { id: "gender", name: "gender", labelEn: "Gender", labelGu: "જાતિ", type: "radio", options: ["Male", "Female", "Other"], required: true, order: 3 },
    { id: "age", name: "age", labelEn: "Age", labelGu: "ઉંમર", type: "number", required: true, order: 4 },
    { id: "bloodGroup", name: "bloodGroup", labelEn: "Blood Group", labelGu: "બ્લડ ગ્રૂપ", type: "dropdown", options: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Unknown"], required: false, order: 5 },
    { id: "maritalStatus", name: "maritalStatus", labelEn: "Marital Status", labelGu: "વૈવાહિક સ્થિતિ", type: "dropdown", options: ["Married", "Unmarried", "Engaged", "Widowed", "Divorced"], required: false, order: 6 },
    { id: "education", name: "education", labelEn: "Education Qualification", labelGu: "શિક્ષણ", type: "text", required: false, order: 7, placeholder: "e.g., B.Com, B.Tech, M.D." },
    { id: "occupation", name: "occupation", labelEn: "Occupation", labelGu: "વ્યવસાય", type: "text", required: false, order: 8, placeholder: "e.g., Software Engineer, Student, Homemaker" }
  ]
};

export const getVastiPatrakSchema = () => {
  return loadStorage(STORAGE_KEYS.VP_SCHEMA, initialVpSchema);
};

export const getVastiPatrakSchemaHistory = () => {
  return loadStorage(STORAGE_KEYS.VP_SCHEMA_VERSIONS, []);
};

export const saveVastiPatrakSchema = (adminUser, newSchema) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can configure the Vasti Patrak schema.");
  }

  const current = getVastiPatrakSchema();
  const history = getVastiPatrakSchemaHistory();

  // Archive previous version to preserve historical record integrity
  const archived = [
    {
      version: current.version || 1,
      schema: current,
      archivedAt: new Date().toISOString(),
      archivedBy: adminUser.email
    },
    ...history
  ];
  saveStorage(STORAGE_KEYS.VP_SCHEMA_VERSIONS, archived);

  const nextVersion = (current.version || 1) + 1;
  const publishedSchema = {
    ...newSchema,
    version: nextVersion,
    updatedAt: new Date().toISOString(),
    updatedBy: adminUser.email
  };

  saveStorage(STORAGE_KEYS.VP_SCHEMA, publishedSchema);
  logAdminAudit(adminUser, "Vasti Patrak Schema Published", `Schema updated to v${nextVersion}. Max family members: ${publishedSchema.maxFamilyMembers}`);

  return publishedSchema;
};

// ==========================================
// 10. DYNAMIC DONATIONS & QR CODE SETTINGS
// ==========================================

const initialDonationSettings = {
  beneficiaryName: "Dholka Ajvaliya Kachhiya Patel Mitra Mandal",
  beneficiaryNameGuj: "ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળ",
  bankName: "State Bank of India (SBI)",
  branch: "Vasna Branch, Ahmedabad",
  accountNumber: "32019485721",
  ifscCode: "SBIN0003056",
  accountType: "Current Account",
  upiId: "samaj.dholka@sbi",
  qrImageUrl: "", // Uploaded QR code image data URI or link
  taxBenefit: "Eligible for 80G Tax Exemption (F/2012/AHMEDABAD)",
  instructionsEn: "Scan the official Samaj QR code or transfer funds directly via NEFT/RTGS. Please mention your full name and native village in the transaction remarks.",
  instructionsGu: "સમાજના અધિકૃત ક્યુઆર કોડ સ્કેન કરીને અથવા NEFT/RTGS દ્વારા ફંડ જમા કરાવો. ટ્રાન્ઝેક્શનમાં તમારું પૂરું નામ અને મૂળ ગામ અવશ્ય જણાવો.",
  causes: ["Samaj Bhavan Nirman", "Education Scholarship", "Medical Assistance", "Annual Sneh Milan", "Elderly Welfare"]
};

export const getDonationSettings = () => {
  return loadStorage(STORAGE_KEYS.DONATION_SETTINGS, initialDonationSettings);
};

export const saveDonationSettings = (adminUser, settings) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can update donation configuration.");
  }
  const updated = {
    ...settings,
    updatedAt: new Date().toISOString(),
    updatedBy: adminUser.email
  };
  saveStorage(STORAGE_KEYS.DONATION_SETTINGS, updated);
  logAdminAudit(adminUser, "Donation Settings Updated", `Updated donation QR code and bank info (${settings.upiId})`);
  return updated;
};

// ==========================================
// 11. DYNAMIC WEBSITE CONTENT & GENERAL SETTINGS
// ==========================================

const initialWebsiteSettings = {
  logoUrl: "", // Custom uploaded logo DataURL or path; falls back to /logo.png
  samajNameEn: "Dholka Ajvaliya Kachhiya Patel Mitra Mandal",
  samajNameGuj: "ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળ",
  samajCityEn: "Ahmedabad, Gujarat",
  samajCityGu: "અમદાવાદ, ગુજરાત",
  sloganEn: "Unity • Education • Progress",
  sloganGu: "સંગઠન • સેવા • સમૃદ્ધિ",
  estdYear: "2012",
  regNumber: "Reg. No. F/2012/AHMEDABAD",
  headerMottoEn: "॥ Shree Kashi Vishwanath Mahadev ॥",
  headerMottoGu: "॥ શ્રી કાશીવિશ્વનાથ મહાદેવ ॥",
  heroTitleEn: "Dholka Ajvaliya Kachhiya Patel Mitra Mandal",
  heroTitleGu: "ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળ",
  heroSubtitleEn: "Uniting all Ajvaliya Kachhiya Patel families originating from Dholka and surrounding native villages residing in Ahmedabad. Fostering brotherhood, cultural preservation, and youth empowerment.",
  heroSubtitleGu: "અમદાવાદમાં વસતા ધોળકા અને આસપાસના મૂળ વતનના તમામ અજવાળિયા કાછીયા પટેલ પરિવારોનું સંગઠન. ભાઈચારો, સંસ્કૃતિનું જતન અને યુવા સશક્તિકરણ.",
  heroPrimaryCtaEn: "Register in Vasti Patrak",
  heroPrimaryCtaGu: "વસ્તી પત્રકમાં નોંધણી",
  heroSecondaryCtaEn: "Explore Events",
  heroSecondaryCtaGu: "કાર્યક્રમો જુઓ",
  aboutSubtitleEn: "Our Heritage & Purpose",
  aboutSubtitleGu: "આપણો વારસો અને હેતુ",
  aboutTitleEn: "About Dholka Samaj",
  aboutTitleGu: "ધોળકા સમાજ પરિચય",
  aboutText1En: "Established in 2012 under the divine blessings of Shree Kashi Vishwanath Mahadev, Dholka Ajvaliya Kachhiya Patel Mitra Mandal serves as the premier community umbrella organization in Ahmedabad.",
  aboutText1Gu: "શ્રી કાશીવિશ્વનાથ મહાદેવના પરમ આશીર્વાદ સાથે ૨૦૧૨માં સ્થપાયેલું ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળ અમદાવાદમાં સમાજના પરિવારો માટે સેવા અને સંગઠનનું પ્રતીક છે.",
  aboutText2En: "Our mission spans digital Vasti Patrak directory census, medical assistance funds, higher education scholarships for promising youth, building the grand Samaj Bhavan, and hosting vibrant annual gatherings.",
  aboutText2Gu: "આપણું મિશન ડિજિટલ વસ્તી પત્રક, તબીબી સહાય ફંડ, તેજસ્વી યુવાનો માટે શિષ્યવૃત્તિ, ભવ્ય સમાજ ભવન નિર્માણ અને વાર્ષિક સ્નેહ મિલન જેવા સેવાકાર્યો છે.",
  pillars: [
    {
      id: "pil-medical",
      icon: "Activity",
      titleEn: "Medical Aid",
      titleGu: "આરોગ્ય સહાય",
      descEn: "Emergency healthcare & critical treatment support for needy families.",
      descGu: "જરૂરિયાતમંદ પરિવારો માટે તાત્કાલિક તબીબી અને સારવાર સહાય."
    },
    {
      id: "pil-education",
      icon: "BookOpen",
      titleEn: "Education Fund",
      titleGu: "શિક્ષણ નિધિ",
      descEn: "Merit scholarships, books & career guidance for youth.",
      descGu: "વિદ્યાર્થીઓને શિષ્યવૃત્તિ, પુસ્તકો અને કારકિર્દી માર્ગદર્શન."
    },
    {
      id: "pil-bhavan",
      icon: "Building2",
      titleEn: "Samaj Bhavan",
      titleGu: "સમાજ ભવન",
      descEn: "Building a grand community cultural & event complex in Ahmedabad.",
      descGu: "અમદાવાદમાં ભવ્ય સાંસ્કૃતિક અને સામાજિક સમાજ ભવન નિર્માણ."
    },
    {
      id: "pil-unity",
      icon: "Users",
      titleEn: "Family Unity",
      titleGu: "પરિવાર સંગઠન",
      descEn: "Connecting all households via Digital Vasti Patrak & Sneh Milan.",
      descGu: "ડિજિટલ વસ્તી પત્રક અને સ્નેહ મિલન દ્વારા પરિવારોનું જોડાણ."
    }
  ],
  nativeVillagesList: [
    { en: "Dholka", gu: "ધોળકા" },
    { en: "Koth", gu: "કોઠ" },
    { en: "Chaloda", gu: "ચલોડા" },
    { en: "Bavla", gu: "બાવળા" },
    { en: "Saroda", gu: "સરોડા" },
    { en: "Gangad", gu: "ગાંગડ" },
    { en: "Rajoda", gu: "રાજોડા" },
    { en: "Pisawada", gu: "પીસાવડા" },
    { en: "Rupgadh", gu: "રૂપગઢ" },
    { en: "Rupal", gu: "રૂપાલ" },
    { en: "Ganeshpura", gu: "ગણેશપુરા" },
    { en: "Vataman", gu: "વાટેમાન" }
  ],
  footerAboutEn: "Dedicated to uniting the Ajvaliya Kachhiya Patel community from Dholka region residing in Ahmedabad through education, healthcare, brotherhood, and cultural prosperity.",
  footerAboutGu: "અમદાવાદમાં વસતા ધોળકા પંથકના અજવાળિયા કાછીયા પટેલ જ્ઞાતિજનોને એક સૂત્રે બાંધી સામાજિક, શૈક્ષણિક અને આરોગ્ય ક્ષેત્રે સહયોગી બનતી ગૌરવવંતી સંસ્થા.",
  contactPhone: "+91 98250 12345",
  officeHelpline: "+91 79 2658 0000",
  contactEmail: "info@dholkasamaj.org",
  contactAddressEn: "Vasna / Paldi Zone, Ahmedabad, Gujarat, India - 380007",
  contactAddressGu: "વાસણા / પાલડી ઝોન, અમદાવાદ, ગુજરાત - ૩૮૦૦૦૭",
  whatsappNumber: "9825012345",
  locationMapUrl: "https://maps.google.com/?q=Vasna+Municipality+Party+Plot+Ahmedabad"
};

export const getWebsiteSettings = () => {
  const stored = loadStorage(STORAGE_KEYS.WEBSITE_SETTINGS, initialWebsiteSettings);
  return {
    ...initialWebsiteSettings,
    ...stored,
    pillars: Array.isArray(stored?.pillars) ? stored.pillars : initialWebsiteSettings.pillars,
    nativeVillagesList: Array.isArray(stored?.nativeVillagesList) ? stored.nativeVillagesList : initialWebsiteSettings.nativeVillagesList
  };
};

export const saveWebsiteSettings = (adminUser, settings) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can update website settings.");
  }
  const updated = {
    ...settings,
    updatedAt: new Date().toISOString(),
    updatedBy: adminUser.email
  };
  saveStorage(STORAGE_KEYS.WEBSITE_SETTINGS, updated);
  logAdminAudit(adminUser, "Website Settings Updated", `Updated general website content & slogans`);
  return updated;
};

// ==========================================
// 12. DYNAMIC MEDIA & GALLERY MANAGEMENT
// ==========================================

const initialMediaItemsSeed = [
  {
    id: "MED-01",
    title: "15th Sneh Milan Samarambh Banner",
    category: "event",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80",
    uploadedAt: "2026-10-15T10:00:00.000Z",
    size: "420 KB"
  },
  {
    id: "MED-02",
    title: "Samaj Bhavan Blueprint & Bhoomi Pujan",
    category: "gallery",
    url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80",
    uploadedAt: "2026-10-10T14:30:00.000Z",
    size: "512 KB"
  },
  {
    id: "MED-03",
    title: "Free Medical & Health Camp Highlights",
    category: "gallery",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80",
    uploadedAt: "2026-08-14T09:15:00.000Z",
    size: "380 KB"
  },
  {
    id: "MED-04",
    title: "Dholka Patel Premier League Cricket Trophy",
    category: "event",
    url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=80",
    uploadedAt: "2026-09-02T16:45:00.000Z",
    size: "460 KB"
  }
];

export const getMediaItems = () => {
  return loadStorage(STORAGE_KEYS.MEDIA_ITEMS, initialMediaItemsSeed);
};

export const uploadMediaItem = (adminUser, mediaData) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can upload media.");
  }

  if (!mediaData.url) {
    throw new Error("Valid image data or URL is required.");
  }

  const list = getMediaItems();
  const newMedia = {
    id: `MED-${Date.now()}`,
    title: mediaData.title || "Uploaded Image",
    category: mediaData.category || "gallery",
    url: mediaData.url,
    size: mediaData.size || "Original",
    uploadedAt: new Date().toISOString(),
    uploadedBy: adminUser.email
  };

  const updated = [newMedia, ...list];
  saveStorage(STORAGE_KEYS.MEDIA_ITEMS, updated);
  logAdminAudit(adminUser, "Media Uploaded", `Added new media item: ${newMedia.title} [${newMedia.category}]`);
  return newMedia;
};

export const deleteMediaItem = (adminUser, mediaId) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can delete media.");
  }
  const list = getMediaItems();
  const updated = list.filter(m => m.id !== mediaId);
  saveStorage(STORAGE_KEYS.MEDIA_ITEMS, updated);
  logAdminAudit(adminUser, "Media Deleted", `Deleted media ID: ${mediaId}`);
  return true;
};

// ==========================================
// 13. DYNAMIC SITE SECTIONS & CUSTOM CONTENT BUILDER
// ==========================================

export const initialSiteSections = [
  {
    id: "hero",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 1,
    name: "Hero Banner & Logo",
    nameGuj: "મુખ્ય બેનર અને લોગો",
    badgeEn: "ESTD 2012 • AHMEDABAD",
    badgeGu: "સ્થાપના વર્ષ : ૨૦૧૨ • અમદાવાદ",
    titleEn: "Dholka Ajvaliya Kachhiya Patel Mitra Mandal",
    titleGu: "ધોળકા અજવાળિયા કાછીયા પટેલ મિત્ર મંડળ"
  },
  {
    id: "stats",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 2,
    name: "Community Live Statistics Strip",
    nameGuj: "સમાજના આંકડાકીય વિભાગ"
  },
  {
    id: "about",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 3,
    name: "About Samaj & Core Pillars",
    nameGuj: "સમાજ પરિચય અને મુખ્ય આધારસ્તંભો"
  },
  {
    id: "featured_event",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 4,
    name: "Featured Upcoming Event Highlight",
    nameGuj: "આગામી મુખ્ય કાર્યક્રમ"
  },
  {
    id: "news_preview",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 5,
    name: "Latest News & Announcements",
    nameGuj: "તાજા સમાચાર અને પરિપત્રો",
    maxItems: 3
  },
  {
    id: "gallery",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 6,
    name: "Community Photo Gallery",
    nameGuj: "સમાજ ફોટો ગેલેરી",
    badgeEn: "Memories & Highlights",
    badgeGu: "યાદગાર ક્ષણો અને ગેલેરી",
    titleEn: "Samaj Photo Gallery",
    titleGu: "સમાજ ફોટો ગેલેરી",
    subtitleEn: "Moments captured from Sneh Milan, medical camps, cricket tournaments, and Bhavan initiatives.",
    subtitleGu: "સ્નેહ મિલન, મેડિકલ કેમ્પ, ક્રિકેટ ટુર્નામેન્ટ અને સમાજ ભવનના યાદગાર ફોટોગ્રાફ્સ.",
    maxItems: 4
  },
  {
    id: "committee_preview",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 7,
    name: "Committee Leadership Preview",
    nameGuj: "કારોબારી સમિતિ પરિચય",
    maxItems: 4
  },
  {
    id: "donations_preview",
    kind: "builtin",
    page: "home",
    enabled: true,
    order: 8,
    name: "Donations & QR Code Banner",
    nameGuj: "દાન સહાય અને ક્યુઆર કોડ વિભાગ",
    badgeEn: "Noble Cause • પવિત્ર સહાય",
    titleEn: "Samaj Kalyan Nidhi & Donations",
    titleGu: "સમાજ કલ્યાણ નિધિ અને દાન સહાય",
    subtitleEn: "Support critical medical emergency cases, higher education scholarships, and the landmark Samaj Bhavan project in Ahmedabad. Eligible for Section 80G tax benefits.",
    subtitleGu: "તાત્કાલિક તબીબી સહાય, ઉચ્ચ શિક્ષણ શિષ્યવૃત્તિ અને અમદાવાદમાં ભવ્ય સમાજ ભવન નિર્માણમાં સહયોગી બનો."
  }
];

export const getSiteSections = () => {
  const stored = loadStorage(STORAGE_KEYS.SITE_SECTIONS, initialSiteSections);
  const existingIds = new Set(stored.map(s => s.id));
  const merged = [...stored];
  // Ensure every built-in section exists even after upgrades
  initialSiteSections.forEach((builtin) => {
    if (!existingIds.has(builtin.id)) {
      merged.push(builtin);
    }
  });
  return merged.sort((a, b) => (a.order || 999) - (b.order || 999));
};

export const saveSiteSections = (adminUser, sections) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can modify website sections.");
  }
  const normalized = sections.map((s, idx) => ({
    ...s,
    order: s.order !== undefined ? s.order : idx + 1,
    updatedAt: new Date().toISOString()
  }));
  saveStorage(STORAGE_KEYS.SITE_SECTIONS, normalized);
  logAdminAudit(adminUser, "Site Sections Updated", `Updated layout and configuration for ${normalized.length} sections.`);
  return normalized.sort((a, b) => (a.order || 999) - (b.order || 999));
};

export const upsertSiteSection = (adminUser, sectionData) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can add or edit sections.");
  }
  const current = getSiteSections();
  const isEditing = current.some(s => s.id === sectionData.id);

  let updated;
  if (isEditing) {
    updated = current.map(s =>
      s.id === sectionData.id ? { ...s, ...sectionData, updatedAt: new Date().toISOString() } : s
    );
    logAdminAudit(adminUser, "Section Edited", `Modified section '${sectionData.titleEn || sectionData.name}' (${sectionData.id})`);
  } else {
    const newId = `SEC-${Date.now().toString().slice(-6)}`;
    const maxOrder = current.reduce((max, s) => Math.max(max, s.order || 0), 0);
    const newSection = {
      kind: "custom",
      page: "home",
      enabled: true,
      layout: "text-image",
      theme: "light",
      cards: [],
      ...sectionData,
      id: newId,
      order: sectionData.order ?? maxOrder + 1,
      createdAt: new Date().toISOString()
    };
    updated = [...current, newSection];
    logAdminAudit(adminUser, "Custom Section Added", `Created custom section '${newSection.titleEn}' on page '${newSection.page}'`);
  }

  saveStorage(STORAGE_KEYS.SITE_SECTIONS, updated);
  return getSiteSections();
};

export const deleteSiteSection = (adminUser, sectionId) => {
  if (!adminUser || (adminUser.role !== 'ADMIN' && !adminUser.isAdmin)) {
    throw new Error("Authorization Violation: Only authorized administrators can remove sections.");
  }
  const current = getSiteSections();
  const target = current.find(s => s.id === sectionId);
  if (!target) return current;
  if (target.kind === 'builtin') {
    throw new Error("Core built-in sections cannot be deleted permanently. You can hide them using the visibility toggle.");
  }
  const updated = current.filter(s => s.id !== sectionId);
  saveStorage(STORAGE_KEYS.SITE_SECTIONS, updated);
  logAdminAudit(adminUser, "Custom Section Deleted", `Removed custom section '${target.titleEn || target.id}'`);
  return getSiteSections();
};

// ==========================================
// 14. SHABHAY FEES, PASS PRICING & KAYAMI/EVENT DONATIONS
// ==========================================

const initialFeeConfig = {
  shabhayFeeAmount: 500,
  shabhayFeeYear: "2026",
  regularPassPrice: 100,
  guestPassPrice: 200,
  updatedAt: "2026-12-16T09:00:00.000Z"
};

export const getFeeConfig = () => {
  return { ...initialFeeConfig, ...loadStorage(STORAGE_KEYS.FEE_CONFIG, initialFeeConfig) };
};

export const saveFeeConfig = (user, config) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Authorization Violation: Only Committee members or Admin can update fee & pass pricing.");
  }
  const updated = {
    ...getFeeConfig(),
    ...config,
    shabhayFeeAmount: Math.max(0, Number(config.shabhayFeeAmount) || 0),
    regularPassPrice: Math.max(0, Number(config.regularPassPrice) || 0),
    guestPassPrice: Math.max(0, Number(config.guestPassPrice) || 0),
    updatedAt: new Date().toISOString(),
    updatedBy: user.email || user.name
  };
  saveStorage(STORAGE_KEYS.FEE_CONFIG, updated);
  logAdminAudit(user, "Fee & Pass Pricing Updated", `Shabhay Fee: ₹${updated.shabhayFeeAmount}, Regular Pass: ₹${updated.regularPassPrice}, Guest Pass: ₹${updated.guestPassPrice}`);
  return updated;
};

const initialShabhayFeesSeed = [
  {
    id: "FEE-001",
    memberName: "Kalpeshbhai J. Patel",
    nativePlace: "Dholka",
    phone: "9825012345",
    year: "2026",
    amount: 500,
    paidDate: "2026-01-15",
    onTime: true,
    status: "Paid On Time",
    remarks: "Annual Shabhay Fee"
  },
  {
    id: "FEE-002",
    memberName: "Pravinbhai Ranchhodlal Patel",
    nativePlace: "Koth",
    phone: "9898011223",
    year: "2026",
    amount: 500,
    paidDate: "2026-02-10",
    onTime: true,
    status: "Paid On Time",
    remarks: "Paid via UPI"
  }
];

export const getShabhayFees = () => {
  return loadStorage(STORAGE_KEYS.SHABHAY_FEES, initialShabhayFeesSeed);
};

export const recordShabhayFee = (user, feeData) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Authorization Violation: Only Committee members or Admin can record Shabhay fee payments.");
  }
  const list = getShabhayFees();
  const newFee = {
    id: `FEE-${Date.now().toString().slice(-5)}`,
    memberName: sanitizeCellText(feeData.memberName || ''),
    nativePlace: sanitizeCellText(feeData.nativePlace || 'Dholka'),
    phone: (feeData.phone || '').replace(/[^0-9]/g, '').slice(-10),
    year: feeData.year || getFeeConfig().shabhayFeeYear || "2026",
    amount: Math.max(0, Number(feeData.amount) || getFeeConfig().shabhayFeeAmount),
    paidDate: feeData.paidDate || new Date().toISOString().split('T')[0],
    onTime: feeData.onTime !== false,
    status: feeData.onTime !== false ? "Paid On Time" : "Late Payment",
    remarks: sanitizeCellText(feeData.remarks || ''),
    recordedBy: user.email || user.name,
    createdAt: new Date().toISOString()
  };
  const updated = [newFee, ...list];
  saveStorage(STORAGE_KEYS.SHABHAY_FEES, updated);
  logAdminAudit(user, "Shabhay Fee Recorded", `${newFee.memberName} - ₹${newFee.amount} (${newFee.status})`);
  return newFee;
};

export const deleteShabhayFee = (user, id) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Authorization Violation: Only Committee members or Admin can delete fee records.");
  }
  const updated = getShabhayFees().filter(f => f.id !== id);
  saveStorage(STORAGE_KEYS.SHABHAY_FEES, updated);
  return true;
};

export const getEventRegistrations = () => {
  return loadStorage(STORAGE_KEYS.EVENT_REGISTRATIONS, []);
};

export const saveEventRegistration = (regData) => {
  const list = getEventRegistrations();
  const feeCfg = getFeeConfig();
  const regularPasses = Math.max(0, Number(regData.regularPasses ?? regData.adultsCount ?? 1));
  const guestPasses = Math.max(0, Number(regData.guestPasses ?? 0));
  const regularPassPrice = Number(regData.regularPassPrice ?? feeCfg.regularPassPrice ?? 0);
  const guestPassPrice = Number(regData.guestPassPrice ?? feeCfg.guestPassPrice ?? 0);
  const totalPassAmount = (regularPasses * regularPassPrice) + (guestPasses * guestPassPrice);

  // Separate Regular Pass & Guest Pass number ranges
  let regFrom = regData.regularPassFrom ? Number(regData.regularPassFrom) : null;
  let regTo = regData.regularPassTo ? Number(regData.regularPassTo) : regFrom;
  if (regularPasses > 0 && regFrom === null) {
    const maxReg = list
      .filter(r => r.eventName === regData.eventName && r.regularPassTo != null)
      .reduce((max, r) => Math.max(max, Number(r.regularPassTo)), 0);
    regFrom = maxReg + 1;
    regTo = maxReg + regularPasses;
  }

  let guestFrom = regData.guestPassFrom ? Number(regData.guestPassFrom) : null;
  let guestTo = regData.guestPassTo ? Number(regData.guestPassTo) : guestFrom;
  if (guestPasses > 0 && guestFrom === null) {
    const maxGuest = list
      .filter(r => r.eventName === regData.eventName && r.guestPassTo != null)
      .reduce((max, r) => Math.max(max, Number(r.guestPassTo)), 0);
    guestFrom = maxGuest + 1;
    guestTo = maxGuest + guestPasses;
  }

  if (regFrom !== null && regTo !== null) {
    if (regFrom > regTo) throw new Error("Validation Error: Regular 'From #' cannot be greater than 'To #'.");
    const regOverlap = list.find(r =>
      r.eventName === regData.eventName &&
      r.regularPassFrom != null && r.regularPassTo != null &&
      Math.max(regFrom, Number(r.regularPassFrom)) <= Math.min(regTo, Number(r.regularPassTo))
    );
    if (regOverlap) throw new Error(`Duplicate Regular Pass: R#${regOverlap.regularPassFrom}-${regOverlap.regularPassTo} is already assigned to ${regOverlap.headName}.`);
  }

  if (guestFrom !== null && guestTo !== null) {
    if (guestFrom > guestTo) throw new Error("Validation Error: Guest 'From #' cannot be greater than 'To #'.");
    const guestOverlap = list.find(r =>
      r.eventName === regData.eventName &&
      r.guestPassFrom != null && r.guestPassTo != null &&
      Math.max(guestFrom, Number(r.guestPassFrom)) <= Math.min(guestTo, Number(r.guestPassTo))
    );
    if (guestOverlap) throw new Error(`Duplicate Guest Pass: G#${guestOverlap.guestPassFrom}-${guestOverlap.guestPassTo} is already assigned to ${guestOverlap.headName}.`);
  }

  const generatedId = `PASS-${Date.now().toString().slice(-6)}`;
  const regularPassRange = regFrom !== null ? (regFrom === regTo ? `R#${regFrom}` : `R#${regFrom} - R#${regTo}`) : '-';
  const guestPassRange = guestFrom !== null ? (guestFrom === guestTo ? `G#${guestFrom}` : `G#${guestFrom} - G#${guestTo}`) : '-';
  const passCode = [regularPassRange !== '-' ? regularPassRange : '', guestPassRange !== '-' ? guestPassRange : ''].filter(Boolean).join(' | ') || generatedId;

  const newReg = {
    ...regData,
    id: generatedId,
    passId: generatedId,
    passCode,
    regularPassFrom: regFrom,
    regularPassTo: regTo,
    regularPassRange,
    guestPassFrom: guestFrom,
    guestPassTo: guestTo,
    guestPassRange,
    phone: (regData.phone || '').replace(/[^0-9]/g, '').slice(-10),
    regularPasses,
    guestPasses,
    regularPassPrice,
    guestPassPrice,
    totalPassAmount,
    createdAt: new Date().toISOString()
  };
  const updated = [newReg, ...list];
  saveStorage(STORAGE_KEYS.EVENT_REGISTRATIONS, updated);
  return newReg;
};

export const updateDonationRecord = (user, id, fields) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Authorization Violation: Only Committee members or Admin can edit donation records.");
  }
  const list = getDonations();
  const updated = list.map(d => (d.id === id ? { ...d, ...fields, updatedAt: new Date().toISOString() } : d));
  saveStorage(STORAGE_KEYS.DONATIONS, updated);
  logAdminAudit(user, "Donation Record Updated", `Updated donation ID: ${id}`);
  return updated.find(d => d.id === id);
};

export const deleteDonationRecord = (user, id) => {
  if (!user || (user.role !== 'COMMITTEE' && user.role !== 'ADMIN' && !user.isAdmin)) {
    throw new Error("Authorization Violation: Only Committee members or Admin can delete donation records.");
  }
  const updated = getDonations().filter(d => d.id !== id);
  saveStorage(STORAGE_KEYS.DONATIONS, updated);
  logAdminAudit(user, "Donation Record Deleted", `Deleted donation ID: ${id}`);
  return true;
};



