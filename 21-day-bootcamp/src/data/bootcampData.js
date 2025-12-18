export const BOOTCAMP_NAME = '21 Day Bootcamp'

export const bootcampMeta = {
  tagline: 'From graduate to job-ready in 21 focused days.',
  targetAudience: 'Any graduate who is not yet working in a professional job.',
  format:
    '1–3 hours per day, in-person for 21 days, with occasional online meetings.',
  locationNote:
    'Sessions are typically delivered in-person. Online meetings are used when needed for flexibility.',
  pricing: {
    standard: 5000,
    currency: 'ETB',
    scholarships:
      'Half and full scholarships are sometimes available based on need and partnership programs.',
  },
  instructor: {
    name: 'Dr. Daniel Digafie',
    title: 'Lead Instructor & Career Mentor',
    bio: 'Dr. Daniel Digafie has extensive experience supporting graduates as they transition from university into professional careers, combining practical career-building strategies with personalised mentoring.',
  },
}

export const days = Array.from({ length: 21 }, (_, index) => {
  const dayNumber = index + 1
  const base = {
    id: dayNumber,
    number: dayNumber,
    // You can replace titles and descriptions later to match your actual PDFs.
  }

  const titles = {
    1: 'Orientation & Setting Your Career Direction',
    2: 'Understanding the Job Market & Employer Expectations',
    3: 'Clarifying Your Skills, Strengths, and Gaps',
    4: 'Building a Professional CV/Resume',
    5: 'Writing Impactful Cover Letters & Emails',
    6: 'Professional Communication & Workplace Etiquette',
    7: 'Mastering Job Search Strategies',
    8: 'LinkedIn & Online Professional Branding',
    9: 'Portfolio Building & Showcasing Your Work',
    10: 'Interview Fundamentals & Common Questions',
    11: 'Behavioural Interviews & Storytelling (STAR Method)',
    12: 'Technical / Role-Specific Interview Preparation',
    13: 'Mock Interviews & Feedback',
    14: 'Time Management & Personal Productivity',
    15: 'Teamwork, Collaboration, and Leadership Basics',
    16: 'Problem Solving & Critical Thinking at Work',
    17: 'Professional Ethics and Accountability',
    18: 'Handling Rejection, Resilience, and Mindset',
    19: 'Negotiating Offers & Understanding Contracts',
    20: 'Planning Your First 90 Days in a New Role',
    21: 'Graduation, Action Plan, and Next Steps',
  }

  const descriptions = {
    1: 'Introduce the bootcamp, clarify expectations, and help participants define clear and realistic career goals for the next 6–12 months.',
    2: 'Explore current job market trends, roles available for new graduates, and what employers are looking for beyond academic results.',
    3: 'Help participants identify their skills, strengths, and development areas, and connect those to real job opportunities.',
    4: 'Guide participants to structure and write a professional, job-ready CV that clearly communicates their value.',
    5: 'Show how to write targeted cover letters and professional emails that get noticed by recruiters and hiring managers.',
    6: 'Cover the foundations of professional communication, email etiquette, and behaviour in a modern workplace.',
    7: 'Teach strategic job search methods including using networks, job boards, referrals, and graduate programs.',
    8: 'Support participants in creating or improving their LinkedIn profile and using it actively for opportunities.',
    9: 'Help participants collect and present evidence of their skills and projects in a simple professional portfolio.',
    10: 'Introduce core interview formats, common questions, and how to prepare effectively for any interview.',
    11: 'Deep dive into behavioural questions and how to answer them confidently using real examples.',
    12: 'Focus on role-specific preparation (e.g., tech, business, creative, etc.) and how to prepare for technical assessments.',
    13: 'Run mock interviews with feedback so participants can practice and refine their performance.',
    14: 'Tools and habits for managing time, balancing job search with responsibilities, and staying consistent.',
    15: 'Explore what it means to work effectively in a team and show leadership potential as a new graduate.',
    16: 'Practice solving workplace problems, making decisions, and thinking critically under pressure.',
    17: 'Discuss professional ethics, integrity, and responsible behaviour in real workplace scenarios.',
    18: 'Develop a resilient mindset to stay motivated through rejections and delays in the job search.',
    19: 'Understand salary, benefits, and how to evaluate and negotiate job offers professionally.',
    20: 'Help participants design a simple plan for their first 90 days in a new role to add value quickly.',
    21: 'Review learning, celebrate progress, and build a concrete action plan for the next 3–6 months.',
  }

  return {
    ...base,
    title: titles[dayNumber] ?? `Day ${dayNumber}`,
    description:
      descriptions[dayNumber] ??
      'Learning focus for this day will be customised to your cohort and PDF material.',
    pdfLabel: `Day ${dayNumber} Material (PDF)`,
    pdfUrl: null, // You can link the real PDF here later.
  }
})

export const totalDays = days.length


