// app/data.ts 
// This file now contains your accounts, certified schools, and existing scholarship data

// --- Certified Schools ---
export interface CertifiedSchool {
  name: string
  type: string
  location: string
  orientation_madhhab: string
  curriculum_focus: string
  language: string
  typical_cost: string
  notes: string
  contact: string
  description: string
}

export const certifiedSchools: CertifiedSchool[] = [
  {
    name: "AlMaghrib Institute",
    type: "short_term_and_online_islamic_education",
    location: "Plano, Texas, United States",
    orientation_madhhab: "Sunni, multi-school of thought",
    curriculum_focus: "Quran interpretation, Prophetic traditions, Islamic law, theology",
    language: "English",
    typical_cost: "Approximately $200 to $800 per course",
    notes: "Offers structured short-term and online programs rather than full-time degree tracks.",
    contact: "https://www.almaghrib.org",
    description: "AlMaghrib Institute provides accessible Islamic education through short-term seminars and online courses taught by traditionally trained scholars."
  },
  {
    name: "Zaytuna College",
    type: "islamic_college_and_seminary",
    location: "Berkeley, California, United States",
    orientation_madhhab: "Sunni, multi-school of thought",
    curriculum_focus: "Arabic language, Islamic law, usul al-fiqh, Quranic studies, hadith, theology, liberal arts",
    language: "English and Arabic",
    typical_cost: "Approximately $7,000 to $9,000 per semester",
    notes: "Accredited Islamic liberal arts college with a residential program.",
    contact: "https://zaytuna.edu",
    description: "Zaytuna College trains students in classical Islamic sciences alongside a traditional humanities curriculum with an emphasis on ethical leadership."
  },
  {
    name: "Darul Qasim",
    type: "islamic_seminary_and_madrasa",
    location: "Chicago, Illinois, United States",
    orientation_madhhab: "Sunni, Hanafi",
    curriculum_focus: "Arabic language, Islamic law, usul al-fiqh, tafsir, hadith, theology",
    language: "English and Arabic",
    typical_cost: "Approximately $3,000 to $5,000 per year",
    notes: "Offers part-time and full-time traditional Islamic studies programs.",
    contact: "https://darulqasim.org",
    description: "Darul Qasim is a traditional Islamic seminary focused on training scholars and community leaders in classical Sunni scholarship."
  },
  {
    name: "Qalam Institute",
    type: "islamic_seminary_and_intensive_programs",
    location: "Dallas, Texas, United States",
    orientation_madhhab: "Sunni, Hanafi-oriented",
    curriculum_focus: "Arabic language, Quran interpretation, Prophetic traditions, Islamic law, theology",
    language: "English and Arabic",
    typical_cost: "Approximately $2,500 to $4,000 per semester",
    notes: "Known for both full-time and short-term intensive programs.",
    contact: "https://www.qalam.institute",
    description: "Qalam Institute offers structured programs designed to provide students with a strong foundation in Islamic knowledge and leadership."
  },
  {
    name: "Mishkah University",
    type: "online_islamic_university",
    location: "United States (online)",
    orientation_madhhab: "Sunni",
    curriculum_focus: "Arabic language, Islamic law, usul al-fiqh, Quran interpretation, Prophetic traditions",
    language: "English and Arabic",
    typical_cost: "Approximately $1,500 to $3,000 per semester",
    notes: "Fully online degree programs in Islamic studies.",
    contact: "https://mishkahuniversity.com",
    description: "Mishkah University provides structured online Islamic education for students unable to attend in-person institutions."
  },
  {
    name: "AlHuda School",
    type: "islamic_k12_school",
    location: "College Park, Maryland, United States",
    orientation_madhhab: "Sunni, general",
    curriculum_focus: "Islamic studies, Quran, Arabic language, standard K-12 academics",
    language: "English and Arabic",
    typical_cost: "Approximately $6,000 to $9,000 per year",
    notes: "Full-time Islamic primary and secondary education.",
    contact: "https://alhudaschool.org",
    description: "AlHuda School provides Islamic K-12 education integrating religious studies with state-accredited academic curricula."
  },
  {
    name: "Al-Azhar University",
    type: "islamic_university",
    location: "Cairo, Egypt",
    orientation_madhhab: "Sunni, multi-school of thought",
    curriculum_focus: "Arabic language, Islamic law, usul al-fiqh, Quran interpretation, Prophetic traditions, theology",
    language: "Arabic",
    typical_cost: "Low tuition; living expenses approximately $2,000 to $4,000 per year",
    notes: "One of the oldest and most recognized Islamic universities in the world.",
    contact: "https://www.azhar.edu.eg",
    description: "Al-Azhar University is a historic center of Sunni Islamic scholarship with global recognition."
  },
  {
    name: "University of Al-Qarawiyyin",
    type: "islamic_university",
    location: "Fez, Morocco",
    orientation_madhhab: "Sunni, Maliki",
    curriculum_focus: "Arabic language, Islamic law, Quran interpretation, theology",
    language: "Arabic",
    typical_cost: "Low tuition; living expenses approximately $2,000 to $3,000 per year",
    notes: "Historic institution with a focus on Maliki jurisprudence.",
    contact: "https://www.alquaraouiyine.ma",
    description: "The University of Al-Qarawiyyin is a historic Moroccan center of Islamic learning dating back over a millennium."
  },
  {
    name: "International Islamic University Malaysia",
    type: "islamic_university",
    location: "Kuala Lumpur, Malaysia",
    orientation_madhhab: "Sunni, multi-school of thought",
    curriculum_focus: "Islamic law, Quran interpretation, Prophetic traditions, Arabic language, Islamic studies with modern disciplines",
    language: "English and Arabic",
    typical_cost: "Approximately $3,000 to $5,000 per year",
    notes: "Integrates Islamic studies with contemporary academic programs.",
    contact: "https://www.iium.edu.my",
    description: "IIUM offers a balanced curriculum combining Islamic scholarship with modern higher education."
  },
  {
    name: "Darul Uloom Deoband",
    type: "islamic_seminary_and_madrasa",
    location: "Uttar Pradesh, India",
    orientation_madhhab: "Sunni, Hanafi",
    curriculum_focus: "Arabic language, Islamic law, usul al-fiqh, Quran interpretation, Prophetic traditions",
    language: "Arabic and Urdu",
    typical_cost: "Very low tuition; often under $1,000 per year",
    notes: "Historic seminary with global influence.",
    contact: "http://www.darululoom-deoband.com",
    description: "Darul Uloom Deoband is a renowned Islamic seminary known for its traditional curriculum in Sunni scholarship."
  },
  {
    name: "Jamia Binoria",
    type: "islamic_seminary",
    location: "Karachi, Pakistan",
    orientation_madhhab: "Sunni, Hanafi",
    curriculum_focus: "Arabic language, Islamic law, Quran interpretation, Prophetic traditions, theology",
    language: "Arabic and Urdu",
    typical_cost: "Low tuition; living expenses vary",
    notes: "Hosts many international students.",
    contact: "https://www.jamiabinoria.edu.pk",
    description: "Jamia Binoria offers comprehensive traditional Islamic education to local and international students."
  },
]

// --- Accounts ---
export interface Student {
  username: string
  password: string
  about: string
  scholarships_applied: string[]
}

export interface Donor {
  username: string
  password: string
  about: string
  scholarships_created: string[]
}

export const accounts = {
  students: [
    {
      username: "abidnoor",
      password: "poopoopants",
      about: "hi im abid",
      scholarships_applied: []
    },
    {
      username: "steve",
      password: "peepeepants",
      about: "hi im steve",
      scholarships_applied: []
    }
  ],
  donors: [
    {
      username: "ehsan",
      password: "hamza",
      about: "real yn",
      scholarships_created: []
    },
  ]
}

// --- Existing Scholarships ---
export interface Scholarship {
  id: string
  title: string
  donorName: string
  donorType: "individual" | "organization"
  totalAmount: number
  studentsSupported: number
  description: string
  category: string
  deadline: string
  requirements: string[]
  coverImage?: string
}

export const scholarships: Scholarship[] = [
  {
    id: "1",
    title: "Islamic Studies Excellence Scholarship",
    donorName: "Al-Rahma Foundation",
    donorType: "organization",
    totalAmount: 50000,
    studentsSupported: 10,
    description:
      "Supporting students pursuing advanced Islamic studies, Quranic memorization, and Arabic language proficiency to become future scholars and educators.",
    category: "Islamic Studies",
    deadline: "2026-06-30",
    requirements: [
      "Enrolled in Islamic studies program",
      "Strong academic record",
      "Letter of recommendation from Islamic scholar",
      "Personal statement",
    ],
    coverImage: "/islamic-books-study.jpg",
  }
]

// --- Helpers ---
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getScholarshipById(id: string): Scholarship | undefined {
  return scholarships.find((s) => s.id === id)
}
export function getStudentUserCount(): number {
  return accounts.students.length
}

export function getDonorUserCount(): number {
  return accounts.donors.length
}
export function getTotalScholarshipAmount(): number {
  return scholarships.reduce((sum, s) => sum + s.totalAmount, 0)
}
