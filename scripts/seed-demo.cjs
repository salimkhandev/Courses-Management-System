// Demo data seed for Courses-Management-System
// Usage: MONGODB_URI="..." node scripts/seed-demo.cjs
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/courses-db';
const oid = () => new mongoose.Types.ObjectId();
const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const courses = [
  {
    title: 'Full-Stack Web Development Bootcamp',
    thumb: '/media/thumbs/fullstack.jpg',
    description:
      'Go from zero to hired full-stack developer. Learn HTML, CSS, JavaScript, React, Node.js, databases and deployment — with real projects at every step.',
    price: 15000,
    videos: [
      { order: 1, title: 'Welcome & Course Overview', duration: 480, localPath: 'videos/fullstack/01-welcome.mp4', sizeBytes: 52428800 },
      { order: 2, title: 'How the Web Works', duration: 720, localPath: 'videos/fullstack/02-web-fundamentals.mp4', sizeBytes: 88104960 },
      { order: 3, title: 'HTML & CSS Crash Course', duration: 1500, localPath: 'videos/fullstack/03-html-css.mp4', sizeBytes: 189792000 },
      { order: 4, title: 'JavaScript Essentials', duration: 2100, localPath: 'videos/fullstack/04-javascript.mp4', sizeBytes: 260046848 },
      { order: 5, title: 'React Fundamentals', duration: 2400, localPath: 'videos/fullstack/05-react.mp4', sizeBytes: 301989888 },
      { order: 6, title: 'Node.js & Express APIs', duration: 1800, localPath: 'videos/fullstack/06-node-express.mp4', sizeBytes: 226492416 },
      { order: 7, title: 'MongoDB & Database Design', duration: 1500, localPath: 'videos/fullstack/07-mongodb.mp4', sizeBytes: 188743680 },
      { order: 8, title: 'Deploying Your App', duration: 900, localPath: 'videos/fullstack/08-deployment.mp4', sizeBytes: 113246208 },
    ],
  },
  {
    title: 'Graphic Design Mastery with Canva & Photoshop',
    thumb: '/media/thumbs/design.jpg',
    description:
      'Learn professional graphic design for social media, branding and print. Covers composition, color theory, typography and client-ready projects.',
    price: 8000,
    videos: [
      { order: 1, title: 'Design Principles Every Beginner Needs', duration: 600, localPath: 'videos/design/01-principles.mp4', sizeBytes: 77594624 },
      { order: 2, title: 'Color Theory & Palettes', duration: 780, localPath: 'videos/design/02-color-theory.mp4', sizeBytes: 96468992 },
      { order: 3, title: 'Typography That Converts', duration: 840, localPath: 'videos/design/03-typography.mp4', sizeBytes: 104018739 },
      { order: 4, title: 'Canva Pro Workflow', duration: 960, localPath: 'videos/design/04-canva-pro.mp4', sizeBytes: 117440512 },
      { order: 5, title: 'Photoshop for Social Media', duration: 1320, localPath: 'videos/design/05-photoshop.mp4', sizeBytes: 162529280 },
      { order: 6, title: 'Building a Personal Brand Kit', duration: 720, localPath: 'videos/design/06-brand-kit.mp4', sizeBytes: 89128960 },
    ],
  },
  {
    title: 'Freelancing & Digital Marketing for Students',
    thumb: '/media/thumbs/freelance.jpg',
    description:
      'Turn your skills into income. Client acquisition, pricing, proposals, Fiverr/Upwork profiles, social media marketing and personal branding.',
    price: 6000,
    videos: [
      { order: 1, title: 'Mindset of a Freelancer', duration: 540, localPath: 'videos/freelance/01-mindset.mp4', sizeBytes: 66060288 },
      { order: 2, title: 'Finding Your First Clients', duration: 900, localPath: 'videos/freelance/02-clients.mp4', sizeBytes: 110100480 },
      { order: 3, title: 'Pricing Your Work', duration: 660, localPath: 'videos/freelance/03-pricing.mp4', sizeBytes: 81264640 },
      { order: 4, title: 'Writing Proposals That Win', duration: 780, localPath: 'videos/freelance/04-proposals.mp4', sizeBytes: 96468992 },
      { order: 5, title: 'Social Media Marketing Basics', duration: 1020, localPath: 'videos/freelance/05-social-media.mp4', sizeBytes: 125829120 },
    ],
  },
  {
    title: 'English Speaking & Interview Skills',
    thumb: '/media/thumbs/english.jpg',
    description:
      'Spoken English for professionals — fluency drills, interview preparation, resume building and confidence coaching for job placements.',
    price: 5000,
    videos: [
      { order: 1, title: 'Introduction to Fluent Speaking', duration: 600, localPath: 'videos/english/01-intro.mp4', sizeBytes: 77594624 },
      { order: 2, title: 'Daily Conversation Practice', duration: 840, localPath: 'videos/english/02-conversation.mp4', sizeBytes: 104018739 },
      { order: 3, title: 'Job Interview Masterclass', duration: 1080, localPath: 'videos/english/03-interviews.mp4', sizeBytes: 132120576 },
      { order: 4, title: 'Resume & LinkedIn Profile', duration: 720, localPath: 'videos/english/04-resume.mp4', sizeBytes: 89128960 },
    ],
  },
];

const students = [
  { name: 'Ahmed Raza', email: 'ahmed@example.com', avatar: '/media/avatars/ahmed.jpg', whatsapp: '03001234567', password: 'Student@123', status: 'paid', enrolled: [0, 3], progress: [[0, 0], [0, 1], [0, 2]], paymentStatus: 'approved' },
  { name: 'Fatima Khan', email: 'fatima@example.com', avatar: '/media/avatars/fatima.jpg', whatsapp: '03111223344', password: 'Student@123', status: 'paid', enrolled: [1], progress: [[1, 0], [1, 1]], paymentStatus: 'approved' },
  { name: 'Bilal Hussain', email: 'bilal@example.com', avatar: '/media/avatars/bilal.jpg', whatsapp: '03223334455', password: 'Student@123', status: 'paid', enrolled: [0, 2], progress: [[2, 0]], paymentStatus: 'approved' },
  { name: 'Ayesha Malik', email: 'ayesha@example.com', avatar: '/media/avatars/ayesha.jpg', whatsapp: '03334445566', password: 'Student@123', status: 'pending', enrolled: [3], progress: [], paymentStatus: 'pending' },
  { name: 'Usman Tariq', email: 'usman@example.com', avatar: '/media/avatars/usman.jpg', whatsapp: '03445556677', password: 'Student@123', status: 'paid', enrolled: [2], progress: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]], paymentStatus: 'approved' },
];

const notifications = [
  {
    title: 'New Batch Starting — Full-Stack Web Development',
    content:
      'Our most popular course is back with a new batch starting next Monday. Limited seats — enroll now to lock in the early-bird price of Rs. 12,000 (regular Rs. 15,000). Live doubt-clearing sessions every Saturday at 6 PM.',
    priority: 'important',
    comments: [
      { userName: 'Ahmed Raza', content: 'Does the batch include live projects or only recordings?', reactions: [{ type: 'insightful' }] },
      { userName: 'Fatima Khan', content: 'Is the early-bird discount applicable to installments?', reactions: [] },
    ],
    reactions: [{ type: 'celebrate' }, { type: 'like' }, { type: 'like' }],
  },
  {
    title: 'Platform Maintenance This Sunday',
    content:
      'We will be performing scheduled maintenance on Sunday 2–4 AM. The platform may be briefly unavailable. All your progress and downloads are safe — see you after maintenance!',
    priority: 'normal',
    comments: [],
    reactions: [{ type: 'like' }],
  },
  {
    title: 'Congratulations to Our Top Learners!',
    content:
      'Huge shoutout to Usman Tariq for completing the Freelancing course with a perfect score on the final assignment, and to everyone who submitted success stories this month — keep them coming!',
    priority: 'urgent',
    comments: [{ userName: 'Bilal Hussain', content: 'Well deserved! Congrats Usman!' }],
    reactions: [{ type: 'celebrate' }, { type: 'celebrate' }, { type: 'love' }],
  },
];

const physicalClasses = [
  {
    title: 'Weekend Web Development Workshop',
    description:
      'Hands-on weekend workshop covering HTML, CSS and JavaScript basics. Bring your own laptop. Perfect for absolute beginners who want structured in-person guidance.',
    location: 'Main Campus — Lab 2, Block C',
    schedule: 'Sat-Sun, 10 AM – 1 PM',
    totalSeats: 30,
    fee: 4000,
    status: 'upcoming',
    instructor: 'Sir Salim Khan',
  },
  {
    title: 'Freelancing Bootcamp — Cohort 3',
    description:
      'Two-week intensive bootcamp: profile setup, client hunting, proposals and pricing. Includes 1-on-1 mentorship sessions and a certificate on completion.',
    location: 'City Center, Room 204',
    schedule: 'Mon/Wed/Fri, 5 PM – 7 PM',
    totalSeats: 20,
    fee: 9000,
    status: 'ongoing',
    instructor: 'Miss Ayesha Siddiqui',
  },
  {
    title: 'English Speaking Summer Camp',
    description:
      'Four-week spoken English camp focused on fluency and confidence. Daily speaking drills, group discussions and interview simulations.',
    location: 'Online (Live Zoom)',
    schedule: 'Daily, 7 PM – 8:30 PM',
    totalSeats: 50,
    fee: 6000,
    status: 'completed',
    instructor: 'Sir Salim Khan',
  },
];

const successStories = [
  {
    title: 'From Zero to First Freelance Client in 6 Weeks',
    content:
      'I joined the Freelancing course with no idea how to start. After completing the proposals and pricing modules, I landed my first Upwork client within 6 weeks — a logo design project worth $150. The mentorship sessions made all the difference.',
    platform: 'Upwork',
    timeframe: '6 weeks',
    salesAmount: 150,
    status: 'approved',
    featured: true,
    likes: 24,
  },
  {
    title: 'Got Promoted to Junior Developer',
    content:
      'The Full-Stack Bootcamp gave me the portfolio projects I needed. I applied to 12 companies and got 3 interviews — now I am working as a junior developer at a software house in Lahore.',
    platform: 'Local Software House',
    timeframe: '4 months',
    status: 'approved',
    featured: false,
    likes: 18,
  },
  {
    title: 'Passed My English Proficiency Test',
    content:
      'I was nervous about the speaking test but the interview masterclass prepared me well. Scored Band 7 equivalent and got my scholarship confirmation!',
    platform: 'University Admission',
    timeframe: '8 weeks',
    status: 'pending',
    featured: false,
    likes: 0,
  },
];

const queries = [
  {
    subject: 'Payments',
    question: 'How do I submit my payment for a course?',
    answer:
      'Go to the Payment page, choose your course and payment method (JazzCash, EasyPaisa or Bank Transfer), send the amount, then upload a screenshot of your transaction. Access is activated once the admin approves your payment — usually within 24 hours.',
    status: 'answered',
    isPublic: true,
    likes: 12,
    answered: true,
  },
  {
    subject: 'Offline Access',
    question: 'Can I download videos and watch without internet?',
    answer:
      'Yes! Use the Downloads page to save videos to your device. Once downloaded, they play fully offline — perfect for areas with limited connectivity.',
    status: 'answered',
    isPublic: true,
    likes: 8,
    answered: true,
  },
  {
    subject: 'Certificates',
    question: 'Do I get a certificate after finishing a course?',
    answer:
      'Yes, a PDF certificate is auto-issued when you complete all videos in a course (90% watch progress). You can view and download it from the Certificates page.',
    status: 'answered',
    isPublic: true,
    likes: 15,
    answered: true,
  },
  {
    subject: 'Course Access',
    question: 'Is there a time limit to finish the course after enrolling?',
    answer: null,
    status: 'open',
    isPublic: false,
    likes: 0,
    answered: false,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  console.log('Connected:', db.databaseName);

  // Skip if demo data already exists
  const existing = await db.collection('courses').countDocuments();
  if (existing > 0) {
    console.log(`courses collection already has ${existing} docs — skipping demo seed.`);
    process.exit(0);
  }

  const admin = await db.collection('users').findOne({ role: 'admin' });
  if (!admin) {
    console.error('No admin user found — run scripts/seed-admin.cjs first.');
    process.exit(1);
  }
  const adminId = admin._id;
  const studentPasswordHash = await bcrypt.hash('Student@123', 10);

  // ── Courses ──────────────────────────────────────────────────────────────
  const courseIds = [];
  for (const c of courses) {
    const doc = {
      _id: oid(),
      title: c.title,
      description: c.description,
      localThumbnailPath: c.thumb,
      price: c.price,
      videos: c.videos.map((v) => ({ _id: oid(), ...v })),
      createdAt: daysAgo(20 + courseIds.length * 3),
      updatedAt: daysAgo(2),
    };
    await db.collection('courses').insertOne(doc);
    courseIds.push(doc._id);
    console.log('  course:', c.title);
  }

  // ── Students + payments ──────────────────────────────────────────────────
  const studentIds = [];
  const studentDocs = [];
  for (const s of students) {
    const id = oid();
    studentIds.push(id);
    studentDocs.push({
      _id: id,
      name: s.name,
      email: s.email,
      passwordHash: studentPasswordHash,
      whatsapp: s.whatsapp,
      role: 'student',
      status: s.status,
      enrolledCourseIds: s.enrolled.map((i) => courseIds[i]),
      accessExpiresAt: null,
      createdAt: daysAgo(15 + studentDocs.length * 2),
      updatedAt: daysAgo(1),
    });
    console.log('  student:', s.email, `(${s.status})`);
  }
  await db.collection('users').insertMany(studentDocs);

  const payments = [];
  students.forEach((s, i) => {
    if (s.paymentStatus === 'approved' || s.paymentStatus === 'pending') {
      const courseIdx = s.enrolled[0];
      payments.push({
        _id: oid(),
        userId: studentIds[i],
        courseId: courseIds[courseIdx],
        name: s.name,
        email: s.email,
        paymentMethod: i % 2 === 0 ? 'JazzCash' : 'EasyPaisa',
        amount: courses[courseIdx].price,
        currency: 'PKR',
        localScreenshotPath: `receipts/${s.email.split('@')[0]}-payment.png`,
        status: s.paymentStatus,
        submittedAt: daysAgo(10 + i),
        reviewedAt: s.paymentStatus === 'approved' ? daysAgo(9 + i) : null,
        reviewedBy: s.paymentStatus === 'approved' ? adminId : null,
        adminNote: s.paymentStatus === 'approved' ? 'Payment verified. Access granted.' : '',
      });
    }
  });
  await db.collection('payments').insertMany(payments);
  console.log('  payments:', payments.length);

  // ── Progress ─────────────────────────────────────────────────────────────
  const insertedCourses = await db.collection('courses').find({}).toArray();
  const courseById = new Map(insertedCourses.map((c) => [c._id.toString(), c]));
  const progressFinal = [];
  students.forEach((s, i) => {
    for (const [ci, vi] of s.progress) {
      const video = courseById.get(courseIds[ci].toString())?.videos[vi];
      progressFinal.push({
        userId: studentIds[i],
        courseId: courseIds[ci],
        videoId: video._id,
        watchedSeconds: Math.floor(video.duration * 0.95),
        completed: true,
        updatedAt: daysAgo(1 + vi),
      });
    }
  });
  await db.collection('progress').insertMany(progressFinal);
  console.log('  progress records:', progressFinal.length);

  // ── Notifications ────────────────────────────────────────────────────────
  const notifDocs = notifications.map((n, i) => ({
    _id: oid(),
    authorId: adminId,
    title: n.title,
    content: n.content,
    attachments: [],
    targetAudience: 'all',
    comments: (n.comments || []).map((c) => ({
      _id: oid(),
      userId: studentIds[0],
      userName: c.userName,
      content: c.content,
      reactions: (c.reactions || []).map((r) => ({
        userId: studentIds[0],
        type: r.type,
        createdAt: daysAgo(1),
      })),
      replies: [],
      createdAt: daysAgo(2 + i),
      updatedAt: daysAgo(2 + i),
    })),
    reactions: (n.reactions || []).map((r, j) => ({
      userId: studentIds[j % studentIds.length],
      type: r.type,
      createdAt: daysAgo(1 + j),
    })),
    priority: n.priority,
    isActive: true,
    createdAt: daysAgo(3 + i * 2),
    updatedAt: daysAgo(3 + i * 2),
  }));
  await db.collection('notificationposts').insertMany(notifDocs);
  console.log('  notifications:', notifDocs.length);

  // ── Physical classes + registrations ─────────────────────────────────────
  const classIds = [];
  const classDocs = physicalClasses.map((c, i) => {
    const id = oid();
    classIds.push(id);
    return {
      _id: id,
      ...c,
      startDate: daysAgo(-7 + i * 14), // some upcoming, one completed
      endDate: daysAgo(-7 + i * 14 + 30),
      availableSeats: c.totalSeats - (c.status === 'completed' ? 18 : 5),
      createdAt: daysAgo(25),
      updatedAt: daysAgo(5),
    };
  });
  await db.collection('physicalclasses').insertMany(classDocs);

  const regDocs = [
    { classIdx: 0, studentIdx: 0, status: 'approved', paid: 2000, history: [{ amount: 2000, notes: 'First installment' }] },
    { classIdx: 0, studentIdx: 2, status: 'pending', paid: 0, history: [] },
    { classIdx: 1, studentIdx: 1, status: 'approved', paid: 9000, history: [{ amount: 9000, notes: 'Full fee paid' }] },
    { classIdx: 1, studentIdx: 4, status: 'approved', paid: 4500, history: [{ amount: 4500, notes: '50% advance' }] },
    { classIdx: 2, studentIdx: 3, status: 'completed', paid: 6000, history: [{ amount: 6000, notes: 'Full fee paid' }], completed: true },
  ];
  const regs = regDocs.map((r) => {
    const cls = physicalClasses[r.classIdx];
    const remaining = cls.fee - r.paid;
    return {
      _id: oid(),
      classId: classIds[r.classIdx],
      userId: studentIds[r.studentIdx],
      status: r.status,
      totalFee: cls.fee,
      paidAmount: r.paid,
      remainingAmount: remaining,
      paymentHistory: r.history.map((h) => ({
        amount: h.amount,
        date: daysAgo(5),
        notes: h.notes,
      })),
      registrationDate: daysAgo(12),
      completionDate: r.completed ? daysAgo(2) : undefined,
      certificateIssued: !!r.completed,
      certificateId: r.completed ? `PCERT-${String(r.studentIdx + 1).padStart(4, '0')}` : undefined,
      createdAt: daysAgo(12),
      updatedAt: daysAgo(2),
    };
  });
  await db.collection('physicalclassregistrations').insertMany(regs);
  console.log('  physical classes:', classDocs.length, '| registrations:', regs.length);

  // ── Success stories ──────────────────────────────────────────────────────
  const storyDocs = successStories.map((s, i) => ({
    _id: oid(),
    studentId: studentIds[i],
    studentName: students[i].name,
    studentEmail: students[i].email,
    studentWhatsapp: students[i].whatsapp,
    studentImagePath: students[i].avatar,
    title: s.title,
    content: s.content,
    images: [],
    salesAmount: s.salesAmount,
    platform: s.platform,
    timeframe: s.timeframe,
    status: s.status,
    likes: s.likes,
    featured: s.featured,
    createdAt: daysAgo(8 + i * 3),
    updatedAt: daysAgo(4),
  }));
  await db.collection('successstories').insertMany(storyDocs);
  console.log('  success stories:', storyDocs.length);

  // ── Queries ──────────────────────────────────────────────────────────────
  const queryDocs = queries.map((q, i) => ({
    _id: oid(),
    userId: studentIds[i % studentIds.length],
    subject: q.subject,
    question: q.question,
    answer: q.answer ?? undefined,
    answeredBy: q.answered ? adminId : undefined,
    answeredAt: q.answered ? daysAgo(4) : undefined,
    status: q.status,
    isPublic: q.isPublic,
    likes: q.likes,
    createdAt: daysAgo(6 + i),
    updatedAt: daysAgo(4),
  }));
  await db.collection('queries').insertMany(queryDocs);
  console.log('  queries:', queryDocs.length);

  // ── Certificates ─────────────────────────────────────────────────────────
  const certDocs = [
    {
      studentId: studentIds[4], // Usman — completed freelance course (all 5 videos)
      courseId: courseIds[2],
      certificateId: 'CERT-2026-0001',
      studentName: students[4].name,
      courseName: courses[2].title,
      completionDate: daysAgo(2),
      issueDate: daysAgo(2),
      instructorName: 'Course Platform',
      verificationCode: crypto.randomBytes(8).toString('hex').toUpperCase(),
    },
    {
      studentId: studentIds[2], // Bilal — physical class completed
      physicalClassId: classIds[2],
      certificateId: 'CERT-2026-0002',
      studentName: students[2].name,
      courseName: physicalClasses[2].title,
      completionDate: daysAgo(2),
      issueDate: daysAgo(2),
      instructorName: physicalClasses[2].instructor,
      verificationCode: crypto.randomBytes(8).toString('hex').toUpperCase(),
    },
  ];
  await db.collection('certificates').insertMany(certDocs);
  console.log('  certificates:', certDocs.length);

  console.log('\nDone! Demo data seeded.');
  console.log('Login credentials:');
  console.log('  Admin:    admin@gmail.com / Admin@1234');
  students.forEach((s) => console.log(`  Student:  ${s.email} / ${s.password}`));
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
