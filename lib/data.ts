// Placeholder scholarship data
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
  },
  {
    id: "2",
    title: "Hafiz & Hafiza Education Fund",
    donorName: "Abdullah & Fatima Malik",
    donorType: "individual",
    totalAmount: 35000,
    studentsSupported: 7,
    description:
      "Supporting students who have completed Quran memorization (Hifz) in pursuing higher education while maintaining their connection to the Book of Allah.",
    category: "Quranic Studies",
    deadline: "2026-08-15",
    requirements: [
      "Completed Quran memorization",
      "Certificate from recognized institution",
      "Ijazah preferred",
      "Essay on maintaining Hifz",
    ],
    coverImage: "/quran-study-education.jpg",
  },
  {
    id: "3",
    title: "Muslim Women in Healthcare Scholarship",
    donorName: "Sisters in Service Organization",
    donorType: "organization",
    totalAmount: 60000,
    studentsSupported: 12,
    description:
      "Empowering Muslim women pursuing careers in medicine, nursing, and healthcare to serve their communities with compassion and excellence.",
    category: "Healthcare",
    deadline: "2026-07-20",
    requirements: [
      "Female Muslim student",
      "Enrolled in healthcare program",
      "Minimum 3.5 GPA",
      "Community service experience",
    ],
    coverImage: "/healthcare-education.jpg",
  },
  {
    id: "4",
    title: "Convert & Revert Support Scholarship",
    donorName: "New Muslims Foundation",
    donorType: "organization",
    totalAmount: 40000,
    studentsSupported: 8,
    description:
      "Dedicated to supporting new Muslims in their educational journey, whether pursuing Islamic knowledge or secular education while building their foundation in Islam.",
    category: "General",
    deadline: "2026-05-31",
    requirements: [
      "Reverted to Islam within last 7 years",
      "Letter from local mosque or Islamic center",
      "Personal story of journey to Islam",
      "Educational goals statement",
    ],
    coverImage: "/diverse-muslim-students.jpg",
  },
  {
    id: "5",
    title: "STEM Excellence for Muslim Youth",
    donorName: "Tech Ummah Initiative",
    donorType: "organization",
    totalAmount: 75000,
    studentsSupported: 15,
    description:
      "Investing in Muslim students pursuing science, technology, engineering, and mathematics to contribute innovations that benefit humanity.",
    category: "STEM",
    deadline: "2026-09-01",
    requirements: [
      "Enrolled in STEM field",
      "Academic transcript",
      "Research or project portfolio",
      "Essay on faith and science",
    ],
    coverImage: "/stem-education-technology.jpg",
  },
  {
    id: "6",
    title: "Orphan & Single Parent Family Fund",
    donorName: "Bayt Al-Yateem Foundation",
    donorType: "organization",
    totalAmount: 80000,
    studentsSupported: 20,
    description:
      "Providing educational support to orphans and children from single-parent households, ensuring no student is left behind due to family circumstances.",
    category: "Need-Based",
    deadline: "2026-07-15",
    requirements: [
      "Orphan or from single-parent household",
      "Proof of family situation",
      "Financial need documentation",
      "Academic records",
    ],
    coverImage: "/children-education-support.jpg",
  },
]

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
