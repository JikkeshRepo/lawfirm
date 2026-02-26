import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ChevronDown, Settings, BookOpen, Briefcase, Trophy, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="flex items-center justify-between py-6 px-8 md:px-16 lg:px-24">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#355487] rounded flex items-center justify-center">
           <span className="text-white font-bold text-xl leading-none">M</span>
        </div>
        <span className="text-xl font-semibold tracking-wide text-[#355487]">MINARA</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider uppercase text-gray-700">
        <a href="#" className="hover:text-[#355487]">Home</a>
        <a href="#" className="hover:text-[#355487]">About Us</a>
        <a href="#" className="hover:text-[#355487]">Service</a>
        <a href="#" className="flex items-center gap-1 hover:text-[#355487]">Pages <ChevronDown className="w-4 h-4" /></a>
        <a href="#" className="hover:text-[#355487]">Blog</a>
        <a href="#" className="hover:text-[#355487]">Contact</a>
      </div>
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="px-8 md:px-16 lg:px-24 pt-12 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="max-w-xl">
        <p className="text-xs font-semibold tracking-widest text-gray-500 mb-6 uppercase">#Welcome to Minara</p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium text-gray-900 leading-[1.1] mb-6">
          Expert Legal<br/>Representation<br/>You Can Trust
        </h1>
        <p className="text-gray-600 mb-10 text-lg max-w-md">
          Committed to protecting your rights with professionalism and integrity
        </p>
        <button className="bg-[#355487] text-white pl-6 pr-2 py-2 rounded flex items-center gap-4 font-medium hover:bg-[#2a4470] transition-colors w-fit">
          <span className="text-sm">FREE CONSULTATION</span>
          <div className="bg-white/20 p-2 rounded-sm">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </button>
      </div>
      <div className="relative">
        <div className="rounded-[2rem] overflow-hidden h-[600px] w-full max-w-md mx-auto relative">
          <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" alt="Lawyer" className="w-full h-full object-cover" />
        </div>
        
        <div className="absolute top-16 -right-4 md:-right-12 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-xl border border-white/20">
          <div className="text-center">
            <p className="text-4xl font-bold text-[#355487] mb-1">25<span className="text-xl align-top">Th</span></p>
            <p className="text-xs text-gray-500 font-medium">Years of Experience</p>
          </div>
        </div>

        <div className="absolute bottom-16 -left-4 md:-left-12 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-white/20 flex flex-col gap-3">
          <div className="flex -space-x-3">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client" />
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client" />
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Client" />
          </div>
          <p className="text-xs text-gray-600 font-medium">Trusted by 250+ happy clients</p>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="px-8 md:px-16 lg:px-24 py-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase">About Our Firm</p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-gray-900 mb-6">
            Committed to Justice. Focused<br/>on You.
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl text-lg">
            Founded on the principles of integrity, dedication, and results, our law firm has served individuals and businesses for over two decades. We believe in personalized legal strategies and compassionate advocacy.
          </p>
          <button className="bg-[#355487] text-white pl-6 pr-2 py-2 rounded flex items-center gap-4 font-medium hover:bg-[#2a4470] transition-colors w-fit">
            <span className="text-sm">MEET OUR TEAM</span>
            <div className="bg-white/20 p-2 rounded-sm">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>

      <div className="bg-[#F4F7FA] rounded-[2rem] p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-8 w-full">
          <div>
            <h3 className="text-4xl font-medium text-gray-900 mb-2">15th</h3>
            <p className="text-sm text-gray-600">Cases Successfully Resolved</p>
          </div>
          <div className="w-full h-px bg-gray-200"></div>
          <div>
            <h3 className="text-4xl font-medium text-gray-900 mb-2">97%</h3>
            <p className="text-sm text-gray-600">Client Satisfaction Rate</p>
          </div>
          <div className="w-full h-px bg-gray-200"></div>
          <div>
            <h3 className="text-4xl font-medium text-gray-900 mb-2">14+</h3>
            <p className="text-sm text-gray-600">Years of Legal Excellence</p>
          </div>
        </div>
        <div className="flex-[2] w-full h-[400px]">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" alt="Team" className="w-full h-full object-cover rounded-2xl" />
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Real Estate Law",
      desc: "Protecting your property rights in every real estate transaction.",
      img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Personal Injury Law",
      desc: "Helping injury victims recover compensation and peace of mind.",
      img: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Criminal Defense",
      desc: "Protecting your rights and building strong defenses in criminal cases.",
      img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Corporate & Business Law",
      desc: "Smart legal solutions for businesses at every stage of growth.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Family Law",
      desc: "Guiding families through legal challenges with empathy and expertise.",
      img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="px-8 md:px-16 lg:px-24 py-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase">Our Services</p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900 max-w-2xl">
            Comprehensive Legal Services Tailored To Protect Your Rights
          </h2>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-6 pb-8 snap-x hide-scrollbar">
        {services.map((s, i) => (
          <div key={i} className="min-w-[280px] md:min-w-[320px] snap-start border border-gray-100 rounded-2xl overflow-hidden group hover:shadow-lg transition-shadow bg-white">
            <div className="h-48 overflow-hidden">
              <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-end gap-4 mt-4">
        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
};

const WhyChooseUs = () => {
  const features = [
    { icon: <Settings className="w-6 h-6" />, title: "Personalized Legal Strategies" },
    { icon: <BookOpen className="w-6 h-6" />, title: "Transparent Communication" },
    { icon: <Briefcase className="w-6 h-6" />, title: "Proven Courtroom Experience" },
    { icon: <Trophy className="w-6 h-6" />, title: "Award-Winning Attorneys" }
  ];

  return (
    <div className="px-8 md:px-16 lg:px-24 py-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
        <div className="rounded-[2rem] overflow-hidden h-[500px]">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" alt="Team" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-4">Why Choose Our Firm?</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Your Legal Partner with Integrity and Results
          </h2>
          <p className="text-gray-600 text-lg">
            Choosing the right legal partner makes all the difference. Our firm combines experience, compassion, and a relentless pursuit of justice.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <div key={i} className="bg-[#F8FAFC] p-8 rounded-2xl flex flex-col gap-4">
            <div className="text-gray-700">
              {f.icon}
            </div>
            <h3 className="font-medium text-gray-900 max-w-[150px]">{f.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      text: "Their litigation team was outstanding—thorough, well-prepared, and persuasive in court. I felt confident knowing they were representing me.",
      name: "Michael Torres",
      role: "Creative Director",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
      text: "Empathetic and results-driven.",
      name: "Amira Patel",
      role: "Head of Communications",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      text: "I was impressed by the firm's deep legal expertise and their ability to explain complex issues in simple terms. They truly advocate for their clients and work diligently to achieve the best possible outcome.",
      name: "Thomas Blake",
      role: "Operations Lead",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      text: "Trusted advisors in corporate law.",
      name: "Sarah Bennett",
      role: "Marketing Director",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <div className="px-8 md:px-16 lg:px-24 py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-4">Testimonials</p>
        <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-12">
          What Our Clients Say
        </h2>

        <div className="flex overflow-x-auto gap-6 pb-8 snap-x hide-scrollbar">
          {testimonials.map((t, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[350px] snap-start bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-full">
              <div>
                <span className="text-5xl font-medium text-gray-900 leading-none block mb-4">99</span>
                <p className="text-gray-700 mb-8">{t.text}</p>
              </div>
              <div className="flex items-center gap-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Blog = () => {
  return (
    <div className="px-8 md:px-16 lg:px-24 py-24 bg-white">
      <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-4">Our Blog</p>
      <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-12">
        Latest Health Tips & Articles
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 relative rounded-2xl overflow-hidden group h-[400px] lg:h-auto">
          <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1200" alt="Blog" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
            <p className="text-white/80 text-xs font-semibold tracking-widest uppercase mb-2">Corporate Law</p>
            <h3 className="text-2xl md:text-3xl font-medium text-white max-w-lg">
              Why Every Business Needs a Corporate Lawyer on Their Team
            </h3>
          </div>
        </div>
        
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="relative rounded-2xl overflow-hidden group h-[200px] lg:h-[190px]">
            <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600" alt="Blog" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-lg font-medium text-white">
                What Civil Litigation Lawyers Do—and When You Need One
              </h3>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden group h-[200px] lg:h-[190px]">
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600" alt="Blog" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-lg font-medium text-white">
                How to Choose the Right Law Firm for Your Legal Needs
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    "What areas of law does your firm specialize in?",
    "How do I schedule a consultation with your firm?",
    "What should I bring to my first legal consultation?",
    "How does your billing process work?",
    "Do I really need a lawyer for my legal issue?"
  ];

  return (
    <div className="px-8 md:px-16 lg:px-24 py-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-4">F.A.Q</p>
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
            Common Questions
          </h2>
          <p className="text-gray-600 mb-4">
            Can't find the answer you're looking for? Please chat to our friendly team or write us an email at
          </p>
          <a href="mailto:info@minara.webflow.io" className="text-[#355487] font-medium hover:underline">
            info@minara.webflow.io
          </a>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-4">
          {faqs.map((q, i) => (
            <div key={i} className="bg-[#F4F7FA] p-6 rounded-xl flex items-center justify-between cursor-pointer hover:bg-[#eaf0f5] transition-colors">
              <span className="font-medium text-gray-900">{q}</span>
              <ChevronDown className="w-5 h-5 text-gray-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CTA = () => {
  return (
    <div className="px-8 md:px-16 lg:px-24 py-32 bg-[#0B1320] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000" alt="Background" className="w-full h-full object-cover" />
      </div>
      
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <h2 className="text-4xl md:text-5xl font-medium text-white leading-tight max-w-lg">
          Ready to speak with one of our legal experts?
        </h2>
        <div className="flex md:justify-end">
          <button className="bg-[#355487] text-white pl-6 pr-2 py-2 rounded flex items-center gap-4 font-medium hover:bg-[#2a4470] transition-colors">
            <span className="text-sm">CONTACT OUR ATTORNEYS</span>
            <div className="bg-white/20 p-2 rounded-sm">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0B1320] px-8 md:px-16 lg:px-24 py-16 text-white border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        <div className="md:col-span-4 lg:col-span-5">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
               <span className="text-[#0B1320] font-bold text-xl leading-none">M</span>
            </div>
            <span className="text-xl font-semibold tracking-wide text-white">MINARA</span>
          </div>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
            We make it easy for you to find the perfect property that meets your needs. With thousands of listings across diverse property types, a dream home is just a few clicks away.
          </p>
        </div>
        
        <div className="md:col-span-2 lg:col-span-2">
          <h4 className="font-medium mb-6 text-sm uppercase tracking-wider">Pages</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-2">
          <h4 className="font-medium mb-6 text-sm uppercase tracking-wider">Utility</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Styleguide</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Licensing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
          </ul>
        </div>

        <div className="md:col-span-4 lg:col-span-3">
          <h4 className="font-medium mb-6 text-sm uppercase tracking-wider">Join For Exclusive Updates</h4>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent border-b border-gray-600 px-0 py-2 text-sm w-full focus:outline-none focus:border-white text-white"
            />
            <button className="bg-[#355487] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#2a4470] transition-colors ml-4 whitespace-nowrap">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500">
        <p>© 2025 Minara. All rights reserved. Powered by Webflow</p>
        <div className="flex items-center gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white">
      <div className="bg-[#F4F7FA]">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Blog />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
