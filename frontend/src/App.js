import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { Heart, Shield, FileCheck, Users, Droplet, Calendar, TrendingUp, CheckCircle, Award, Phone, Mail, MessageCircle, Menu, X, ChevronDown, ArrowRight, Activity, ClipboardList, TestTube, Package, Send, AlertCircle, BarChart3, Lock, Building2, Hospital, GraduationCap, HeartHandshake, Zap, Globe, Target, PlayCircle } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', organization: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [stats, setStats] = useState({ donors: 0, units: 0, hospitals: 0, success: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  // Scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.fade-in-section');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Animated statistics counter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateStats();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateStats = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    
    const targets = { donors: 50000, units: 200000, hospitals: 150, success: 99.8 };
    let current = { donors: 0, units: 0, hospitals: 0, success: 0 };

    const interval = setInterval(() => {
      current.donors = Math.min(current.donors + targets.donors / steps, targets.donors);
      current.units = Math.min(current.units + targets.units / steps, targets.units);
      current.hospitals = Math.min(current.hospitals + targets.hospitals / steps, targets.hospitals);
      current.success = Math.min(current.success + targets.success / steps, targets.success);

      setStats({
        donors: Math.floor(current.donors),
        units: Math.floor(current.units),
        hospitals: Math.floor(current.hospitals),
        success: current.success.toFixed(1)
      });

      if (current.donors >= targets.donors) {
        clearInterval(interval);
      }
    }, stepDuration);
  };

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', organization: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const modules = [
    {
      title: 'Donor Management',
      icon: <Users className="w-6 h-6" />,
      color: 'from-burgundy-500 to-burgundy-600',
      features: [
        'Digital donor registration and profiling',
        'Donor history and deferral tracking',
        'Automated eligibility checks',
        'Donation frequency and reminder management',
        'Mobile app integration for donors'
      ]
    },
    {
      title: 'Patient Management',
      icon: <Heart className="w-6 h-6" />,
      color: 'from-rose-500 to-rose-600',
      features: [
        'Patient registration and demographic capture',
        'Linkage with issued blood units',
        'Complete transfusion history',
        'Medical record integration',
        'Emergency patient prioritization'
      ]
    },
    {
      title: 'Blood Collection & Testing',
      icon: <TestTube className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      features: [
        'Blood collection entry and bag numbering',
        'Serology and TTI testing records',
        'Test result validation and approval workflows',
        'Rejection and discard tracking',
        'Quality control monitoring'
      ]
    },
    {
      title: 'Component Preparation & Inventory',
      icon: <Package className="w-6 h-6" />,
      color: 'from-teal-500 to-teal-600',
      features: [
        'Component separation and labelling',
        'Real-time inventory visibility',
        'Blood group-wise and component-wise stock',
        'Expiry alerts and FIFO management',
        'Temperature monitoring integration'
      ]
    },
    {
      title: 'Blood Issue & Transfusion',
      icon: <Send className="w-6 h-6" />,
      color: 'from-amber-500 to-amber-600',
      features: [
        'Safe blood issue workflow',
        'Cross-matching and compatibility checks',
        'Issue to patient or hospital departments',
        'Complete audit trail',
        'Emergency issue protocols'
      ]
    },
    {
      title: 'Blood Loan Management',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-indigo-500 to-indigo-600',
      features: [
        'Blood loan inward and outward tracking',
        'Inter-blood bank loan reconciliation',
        'Outstanding loan monitoring',
        'Regulatory-compliant loan registers',
        'Automated reminder system'
      ]
    },
    {
      title: 'Camp Management',
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600',
      features: [
        'Blood donation camp planning and execution',
        'Camp-wise donor and collection data',
        'Performance and yield analysis',
        'Volunteer and logistics management',
        'Mobile blood collection unit tracking'
      ]
    },
    {
      title: 'Reports & Compliance',
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'from-emerald-500 to-emerald-600',
      features: [
        'Statutory registers as per regulations',
        'NABH and FDA inspection-ready reports',
        'Monthly, quarterly, and annual summaries',
        'Exportable reports (PDF / Excel)',
        'Real-time dashboard analytics'
      ]
    },
    {
      title: 'Security & Access Control',
      icon: <Lock className="w-6 h-6" />,
      color: 'from-slate-500 to-slate-600',
      features: [
        'Role-based access for doctors, technicians, and administrators',
        'Audit logs for all critical activities',
        'Secure data storage and backup',
        'HIPAA compliant security measures',
        'Two-factor authentication'
      ]
    }
  ];

  const benefits = [
    { icon: <Activity className="w-8 h-8" />, title: 'End-to-End Traceability', description: 'Complete digital tracking of every blood bag from donor to recipient', gradient: 'from-burgundy-500 to-rose-600' },
    { icon: <Zap className="w-8 h-8" />, title: 'Real-Time Operations', description: 'Instant updates and notifications for critical inventory levels', gradient: 'from-amber-500 to-orange-600' },
    { icon: <FileCheck className="w-8 h-8" />, title: 'Faster Audits', description: 'Inspection-ready reports and documentation at your fingertips', gradient: 'from-blue-500 to-indigo-600' },
    { icon: <Target className="w-8 h-8" />, title: 'Better Utilization', description: 'Smart inventory management reduces wastage by 40%', gradient: 'from-teal-500 to-emerald-600' },
    { icon: <Shield className="w-8 h-8" />, title: 'Secure & Compliant', description: 'Bank-grade security with complete regulatory compliance', gradient: 'from-purple-500 to-pink-600' },
    { icon: <Globe className="w-8 h-8" />, title: 'Cloud-Based Access', description: 'Access from anywhere with multi-location support', gradient: 'from-cyan-500 to-blue-600' }
  ];

  const targetAudience = [
    { title: 'Standalone Blood Banks', icon: <Droplet className="w-6 h-6" />, color: 'burgundy' },
    { title: 'Hospital Blood Banks', icon: <Hospital className="w-6 h-6" />, color: 'blue' },
    { title: 'Government Institutions', icon: <Building2 className="w-6 h-6" />, color: 'indigo' },
    { title: 'Medical Colleges', icon: <GraduationCap className="w-6 h-6" />, color: 'teal' },
    { title: 'Charitable Organizations', icon: <HeartHandshake className="w-6 h-6" />, color: 'rose' }
  ];

  const process = [
    { step: '1', title: 'Donor Registration', description: 'Digital onboarding with eligibility screening', icon: <Users className="w-6 h-6" /> },
    { step: '2', title: 'Collection & Testing', description: 'Safe collection with comprehensive testing', icon: <TestTube className="w-6 h-6" /> },
    { step: '3', title: 'Processing & Storage', description: 'Component preparation and inventory management', icon: <Package className="w-6 h-6" /> },
    { step: '4', title: 'Distribution', description: 'Safe issue with complete traceability', icon: <Send className="w-6 h-6" /> }
  ];

  return (
    <div className="App">
      {/* Navigation */}
      <nav id="navbar" className="navbar">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_7172b409-dfc0-45e4-ae0e-258932f6f394/artifacts/36eqlqn2_b6377624-f2e6-48e0-88a5-ac05bf3780c7.jpeg" 
                alt="Jeevan-Setu Logo" 
                className="h-12 w-auto"
              />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="nav-link">Features</button>
              <button onClick={() => scrollToSection('modules')} className="nav-link">Modules</button>
              <button onClick={() => scrollToSection('process')} className="nav-link">Process</button>
              <button onClick={() => scrollToSection('compliance')} className="nav-link">Compliance</button>
              <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="cta-button">
                Request Demo
              </button>
            </div>

            <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 bg-white border-t">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Features</button>
              <button onClick={() => scrollToSection('modules')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Modules</button>
              <button onClick={() => scrollToSection('process')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Process</button>
              <button onClick={() => scrollToSection('compliance')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Compliance</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="cta-button mx-4 mt-2 w-auto">Request Demo</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section-modern">
        <div className="hero-overlay"></div>
        <div 
          className="hero-bg" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1536856136534-bb679c52a9aa?w=1920&q=80')`,
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="logo-container">
                <img 
                  src="https://customer-assets.emergentagent.com/job_7172b409-dfc0-45e4-ae0e-258932f6f394/artifacts/36eqlqn2_b6377624-f2e6-48e0-88a5-ac05bf3780c7.jpeg" 
                  alt="Jeevan-Setu Logo" 
                  className="h-28 w-auto"
                />
              </div>
            </div>
            <h1 className="hero-title-modern">
              Next-Generation Blood Bank Management
            </h1>
            <p className="hero-subtitle-modern">
              Digitise Operations. Ensure Compliance. Save Lives.
            </p>
            <p className="hero-description-modern">
              A comprehensive, AI-powered blood bank management platform designed for hospitals, 
              blood banks, and healthcare institutions worldwide. Manage donors, inventory, testing, 
              and reporting with complete regulatory compliance.
            </p>
            <div className="hero-badges">
              <span className="hero-badge-item">
                <Award className="w-4 h-4" />
                ISO Certified
              </span>
              <span className="hero-badge-item">
                <Shield className="w-4 h-4" />
                HIPAA Compliant
              </span>
              <span className="hero-badge-item">
                <Globe className="w-4 h-4" />
                Global Standards
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <button onClick={() => scrollToSection('contact')} className="hero-cta-primary-modern">
                Request a Demo <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button onClick={() => scrollToSection('contact')} className="hero-cta-secondary-modern">
                <PlayCircle className="w-5 h-5 mr-2" /> Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section ref={statsRef} className="stats-section">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="stat-card">
              <div className="stat-number">{stats.donors.toLocaleString()}+</div>
              <div className="stat-label">Donors Registered</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.units.toLocaleString()}+</div>
              <div className="stat-label">Blood Units Processed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.hospitals}+</div>
              <div className="stat-label">Healthcare Facilities</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.success}%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="features" className="benefits-section-modern fade-in-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="section-title-modern">Why Choose Jeevan-Setu?</h2>
            <p className="section-description-modern">
              Transform your blood bank operations with cutting-edge technology
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card-modern group">
                <div className={`benefit-icon-modern bg-gradient-to-br ${benefit.gradient}`}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-burgundy-600 transition-colors">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="process-section fade-in-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="section-title-modern text-white">End-to-End Blood Management Process</h2>
            <p className="text-xl text-white/90">
              Seamless workflow from donor to recipient
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 relative">
            {process.map((item, index) => (
              <div key={index} className="process-card">
                <div className="process-step">{item.step}</div>
                <div className="process-icon">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-white/80">{item.description}</p>
              </div>
            ))}
            <div className="process-line hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="technology-section fade-in-section">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title-modern mb-6">Advanced Medical Technology</h2>
              <p className="text-lg text-gray-600 mb-6">
                Powered by artificial intelligence and machine learning, our platform ensures 
                accuracy, efficiency, and compliance at every step.
              </p>
              <div className="space-y-4">
                <div className="tech-feature">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">AI-Powered Matching</h4>
                    <p className="text-sm text-gray-600">Intelligent blood group compatibility and inventory optimization</p>
                  </div>
                </div>
                <div className="tech-feature">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Real-Time Monitoring</h4>
                    <p className="text-sm text-gray-600">Temperature, storage, and expiry tracking with instant alerts</p>
                  </div>
                </div>
                <div className="tech-feature">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Blockchain Traceability</h4>
                    <p className="text-sm text-gray-600">Immutable records for complete audit trail</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="tech-image-container">
              <img 
                src="https://images.unsplash.com/photo-1578496480240-32d3e0c04525?w=800&q=80" 
                alt="Medical Technology" 
                className="tech-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="modules-section-modern fade-in-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="section-title-modern">Comprehensive Feature Suite</h2>
            <p className="section-description-modern">
              Everything you need to manage a modern blood bank
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <div 
                key={index} 
                className={`module-card-modern ${activeModule === index ? 'active' : ''}`}
                onClick={() => setActiveModule(activeModule === index ? null : index)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`module-icon-modern bg-gradient-to-br ${module.color}`}>
                      {module.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{module.title}</h3>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${activeModule === index ? 'rotate-180' : ''}`} />
                </div>
                <div className={`module-features-modern ${activeModule === index ? 'expanded' : ''}`}>
                  <ul className="space-y-2">
                    {module.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-teal-600 mt-1 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section id="compliance" className="compliance-section-modern fade-in-section">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="compliance-image-container">
              <img 
                src="https://images.unsplash.com/photo-1683791895200-201c0c04310f?w=800&q=80" 
                alt="Blood Testing" 
                className="compliance-image"
              />
            </div>
            <div>
              <h2 className="section-title-modern mb-6">Global Compliance Standards</h2>
              <p className="text-lg text-gray-600 mb-8">
                Built to meet international regulatory requirements and best practices
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="compliance-badge">
                  <Shield className="w-8 h-8 text-burgundy-600 mb-2" />
                  <h4 className="font-bold text-gray-900">NABH</h4>
                  <p className="text-xs text-gray-600">Blood Bank Standards</p>
                </div>
                <div className="compliance-badge">
                  <Award className="w-8 h-8 text-burgundy-600 mb-2" />
                  <h4 className="font-bold text-gray-900">FDA</h4>
                  <p className="text-xs text-gray-600">Compliant</p>
                </div>
                <div className="compliance-badge">
                  <FileCheck className="w-8 h-8 text-burgundy-600 mb-2" />
                  <h4 className="font-bold text-gray-900">ISO 9001</h4>
                  <p className="text-xs text-gray-600">Quality Management</p>
                </div>
                <div className="compliance-badge">
                  <Lock className="w-8 h-8 text-burgundy-600 mb-2" />
                  <h4 className="font-bold text-gray-900">HIPAA</h4>
                  <p className="text-xs text-gray-600">Data Security</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="audience-section-modern fade-in-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title-modern">Trusted by Healthcare Institutions Worldwide</h2>
            <p className="section-description-modern">
              Scalable solutions for organizations of all sizes
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {targetAudience.map((audience, index) => (
              <div key={index} className={`audience-badge-modern audience-${audience.color}`}>
                {audience.icon}
                <span>{audience.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section-modern fade-in-section">
        <div 
          className="cta-bg" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1706777268519-f7aa1898b823?w=1920&q=80')`,
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Blood Bank?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join leading healthcare institutions using Jeevan-Setu for safer, 
              more efficient blood management.
            </p>
            <button onClick={() => scrollToSection('contact')} className="cta-button-large">
              Get Started Today <ArrowRight className="w-6 h-6 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section-modern fade-in-section">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title-modern">Request a Personalized Demo</h2>
              <p className="section-description-modern">
                See how Jeevan-Setu can revolutionize your blood bank operations
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="contact-form-card-modern">
                {submitSuccess && (
                  <div className="success-message mb-6">
                    <CheckCircle className="w-5 h-5" />
                    <span>Thank you! We'll contact you within 24 hours.</span>
                  </div>
                )}
                <form onSubmit={handleFormSubmit}>
                  <div className="mb-4">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input-modern"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Dr. Sarah Johnson"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      className="form-input-modern"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="sarah@hospital.com"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Phone Number *</label>
                    <input 
                      type="tel" 
                      required 
                      className="form-input-modern"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 9620083941"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Organization *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input-modern"
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      placeholder="City General Hospital"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="form-label">Message</label>
                    <textarea 
                      rows="3" 
                      className="form-input-modern"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="submit-button-modern"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="spinner"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Request Demo <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="space-y-6">
                <div className="contact-info-card-modern">
                  <h3 className="text-xl font-bold mb-6 text-gray-900">Get in Touch</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="contact-icon-modern">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">Phone</p>
                        <a href="tel:+919620083941" className="text-burgundy-600 hover:text-burgundy-700 font-medium">+91 9620083941</a>
                        <p className="text-sm text-gray-500 mt-1">Mon-Sat, 9 AM - 6 PM IST</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="contact-icon-modern">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">Email</p>
                        <a href="mailto:contact@jeevansetu.com" className="text-burgundy-600 hover:text-burgundy-700 font-medium">contact@jeevansetu.com</a>
                        <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="contact-icon-modern">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">WhatsApp</p>
                        <a href="https://wa.me/919620083941" className="text-burgundy-600 hover:text-burgundy-700 font-medium" target="_blank" rel="noopener noreferrer">Chat Now</a>
                        <p className="text-sm text-gray-500 mt-1">Instant support available</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="testimonial-card-modern">
                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-4">
                    "Jeevan-Setu has revolutionized our blood bank operations. The system is 
                    intuitive, comprehensive, and has significantly improved our compliance ratings."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-burgundy-500 to-rose-600 rounded-full flex items-center justify-center text-white font-semibold">
                      DK
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Dr. Kapoor</p>
                      <p className="text-sm text-gray-500">Blood Bank Director</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-modern">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img 
                src="https://customer-assets.emergentagent.com/job_7172b409-dfc0-45e4-ae0e-258932f6f394/artifacts/36eqlqn2_b6377624-f2e6-48e0-88a5-ac05bf3780c7.jpeg" 
                alt="Jeevan-Setu Logo" 
                className="h-12 w-auto mb-4"
              />
              <p className="text-gray-400 text-sm">
                Leading blood bank management solution trusted by healthcare institutions worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blood Banks</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Hospitals</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Medical Colleges</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Government</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Partners</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 Jeevan-Setu Blood Bank Management System. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Empowering healthcare institutions to save lives through technology
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;