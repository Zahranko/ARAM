"use client";

import { useState, useEffect } from "react";

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isScrolled ? 'bg-[#002147]' : 'bg-white'}`}>
              <span className={`font-serif font-bold text-xl ${isScrolled ? 'text-white' : 'text-[#002147]'}`}>A</span>
            </div>
            <span className={`font-serif font-bold text-xl ${isScrolled ? 'text-[#002147]' : 'text-white'}`}>
              ARAM
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#programs"
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-[#002147]" : "text-white/90 hover:text-white"
              }`}
            >
              Programs
            </a>
            <a
              href="#hospitals"
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-[#002147]" : "text-white/90 hover:text-white"
              }`}
            >
              Hospitals
            </a>
            <a
              href="#about"
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-[#002147]" : "text-white/90 hover:text-white"
              }`}
            >
              About Us
            </a>
            <a
              href="#contact"
              className={`font-medium transition-colors ${
                isScrolled ? "text-gray-700 hover:text-[#002147]" : "text-white/90 hover:text-white"
              }`}
            >
              Contact
            </a>
            <button className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-5 py-2.5 rounded-lg font-medium transition-all hover:shadow-lg">
              Student Portal
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? 'bg-[#002147]' : 'bg-white'} ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? 'bg-[#002147]' : 'bg-white'} ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 transition-all ${isScrolled ? 'bg-[#002147]' : 'bg-white'} ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20">
            <div className="flex flex-col space-y-4 pt-4">
              <a href="#programs" className={`font-medium ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Programs</a>
              <a href="#hospitals" className={`font-medium ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Hospitals</a>
              <a href="#about" className={`font-medium ${isScrolled ? 'text-gray-700' : 'text-white'}`}>About Us</a>
              <a href="#contact" className={`font-medium ${isScrolled ? 'text-gray-700' : 'text-white'}`}>Contact</a>
              <button className="bg-[#0ea5e9] text-white px-5 py-2.5 rounded-lg font-medium w-fit">
                Student Portal
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#002147]/95 via-[#002147]/85 to-[#002147]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <span className="w-2 h-2 bg-[#10B981] rounded-full mr-2 animate-pulse"></span>
            <span className="text-white/90 text-sm font-medium">Now Accepting Applications for 2026</span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Your Bridge to U.S.{" "}
            <span className="text-[#0ea5e9]">Clinical Excellence</span>
          </h1>
          
          <p className="text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
            Providing premier clinical rotations, clerkships, and observerships for the next generation of physicians. Join thousands of successful medical graduates who launched their U.S. medical careers with ARAM.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#programs"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold rounded-lg transition-all hover:shadow-xl hover:shadow-[#0ea5e9]/25 hover:-translate-y-0.5"
            >
              Browse Rotations
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-50 text-[#002147] font-semibold rounded-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              Apply Now
            </a>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-white/60 text-sm">Partner Hospitals</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">1000+</div>
                <div className="text-white/60 text-sm">Students Placed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">98%</div>
                <div className="text-white/60 text-sm">Match Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

// Trust Bar Section
function TrustBar() {
  const stats = [
    {
      number: "50+",
      label: "Hospital Affiliations",
      description: "Partnered with leading academic medical centers across the United States",
    },
    {
      number: "1000+",
      label: "Students Placed",
      description: "Successfully matched international medical graduates since 2015",
    },
    {
      number: "98%",
      label: "Residency Match Rate",
      description: "Our alumni consistently outperform national match averages",
    },
    {
      number: "24/7",
      label: "Student Support",
      description: "Dedicated advisors available throughout your rotation journey",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl font-bold text-[#002147] mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</div>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Programs Grid Section
function ProgramsGrid() {
  const programs = [
    {
      title: "Clinical Clerkships",
      subtitle: "Hands-on Experience",
      description:
        "Immersive clinical rotations designed for current medical students. Gain practical experience in U.S. healthcare settings with direct patient interaction and supervision from attending physicians.",
      features: [
        "4-12 week rotations",
        "Multiple specialty options",
        "Direct patient care",
        "Clinical documentation training",
      ],
      color: "bg-[#002147]",
      accent: "text-[#0ea5e9]",
    },
    {
      title: "Medical Observerships",
      subtitle: "Shadowing Programs",
      description:
        "Comprehensive observership programs for medical graduates seeking U.S. clinical exposure. Shadow experienced physicians and learn the nuances of American medical practice.",
      features: [
        "2-8 week programs",
        "Flexible scheduling",
        "Multiple departments",
        "Networking opportunities",
      ],
      color: "bg-[#0ea5e9]",
      accent: "text-white",
    },
    {
      title: "Residency Prep",
      subtitle: "USMLE & LOR Support",
      description:
        "Comprehensive preparation program including USMLE study guidance, personal statement review, interview coaching, and strong letters of recommendation from U.S. physicians.",
      features: [
        "USMLE Step prep",
        "LOR from U.S. attendings",
        "CV & PS review",
        "Mock interviews",
      ],
      color: "bg-[#10B981]",
      accent: "text-white",
    },
  ];

  return (
    <section id="programs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#002147]/10 text-[#002147] text-sm font-semibold rounded-full mb-4">
            Our Programs
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147] mb-4">
            Tailored Pathways to Your Medical Career
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our comprehensive range of programs designed to meet you at every stage of your medical journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className={`${program.color} p-8 text-white`}>
                <span className="text-sm font-medium opacity-80">{program.subtitle}</span>
                <h3 className="text-2xl font-bold mt-1">{program.title}</h3>
              </div>
              <div className="p-8">
                <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                <ul className="space-y-3 mb-8">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-[#10B981] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 px-6 border-2 border-[#002147] text-[#002147] font-semibold rounded-lg hover:bg-[#002147] hover:text-white transition-all">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Student Journey Section
function StudentJourney() {
  const steps = [
    {
      number: "01",
      title: "Apply",
      description: "Submit your application with transcripts, CV, and personal statement. Our team reviews each application within 5 business days.",
    },
    {
      number: "02",
      title: "Get Accepted",
      description: "Receive your acceptance letter and rotation placement. We match you with hospitals based on your specialty interests and goals.",
    },
    {
      number: "03",
      title: "Complete Rotation",
      description: "Immerse yourself in U.S. clinical practice. Gain hands-on experience, build relationships, and develop essential skills.",
    },
    {
      number: "04",
      title: "Secure LOR",
      description: "Obtain strong letters of recommendation from U.S. attending physicians to strengthen your residency application.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#10B981]/10 text-[#10B981] text-sm font-semibold rounded-full mb-4">
            Your Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147] mb-4">
            From Application to Residency Match
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our streamlined process ensures you receive the support and guidance needed at every step of your journey.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Connection Line */}
          <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#002147] via-[#0ea5e9] to-[#10B981]"></div>
          
          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Circle */}
                <div className="w-12 h-12 mx-auto mb-6 bg-[#002147] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg relative z-10">
                  {step.number}
                </div>
                
                {/* Content Card */}
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                  <h3 className="text-xl font-bold text-[#002147] mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#002147] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-full bg-gradient-to-b from-[#002147] to-[#0ea5e9] mt-2"></div>
                )}
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 flex-1 mb-2">
                <h3 className="text-xl font-bold text-[#002147] mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "ARAM provided me with the clinical experience I needed to match into Internal Medicine at a top-tier program. The hands-on rotations and strong LORs made all the difference in my application.",
      name: "Dr. Sarah Chen",
      title: "Internal Medicine Resident",
      program: "Johns Hopkins Hospital",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      quote: "As an IMG, I was worried about getting U.S. clinical experience. ARAM not only placed me in excellent rotations but also provided mentorship that guided me through the entire match process.",
      name: "Dr. Ahmed Hassan",
      title: "Surgery Resident",
      program: "Cleveland Clinic",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      quote: "The residency prep program was invaluable. From USMLE guidance to interview coaching, ARAM prepared me for every aspect of the application process. I matched into my dream program!",
      name: "Dr. Maria Rodriguez",
      title: "Pediatrics Resident",
      program: "Boston Children's Hospital",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-[#002147]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-white text-sm font-semibold rounded-full mb-4">
            Success Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Hear From Our Alumni
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Join thousands of successful physicians who started their U.S. medical careers with ARAM.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl">
            <svg className="w-12 h-12 text-[#0ea5e9]/20 mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
              {testimonials[currentIndex].quote}
            </p>
            
            <div className="flex items-center">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
              <div>
                <div className="font-bold text-[#002147]">{testimonials[currentIndex].name}</div>
                <div className="text-gray-600">{testimonials[currentIndex].title}</div>
                <div className="text-[#0ea5e9] text-sm">{testimonials[currentIndex].program}</div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center mt-8 gap-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? "bg-[#0ea5e9] w-8" : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Hospital Partners Section
function HospitalPartners() {
  return (
    <section id="hospitals" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-semibold rounded-full mb-4">
            Our Network
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147] mb-4">
            Affiliated with Leading Institutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We partner with prestigious academic medical centers and community hospitals across the United States.
          </p>
        </div>

        {/* Hospital Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {[
            "Massachusetts General",
            "Cleveland Clinic",
            "Johns Hopkins",
            "Mayo Clinic",
            "UCLA Medical",
            "Stanford Health",
            "Mount Sinai",
            "NYU Langone",
            "Duke Health",
            "Penn Medicine",
            "UCSF Health",
            "Northwestern",
          ].map((hospital, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 flex items-center justify-center h-24 hover:bg-gray-100 transition-colors"
            >
              <span className="text-gray-500 font-semibold text-center text-sm">{hospital}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center text-[#002147] font-semibold hover:text-[#0ea5e9] transition-colors">
            View All Partner Hospitals
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

// Contact Section with Form
function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-[#002147]/10 text-[#002147] text-sm font-semibold rounded-full mb-4">
              Get in Touch
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147] mb-6">
              Request Information
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Ready to take the next step in your medical career? Our admissions team is here to answer your questions and guide you through the application process.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#002147] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-[#002147]">Main Office</h3>
                  <p className="text-gray-600">123 Medical Center Drive<br />Boston, MA 02115</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#002147] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-[#002147]">Email</h3>
                  <p className="text-gray-600">admissions@aram-medicine.org</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#002147] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="font-semibold text-[#002147]">Phone</h3>
                  <p className="text-gray-600">+1 (617) 555-0123</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-gray-200 rounded-xl h-48 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <span>Interactive Map</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-[#002147] mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent transition-all"
                  placeholder="Dr. John Smith"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Program of Interest</label>
                <select
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent transition-all"
                  required
                >
                  <option value="">Select a program</option>
                  <option value="clerkship">Clinical Clerkships</option>
                  <option value="observership">Medical Observerships</option>
                  <option value="residency-prep">Residency Prep</option>
                  <option value="other">Other / General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your background and goals..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#002147] hover:bg-[#001a39] text-white font-semibold rounded-lg transition-all hover:shadow-lg"
              >
                Submit Request
              </button>

              <p className="text-sm text-gray-500 text-center">
                By submitting this form, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-[#002147] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="font-serif font-bold text-xl text-[#002147]">A</span>
              </div>
              <span className="font-serif font-bold text-xl">ARAM</span>
            </div>
            <p className="text-white/70 mb-6">
              American Rotations for Academic Medicine. Your trusted partner in U.S. clinical education since 2015.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Programs</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Clinical Clerkships</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Medical Observerships</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Residency Prep</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">USMLE Support</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">LOR Services</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Student Portal</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Application Guide</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Legal</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Refund Policy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Accreditation</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2026 American Rotations for Academic Medicine. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-white/60 text-sm">Accredited by ECFMG</span>
              <span className="text-white/60 text-sm">Member of AAMC</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TrustBar />
      <ProgramsGrid />
      <StudentJourney />
      <Testimonials />
      <HospitalPartners />
      <ContactSection />
      <Footer />
    </main>
  );
}
