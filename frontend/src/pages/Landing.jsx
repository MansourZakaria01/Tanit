import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated, role } = useAuth();

  const getDashboardLink = () => {
    if (role === 'candidate') return '/candidate/dashboard';
    if (role === 'recruiter') return '/recruiter/dashboard';
    if (role === 'admin') return '/admin/dashboard';
    return '/';
  };

  const problems = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      title: 'Manual CV Review',
      description: 'Hours wasted reviewing hundreds of resumes manually without smart filtering.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Slow Selection',
      description: 'Traditional hiring processes take weeks or months to find the right candidate.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'No Smart Matching',
      description: 'Generic job boards lack AI-powered compatibility scoring and recommendations.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
        </svg>
      ),
      title: 'Inefficient Flow',
      description: 'Poor candidate experience with no transparency or real-time feedback.',
    },
  ];

  const features = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'AI Matching Score',
      description: 'Get instant compatibility scores (0-100%) based on skills, experience, and job requirements using advanced AI algorithms.',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Dual Interfaces',
      description: 'Separate optimized dashboards for candidates and recruiters with role-specific features and insights.',
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: 'Automated CV Analysis',
      description: 'Our AI extracts skills, experience, and qualifications from CVs automatically, saving hours of manual work.',
    },
  ];

  const steps = [
    {
      number: 1,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      ),
      title: 'Upload CV',
      description: 'Candidates upload their resume and our AI analyzes it instantly.',
    },
    {
      number: 2,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      title: 'Browse Jobs',
      description: 'Smart recommendations show jobs matched to your profile.',
    },
    {
      number: 3,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      title: 'Apply',
      description: 'One-click applications with pre-filled information.',
    },
    {
      number: 4,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'See Match Score',
      description: 'View your compatibility score and track application status.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Red gradient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#C0392B]/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-black text-[#F5F0EB] mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Smart Tech Recruitment,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C0392B] to-[#8B0000]">
                Powered by AI
              </span>
            </h1>
            <p className="text-xl text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
              Connect top tech talent with leading companies through intelligent matching, 
              automated CV analysis, and AI-driven recommendations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {isAuthenticated ? (
                <Link to={getDashboardLink()}>
                  <button className="bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] text-lg px-8 py-4 rounded-lg font-bold transition-all shadow-lg shadow-[#C0392B]/20 hover:shadow-[#C0392B]/40" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Go to Dashboard →
                  </button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <button className="bg-[#C0392B] hover:bg-[#8B0000] text-[#F5F0EB] text-lg px-8 py-4 rounded-lg font-bold transition-all shadow-lg shadow-[#C0392B]/20 hover:shadow-[#C0392B]/40" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Get Started →
                    </button>
                  </Link>
                  <Link to="/login">
                    <button className="border-2 border-[#C0392B] text-[#C0392B] hover:bg-[#C0392B] hover:text-[#F5F0EB] text-lg px-8 py-4 rounded-lg font-bold transition-all" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      Sign In
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#0A0A0A] to-[#161616]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Traditional Hiring is Broken
            </h2>
            <p className="text-lg text-[#A0A0A0]">
              Old-school recruitment methods waste time and miss great talent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((problem, index) => (
              <div
                key={index}
                className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-colors group"
              >
                <div className="text-[#C0392B] mb-4 group-hover:scale-110 transition-transform">
                  {problem.icon}
                </div>
                <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {problem.title}
                </h3>
                <p className="text-[#A0A0A0]">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-[#161616]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Intelligent Features
            </h2>
            <p className="text-lg text-[#A0A0A0]">
              Everything you need for modern tech recruitment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-xl p-8 hover:border-[#C0392B] transition-all hover:shadow-lg hover:shadow-[#C0392B]/10"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-lg flex items-center justify-center mb-6 text-[#F5F0EB]">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#F5F0EB] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-[#A0A0A0]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Matching Section */}
      <section className="py-20 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              AI-Powered Smart Matching
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-3xl mx-auto">
              Our platform uses advanced AI to match candidates with perfect opportunities,
              showing real-time compatibility scores and insights.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-[#C0392B] to-[#8B0000] p-1 rounded-2xl">
              <div className="bg-[#161616] rounded-xl p-8">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-[#C0392B]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#F39C12]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27AE60]"></div>
                  <span className="ml-4 text-[#A0A0A0] text-sm">AI Matching Dashboard</span>
                </div>

                {/* Match Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Job Match 1 */}
                  <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-6 hover:border-[#C0392B] transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[#A0A0A0] text-sm font-medium">Job Match 1</span>
                      <span className="text-[#27AE60] text-3xl font-black" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>92%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="relative h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-[#C0392B] via-[#F39C12] to-[#27AE60]"
                        style={{ width: '92%' }}
                      ></div>
                    </div>
                  </div>

                  {/* Job Match 2 */}
                  <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-6 hover:border-[#C0392B] transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[#A0A0A0] text-sm font-medium">Job Match 2</span>
                      <span className="text-[#27AE60] text-3xl font-black" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>87%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="relative h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-[#C0392B] via-[#F39C12] to-[#27AE60]"
                        style={{ width: '87%' }}
                      ></div>
                    </div>
                  </div>

                  {/* Job Match 3 */}
                  <div className="bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg p-6 hover:border-[#C0392B] transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[#A0A0A0] text-sm font-medium">Job Match 3</span>
                      <span className="text-[#F39C12] text-3xl font-black" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>76%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="relative h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-[#C0392B] via-[#F39C12] to-[#27AE60]"
                        style={{ width: '76%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#F5F0EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Instant Analysis
              </h3>
              <p className="text-[#A0A0A0]">
                Get compatibility scores in seconds, not days
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#F5F0EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Smart Rankings
              </h3>
              <p className="text-[#A0A0A0]">
                Candidates ranked by compatibility, not just keywords
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C0392B] to-[#8B0000] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#F5F0EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Full Transparency
              </h3>
              <p className="text-[#A0A0A0]">
                See exactly why you're a match with detailed insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 bg-gradient-to-b from-[#161616] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#F5F0EB] mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              How It Works
            </h2>
            <p className="text-lg text-[#A0A0A0]">
              Four simple steps to find your dream job
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-[#161616] border border-[#2A2A2A] rounded-xl p-6 hover:border-[#C0392B] transition-colors">
                  <div className="w-12 h-12 bg-[#C0392B] rounded-full flex items-center justify-center text-[#F5F0EB] font-black text-xl mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {step.number}
                  </div>
                  <div className="text-[#C0392B] mb-4">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#F5F0EB] mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-[#A0A0A0] text-sm">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#2A2A2A]">
                    <svg className="w-4 h-4 text-[#C0392B] absolute -top-1.5 right-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#8B0000] to-[#C0392B] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#F5F0EB] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F5F0EB] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-[#F5F0EB] mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Join TanitTalent Today
          </h2>
          <p className="text-xl text-[#F5F0EB]/90 mb-8 max-w-2xl mx-auto">
            Whether you're looking for your next opportunity or searching for top talent, 
            our AI-powered platform has you covered.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register?role=candidate">
              <button className="bg-[#F5F0EB] text-[#8B0000] hover:bg-white text-lg px-8 py-4 rounded-lg font-black transition-all" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                I'm a Candidate
              </button>
            </Link>
            <Link to="/register?role=recruiter">
              <button className="border-2 border-[#F5F0EB] text-[#F5F0EB] hover:bg-[#F5F0EB] hover:text-[#8B0000] text-lg px-8 py-4 rounded-lg font-black transition-all" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                I'm a Recruiter
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A] py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#A0A0A0]">
            © 2026 TanitTalent. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
