import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Job from './models/Job.js';
import Application from './models/Application.js';
import CV from './models/CV.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tanittalent');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});
    await CV.deleteMany({});

    // Create Users
    console.log('👥 Creating users...');
    
    // Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@tanittalent.com',
      password: 'admin123',
      role: 'admin',
      isActive: true
    });

    // Recruiters
    const recruiter1 = await User.create({
      name: 'John Recruiter',
      email: 'recruiter@techcorp.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true
    });

    const recruiter2 = await User.create({
      name: 'Sarah HR',
      email: 'sarah@innovatelabs.com',
      password: 'recruiter123',
      role: 'recruiter',
      isActive: true
    });

    // Candidates
    const candidate1 = await User.create({
      name: 'Alice Developer',
      email: 'alice@example.com',
      password: 'candidate123',
      role: 'candidate',
      isActive: true
    });

    const candidate2 = await User.create({
      name: 'Bob Engineer',
      email: 'bob@example.com',
      password: 'candidate123',
      role: 'candidate',
      isActive: true
    });

    const candidate3 = await User.create({
      name: 'Charlie Smith',
      email: 'charlie@example.com',
      password: 'candidate123',
      role: 'candidate',
      isActive: true
    });

    const candidate4 = await User.create({
      name: 'Diana Johnson',
      email: 'diana@example.com',
      password: 'candidate123',
      role: 'candidate',
      isActive: true
    });

    console.log('✅ Users created');

    // Create Jobs
    console.log('💼 Creating jobs...');
    
    const job1 = await Job.create({
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'Remote',
      type: 'Full-time',
      experienceLevel: 'Senior (5+ years)',
      salaryRange: '$120k - $160k',
      requiredSkills: ['React', 'TypeScript', 'Node.js', 'CSS', 'JavaScript'],
      description: `We're looking for a Senior Frontend Developer to join our growing team. You'll be working on cutting-edge web applications using the latest technologies and best practices.

Responsibilities:
- Build and maintain high-quality web applications
- Collaborate with designers and backend developers
- Write clean, maintainable code
- Mentor junior developers

Requirements:
- 5+ years of experience with React
- Strong knowledge of TypeScript
- Experience with modern CSS frameworks
- Excellent problem-solving skills`,
      recruiter: recruiter1._id,
      status: 'active'
    });

    const job2 = await Job.create({
      title: 'React Engineer',
      company: 'InnovateLabs',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experienceLevel: 'Mid-level (3-5 years)',
      salaryRange: '$100k - $140k',
      requiredSkills: ['React', 'JavaScript', 'Redux', 'REST API', 'Git'],
      description: `Join our innovative team building next-generation web applications. We're looking for a passionate React Engineer who loves creating amazing user experiences.

What you'll do:
- Develop new user-facing features
- Build reusable components
- Optimize applications for speed
- Collaborate with cross-functional teams

What we're looking for:
- 3+ years of React experience
- Strong JavaScript fundamentals
- Experience with state management
- Team player with great communication skills`,
      recruiter: recruiter2._id,
      status: 'active'
    });

    const job3 = await Job.create({
      title: 'Full Stack Developer',
      company: 'StartupHub',
      location: 'Remote',
      type: 'Remote',
      experienceLevel: 'Mid-level (3-5 years)',
      salaryRange: '$80k - $120k',
      requiredSkills: ['JavaScript', 'Node.js', 'React', 'MongoDB', 'Express'],
      description: `We're a fast-growing startup looking for a Full Stack Developer to help build our platform from the ground up.

Your role:
- Design and implement full-stack features
- Work with modern JavaScript frameworks
- Build scalable backend services
- Contribute to architecture decisions

Requirements:
- 3+ years full-stack development
- Experience with MERN stack
- Strong problem-solving skills
- Startup mindset`,
      recruiter: recruiter1._id,
      status: 'active'
    });

    const job4 = await Job.create({
      title: 'UI/UX Developer',
      company: 'DesignCo',
      location: 'New York, NY',
      type: 'Full-time',
      experienceLevel: 'Mid-level (3-5 years)',
      salaryRange: '$90k - $130k',
      requiredSkills: ['HTML', 'CSS', 'JavaScript', 'Figma', 'React', 'UI/UX Design'],
      description: `Looking for a creative UI/UX Developer who can bridge the gap between design and development.

Responsibilities:
- Transform designs into pixel-perfect interfaces
- Create interactive prototypes
- Collaborate with designers
- Ensure responsive design

Skills needed:
- Strong HTML/CSS skills
- JavaScript and React
- Eye for design
- Figma experience`,
      recruiter: recruiter2._id,
      status: 'active'
    });

    const job5 = await Job.create({
      title: 'Backend Developer',
      company: 'DataTech',
      location: 'Austin, TX',
      type: 'Full-time',
      experienceLevel: 'Senior (5+ years)',
      salaryRange: '$130k - $170k',
      requiredSkills: ['Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
      description: `Join our backend team building scalable microservices and APIs.

What you'll do:
- Design and build RESTful APIs
- Optimize database queries
- Implement security best practices
- Deploy and monitor services

Requirements:
- 5+ years backend development
- Strong Node.js or Python
- Database design experience
- Cloud platform knowledge`,
      recruiter: recruiter1._id,
      status: 'active'
    });

    const job6 = await Job.create({
      title: 'JavaScript Developer',
      company: 'WebSolutions',
      location: 'Remote',
      type: 'Part-time',
      experienceLevel: 'Junior (1-2 years)',
      salaryRange: '$50k - $70k',
      requiredSkills: ['JavaScript', 'HTML', 'CSS', 'Git'],
      description: `Great opportunity for a junior developer to grow their skills in a supportive environment.

You'll learn:
- Modern JavaScript development
- Best coding practices
- Team collaboration
- Real-world project experience

We're looking for:
- 1+ year JavaScript experience
- Eagerness to learn
- Good communication
- Problem-solving mindset`,
      recruiter: recruiter2._id,
      status: 'active'
    });

    console.log('✅ Jobs created');

    // Create CVs for candidates
    console.log('📄 Creating CVs...');
    
    await CV.create({
      candidate: candidate1._id,
      filePath: '/uploads/cvs/alice_developer_cv.pdf',
      extractedText: 'Alice Developer - Senior Frontend Developer with 6 years experience in React, TypeScript, Node.js, CSS, JavaScript, Redux, Webpack, Git. Built multiple large-scale applications. Skills: React, TypeScript, Node.js, CSS, JavaScript, Redux. Experience: 6 years.'
    });

    await CV.create({
      candidate: candidate2._id,
      filePath: '/uploads/cvs/bob_engineer_cv.pdf',
      extractedText: 'Bob Engineer - Full Stack Developer with 4 years experience in JavaScript, Node.js, React, MongoDB, Express, Python, AWS. Strong backend and frontend skills. Skills: JavaScript, Node.js, React, MongoDB, Express, Python. Experience: 4 years.'
    });

    await CV.create({
      candidate: candidate3._id,
      filePath: '/uploads/cvs/charlie_smith_cv.pdf',
      extractedText: 'Charlie Smith - React Developer with 3 years experience in React, JavaScript, Redux, HTML, CSS, Git. Passionate about creating great user experiences. Skills: React, JavaScript, Redux, HTML, CSS. Experience: 3 years.'
    });

    await CV.create({
      candidate: candidate4._id,
      filePath: '/uploads/cvs/diana_johnson_cv.pdf',
      extractedText: 'Diana Johnson - UI/UX Developer with 4 years experience in HTML, CSS, JavaScript, Figma, React, UI/UX Design. Strong design and development skills. Skills: HTML, CSS, JavaScript, Figma, React, UI/UX Design. Experience: 4 years.'
    });

    console.log('✅ CVs created');

    // Create Applications
    console.log('📝 Creating applications...');
    
    // Get CV data for candidates
    const cv1 = await CV.findOne({ candidate: candidate1._id });
    const cv2 = await CV.findOne({ candidate: candidate2._id });
    const cv3 = await CV.findOne({ candidate: candidate3._id });
    const cv4 = await CV.findOne({ candidate: candidate4._id });
    
    // Alice applies to Senior Frontend Developer (high match)
    await Application.create({
      job: job1._id,
      candidate: candidate1._id,
      cvPath: cv1.filePath,
      cvText: cv1.extractedText,
      matchScore: 92,
      status: 'pending',
      appliedAt: new Date('2026-05-18')
    });

    // Alice applies to React Engineer (good match)
    await Application.create({
      job: job2._id,
      candidate: candidate1._id,
      cvPath: cv1.filePath,
      cvText: cv1.extractedText,
      matchScore: 87,
      status: 'accepted',
      appliedAt: new Date('2026-05-15')
    });

    // Bob applies to Full Stack Developer (excellent match)
    await Application.create({
      job: job3._id,
      candidate: candidate2._id,
      cvPath: cv2.filePath,
      cvText: cv2.extractedText,
      matchScore: 95,
      status: 'pending',
      appliedAt: new Date('2026-05-17')
    });

    // Bob applies to Backend Developer (good match)
    await Application.create({
      job: job5._id,
      candidate: candidate2._id,
      cvPath: cv2.filePath,
      cvText: cv2.extractedText,
      matchScore: 84,
      status: 'pending',
      appliedAt: new Date('2026-05-16')
    });

    // Charlie applies to React Engineer (good match)
    await Application.create({
      job: job2._id,
      candidate: candidate3._id,
      cvPath: cv3.filePath,
      cvText: cv3.extractedText,
      matchScore: 88,
      status: 'pending',
      appliedAt: new Date('2026-05-19')
    });

    // Charlie applies to JavaScript Developer (decent match)
    await Application.create({
      job: job6._id,
      candidate: candidate3._id,
      cvPath: cv3.filePath,
      cvText: cv3.extractedText,
      matchScore: 76,
      status: 'rejected',
      appliedAt: new Date('2026-05-14')
    });

    // Diana applies to UI/UX Developer (excellent match)
    await Application.create({
      job: job4._id,
      candidate: candidate4._id,
      cvPath: cv4.filePath,
      cvText: cv4.extractedText,
      matchScore: 94,
      status: 'accepted',
      appliedAt: new Date('2026-05-18')
    });

    // Diana applies to React Engineer (good match)
    await Application.create({
      job: job2._id,
      candidate: candidate4._id,
      cvPath: cv4.filePath,
      cvText: cv4.extractedText,
      matchScore: 82,
      status: 'pending',
      appliedAt: new Date('2026-05-16')
    });

    console.log('✅ Applications created');

    console.log('\n🎉 Test data seeded successfully!\n');
    console.log('📋 Test Accounts:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👤 Admin:');
    console.log('   Email: admin@tanittalent.com');
    console.log('   Password: admin123');
    console.log('');
    console.log('👔 Recruiters:');
    console.log('   Email: recruiter@techcorp.com');
    console.log('   Password: recruiter123');
    console.log('   ');
    console.log('   Email: sarah@innovatelabs.com');
    console.log('   Password: recruiter123');
    console.log('');
    console.log('👨‍💻 Candidates:');
    console.log('   Email: alice@example.com');
    console.log('   Password: candidate123');
    console.log('   ');
    console.log('   Email: bob@example.com');
    console.log('   Password: candidate123');
    console.log('   ');
    console.log('   Email: charlie@example.com');
    console.log('   Password: candidate123');
    console.log('   ');
    console.log('   Email: diana@example.com');
    console.log('   Password: candidate123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n📊 Data Summary:');
    console.log(`   • ${await User.countDocuments()} Users`);
    console.log(`   • ${await Job.countDocuments()} Jobs`);
    console.log(`   • ${await Application.countDocuments()} Applications`);
    console.log(`   • ${await CV.countDocuments()} CVs`);
    console.log('');

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await mongoose.connection.close();
    console.log('👋 Database connection closed');
  }
};

// Run the seed
connectDB().then(() => seedData());
