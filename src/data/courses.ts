import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: 'memorization',
    title: 'Qur’an Memorization Class',
    subtitle: 'Group & Individual Options Available',
    category: 'memorization',
    format: 'Group & Individual',
    description: 'A personalized memorization program for students starting or continuing their Hifz journey, with strong focus on Tajweed and consistency.',
    longDescription: 'Our Qur’an Memorization program is engineered to assist students in memorizing the Holy Qur’an systematically. Tutors work closely with each student to establish manageable daily targets, review previous portions, and enforce proper Tajweed rules.',
    targetAudience: [
      'Beginners starting their Hifz journey',
      'Students wanting structured daily/weekly memorization goals',
      'Adults and children seeking personalized one-on-one or group settings'
    ],
    features: [
      'Personalized memorization targets',
      'Continuous Tajweed correction',
      'Flexible scheduling options',
      'Progress tracking & regular assessments',
      'Available in 1-on-1 private or group formats'
    ],
    scheduleDetails: '3 days per week (Flexible session timing negotiated upon enrollment)',
    materialsUsed: 'Holy Qur’an (Madani / Tajweed Mushaf)',
    badge: 'Popular',
    isFeatured: true
  },
  {
    id: 'murajaah',
    title: 'Murāja’ah Class',
    subtitle: 'Revision for Huffāz & Advanced Students',
    category: 'memorization',
    format: 'Group & Individual',
    description: 'Revision class for Huffāz and students looking to strengthen memorization, improve recitation fluency, and correct subtle mistakes.',
    longDescription: 'Memorization is only half the journey; maintaining it requires constant Murāja’ah. This class provides Huffāz with a structured environment to recite to qualified teachers, identify mutashābihāt (similar verses), and lock in their memorization permanently.',
    targetAudience: [
      'Huffāz who have completed the Qur’an or major portions',
      'Students preparing for Sanad or Hifz examinations',
      'Anyone struggling to retain previously memorized Surahs'
    ],
    features: [
      'Systematic revision schedules',
      'Focus on mutashābihāt (similar ayāt)',
      'Fluency and speed optimization',
      'Mistake logging & targeted review'
    ],
    scheduleDetails: 'Flexible weekly sessions tailored to student capacity',
    materialsUsed: 'Standard Mushaf & Murāja’ah Tracking Sheet'
  },
  {
    id: 'spelling-recitation',
    title: 'Qur’an Spelling & Recitation Class',
    subtitle: 'Utilizing the Nuru’l Bayan Methodology',
    category: 'recitation',
    format: 'Group & Individual',
    description: 'Learn Qur’an recitation using Nuru’l Bayan, a simple and proven effective method for correct pronunciation, spelling, and basic Tajweed.',
    longDescription: 'Nuru’l Bayan is renowned across the Islamic world for teaching non-Arabic speakers how to read Arabic letters accurately from the ground up. This course takes you step-by-step from alphabet recognition and vowels to joined words and fluently reciting complete Quranic ayāt.',
    targetAudience: [
      'Absolute beginners learning Arabic script for the first time',
      'Students wanting to correct faulty pronunciation',
      'Children and adults seeking a structured reading foundation'
    ],
    features: [
      'Comprehensive Nuru’l Bayan curriculum',
      'Focus on Makhārij (articulation points of letters)',
      'Phonetic exercise drillings',
      'Smooth transition to direct Mushaf reading'
    ],
    scheduleDetails: '3 days per week',
    materialsUsed: 'Nuru’l Bayan Book & Audio Practice Guides'
  },
  {
    id: 'tajweed',
    title: 'Tajweed Class',
    subtitle: 'Interactive Group Learning',
    category: 'tajweed',
    format: 'Group',
    description: 'An interactive group class teaching the essential rules of Tajweed to help students recite the Qur’an correctly and beautifully.',
    longDescription: 'Reciting the Qur’an with proper Tajweed is an obligation for every Muslim. This class covers rules such as Noon Sakinah, Meem Sakinah, Madd rules, stopping and starting (Waqf and Ibtidā’), and articulation points in a clear, practical manner.',
    targetAudience: [
      'Reciters who can read Arabic but lack Tajweed rules knowledge',
      'Students wanting to refine their voice and accuracy',
      'Anyone seeking interactive group learning with teacher feedback'
    ],
    features: [
      'Practical Tajweed rule application',
      'Live recitation practice during class',
      'Comprehensive rule breakdowns',
      'Group interaction and constructive feedback'
    ],
    scheduleDetails: 'Regular scheduled group sessions',
    materialsUsed: 'Tajweed Manuals & Practice Worksheets'
  },
  {
    id: 'arabbiyyah',
    title: 'Arabbiyyah (Arabic for Beginners)',
    subtitle: 'Understand the Language of the Qur’an',
    category: 'arabic',
    format: 'Group & Individual',
    description: 'Foundational Arabic language classes tailored for beginners to build reading comprehension, vocabulary, and grammar.',
    longDescription: 'Unlock a direct connection to the divine words. Our Arabbiyyah course introduces beginner students to essential Arabic vocabulary, basic sentence structures, and Quranic grammar fundamentals in an accessible, step-by-step manner.',
    targetAudience: [
      'Beginners with no prior Arabic language background',
      'Students wishing to understand Quranic verses directly',
      'Parents seeking Arabic education for their children'
    ],
    features: [
      'Essential Quranic vocabulary',
      'Basic grammar rules (Nahw & Sarf simplified)',
      'Conversational and reading exercises',
      'Gradual progression to verse analysis'
    ],
    scheduleDetails: 'Flexible group and private schedules available',
    materialsUsed: 'Beginner Arabic Modules & Interactive Slides'
  },
  {
    id: 'children-madrasah',
    title: 'Full Madrasah Package for Children',
    subtitle: 'All-in-One Holistic Islamic Learning',
    category: 'children',
    format: 'Group & Individual',
    description: 'A complete children’s curriculum covering Qur’an, Adhkār, Tarbiyyah, Arabbiyyah, and Nuru’l Bayan in a warm and encouraging setting.',
    longDescription: 'Nurture your children on Islamic values and Quranic knowledge. Our complete children’s Madrasah package combines Quran reading and memorization with daily supplications (Adhkār), Islamic character building (Tarbiyyah), Arabic language basics, and Nuru’l Bayan foundation.',
    targetAudience: [
      'Children aged 4 to 15',
      'Parents looking for a safe, structured online Islamic environment',
      'Students needing holistic Quranic and character development'
    ],
    features: [
      'Qur’an Recitation & Hifz',
      'Daily Adhkār & Supplications memorization',
      'Tarbiyyah & Islamic Etiquette',
      'Arabbiyyah (Arabic for Children)',
      'Nuru’l Bayan phonics foundation',
      'Kid-friendly, patient tutors'
    ],
    scheduleDetails: '3 days per week after-school or weekend classes',
    materialsUsed: 'Children’s Activity Sheets, Nuru’l Bayan & Supplication Cards',
    badge: 'Recommended for Kids'
  }
];

export const FEATURED_HIFZ_PROGRAM = {
  batchName: '3rd Batch',
  title: 'Online Group Qur’an Memorization Class',
  headline: 'YOUR HIFZ JOURNEY CAN START HERE',
  pricing: '₦5,000 / month',
  schedule: '3 times weekly',
  slots: '20 students per group',
  status: 'Registration Ongoing',
  instruction: 'Send a WhatsApp message with “I WANT TO JOIN” and we’ll guide you from there.',
  whatsappText: 'I WANT TO JOIN - 3rd Batch Online Group Qur’an Memorization Class'
};

export const TAJWEED_MASTERCLASS = {
  title: '2-Month Tajweed Masterclass',
  subtitle: 'Learn Tajweed the correct way, from Theory to Practical Application',
  edition: '1st Edition Special Offer',
  textbook: 'Memorization & Explanation of Tuhfatul Atfal',
  earlyBird: '₦10,000 (First 20 Students)',
  lateRegistration: '₦15,000 (Last 10 Students)',
  slotsLimit: 'Only 30 Slots Available',
  platform: 'Telegram',
  duration: '2 Months',
  level: 'Beginner to Intermediate',
  benefits: [
    'Memorization of all lines from Tuhfatul Atfal',
    'Simple and detailed explanation of Tuhfatul Atfal',
    'Practical Tajweed application',
    'Live interactive classes & recorded sessions available',
    'Weekly assessments & final examination after the class',
    'Certificate upon successful completion'
  ],
  whatsappText: 'I WANT TO REGISTER FOR THE 2-MONTH TAJWEED MASTERCLASS'
};
