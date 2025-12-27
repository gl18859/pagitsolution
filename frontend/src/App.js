import React, { useState, useEffect } from 'react';
import './App.css';
import { Heart, Shield, FileCheck, Users, Droplet, Calendar, TrendingUp, CheckCircle, Award, Phone, Mail, MessageCircle, Menu, X, ChevronDown, ArrowRight, Activity, ClipboardList, TestTube, Package, Send, AlertCircle, BarChart3, Lock } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', organization: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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
      features: [
        'Digital donor registration and profiling',
        'Donor history and deferral tracking',
        'Automated eligibility checks',
        'Donation frequency and reminder management'
      ]
    },
    {
      title: 'Patient Management',
      icon: <Heart className="w-6 h-6" />,
      features: [
        'Patient registration and demographic capture',
        'Linkage with issued blood units',
        'Complete transfusion history',
        'Medical record integration'
      ]
    },
    {
      title: 'Blood Collection & Testing',
      icon: <TestTube className="w-6 h-6" />,
      features: [
        'Blood collection entry and bag numbering',
        'Serology and TTI testing records',
        'Test result validation and approval workflows',
        'Rejection and discard tracking'
      ]
    },
    {
      title: 'Component Preparation & Inventory',
      icon: <Package className="w-6 h-6" />,
      features: [
        'Component separation and labelling',
        'Real-time inventory visibility',
        'Blood group-wise and component-wise stock',
        'Expiry alerts and FIFO management'
      ]
    },
    {
      title: 'Blood Issue & Transfusion',
      icon: <Send className="w-6 h-6" />,
      features: [
        'Safe blood issue workflow',
        'Cross-matching and compatibility checks',
        'Issue to patient or hospital departments',
        'Complete audit trail'
      ]
    },
    {
      title: 'Blood Loan Management',
      icon: <TrendingUp className="w-6 h-6" />,
      features: [
        'Blood loan inward and outward tracking',
        'Inter-blood bank loan reconciliation',
        'Outstanding loan monitoring',
        'Regulatory-compliant loan registers'
      ]
    },
    {
      title: 'Camp Management',
      icon: <Calendar className="w-6 h-6" />,
      features: [
        'Blood donation camp planning and execution',
        'Camp-wise donor and collection data',
        'Performance and yield analysis',
        'Volunteer and logistics management'
      ]
    },
    {
      title: 'Reports & Compliance',
      icon: <BarChart3 className="w-6 h-6" />,
      features: [
        'Statutory registers as per regulations',
        'NABH and FDA inspection-ready reports',
        'Monthly, quarterly, and annual summaries',
        'Exportable reports (PDF / Excel)'
      ]
    },
    {
      title: 'Security & Access Control',
      icon: <Lock className="w-6 h-6" />,
      features: [
        'Role-based access for doctors, technicians, and administrators',
        'Audit logs for all critical activities',
        'Secure data storage and backup',
        'HIPAA compliant security measures'
      ]
    }
  ];

  const benefits = [
    { icon: <Activity className="w-8 h-8" />, title: 'End-to-End Traceability', description: 'Complete digital tracking of every blood bag from donor to recipient' },
    { icon: <AlertCircle className="w-8 h-8" />, title: 'Reduced Errors', description: 'Automated workflows minimize manual errors and operational risks' },
    { icon: <FileCheck className="w-8 h-8" />, title: 'Faster Audits', description: 'Inspection-ready reports and documentation at your fingertips' },
    { icon: <TrendingUp className="w-8 h-8" />, title: 'Better Utilization', description: 'Smart inventory management reduces wastage and improves efficiency' },
    { icon: <Shield className="w-8 h-8" />, title: 'Secure Access', description: 'Role-based permissions ensure data security and accountability' },
    { icon: <Award className="w-8 h-8" />, title: 'Compliance Ready', description: 'Aligned with NABH, FDA, and statutory norms' }
  ];

  const targetAudience = [
    { title: 'Standalone Blood Banks', icon: <Droplet className="w-6 h-6" /> },
    { title: 'Hospital-based Blood Banks', icon: <Heart className="w-6 h-6" /> },
    { title: 'Government Blood Banks', icon: <Shield className="w-6 h-6" /> },
    { title: 'Medical Colleges', icon: <Award className="w-6 h-6" /> },
    { title: 'Charitable Blood Centres', icon: <Users className="w-6 h-6" /> }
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
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="nav-link">Features</button>
              <button onClick={() => scrollToSection('modules')} className="nav-link">Modules</button>
              <button onClick={() => scrollToSection('compliance')} className="nav-link">Compliance</button>
              <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="cta-button">
                Request Demo
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 bg-white border-t">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Features</button>
              <button onClick={() => scrollToSection('modules')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Modules</button>
              <button onClick={() => scrollToSection('compliance')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Compliance</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 hover:bg-gray-50">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="cta-button mx-4 mt-2 w-auto">Request Demo</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_7172b409-dfc0-45e4-ae0e-258932f6f394/artifacts/36eqlqn2_b6377624-f2e6-48e0-88a5-ac05bf3780c7.jpeg" 
                alt="Jeevan-Setu Logo" 
                className="h-24 w-auto animate-float"
              />
            </div>
            <h1 className="hero-title">
              Blood Bank Management System
            </h1>
            <p className="hero-subtitle">
              Digitise Your Blood Bank. Improve Safety. Ensure Compliance.
            </p>
            <p className="hero-description">
              A comprehensive, compliance-ready Blood Bank Management Application designed for hospitals, 
              standalone blood banks, medical colleges, charitable trusts, and government institutions. 
              Manage donors, inventory, testing, blood loans, and statutory reporting on a single secure platform.
            </p>
            <div className="hero-badge">
              <Award className="w-5 h-5" />
              <span>Built for Indian blood banks. Aligned with NABH, FDA, and statutory norms.</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <button onClick={() => scrollToSection('contact')} className="hero-cta-primary">
                Request a Demo <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button onClick={() => scrollToSection('contact')} className="hero-cta-secondary">
                Talk to a Specialist <Phone className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="challenge-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title">The Challenge Blood Banks Face Today</h2>
            <p className="section-description">
              Blood banks operate in a highly regulated, high-risk environment where accuracy, 
              traceability, and compliance are critical.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="challenge-card">
              <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Compliance Risks</h3>
              <p className="text-gray-600">Risk of non-compliance during inspections and audits</p>
            </div>
            <div className="challenge-card">
              <ClipboardList className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Tracking Difficulties</h3>
              <p className="text-gray-600">Difficulty in tracking blood bags end-to-end</p>
            </div>
            <div className="challenge-card">
              <TrendingUp className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Inventory Wastage</h3>
              <p className="text-gray-600">Wastage due to poor expiry monitoring</p>
            </div>
            <div className="challenge-card">
              <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Manual Errors</h3>
              <p className="text-gray-600">Errors in blood issue, loans, and reconciliation</p>
            </div>
            <div className="challenge-card">
              <FileCheck className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Reporting Burden</h3>
              <p className="text-gray-600">Time-consuming statutory and management reporting</p>
            </div>
            <div className="challenge-card">
              <Shield className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Data Security</h3>
              <p className="text-gray-600">Fragmented systems with inadequate security</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="solution-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="section-title text-white">Our Solution</h2>
            <p className="text-xl text-white/90 leading-relaxed">
              An end-to-end Blood Bank Management System that covers the complete lifecycle of blood—from 
              donor registration to transfusion—while ensuring compliance, transparency, and operational efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="features" className="benefits-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title">Key Benefits</h2>
            <p className="section-description">
              Transform your blood bank operations with our comprehensive digital solution
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="modules-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title">Core Modules & Features</h2>
            <p className="section-description">
              Comprehensive functionality covering every aspect of blood bank operations
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <div 
                key={index} 
                className={`module-card ${activeModule === index ? 'active' : ''}`}
                onClick={() => setActiveModule(activeModule === index ? null : index)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="module-icon">{module.icon}</div>
                    <h3 className="text-lg font-semibold">{module.title}</h3>
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeModule === index ? 'rotate-180' : ''}`} />
                </div>
                <div className={`module-features ${activeModule === index ? 'expanded' : ''}`}>
                  <ul className="space-y-2">
                    {module.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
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
      <section id="compliance" className="compliance-section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Compliance & Regulatory Readiness</h2>
              <p className="section-description">
                The application is designed keeping Indian regulatory requirements at its core
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="compliance-card">
                <Shield className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Regulatory Alignment</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Aligned with Drugs & Cosmetics Act</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Supports NABH Blood Bank standards</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Compliant with FDA norms</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>State Blood Transfusion Council ready</span>
                  </li>
                </ul>
              </div>
              <div className="compliance-card">
                <FileCheck className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Audit Confidence</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Inspection-ready registers and reports</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Complete traceability from donor to recipient</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Structured, transparent data access</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Real-time compliance monitoring</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="audience-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title">Who Is This For?</h2>
            <p className="section-description">
              Designed for diverse healthcare institutions across India
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {targetAudience.map((audience, index) => (
              <div key={index} className="audience-badge">
                {audience.icon}
                <span>{audience.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title">Why Choose Our Blood Bank Application?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="why-card">
              <Award className="w-10 h-10 text-red-600 mb-3" />
              <h3 className="font-semibold mb-2">India-Focused Design</h3>
              <p className="text-gray-600 text-sm">Built specifically for Indian blood banks and regulations</p>
            </div>
            <div className="why-card">
              <Heart className="w-10 h-10 text-red-600 mb-3" />
              <h3 className="font-semibold mb-2">Healthcare-First</h3>
              <p className="text-gray-600 text-sm">Product philosophy centered on patient safety</p>
            </div>
            <div className="why-card">
              <CheckCircle className="w-10 h-10 text-red-600 mb-3" />
              <h3 className="font-semibold mb-2">Proven Workflows</h3>
              <p className="text-gray-600 text-sm">Aligned with real operational needs</p>
            </div>
            <div className="why-card">
              <Users className="w-10 h-10 text-red-600 mb-3" />
              <h3 className="font-semibold mb-2">Easy Training</h3>
              <p className="text-gray-600 text-sm">Simple implementation and staff onboarding</p>
            </div>
            <div className="why-card">
              <TrendingUp className="w-10 h-10 text-red-600 mb-3" />
              <h3 className="font-semibold mb-2">Scalable Solution</h3>
              <p className="text-gray-600 text-sm">Works for small, medium, and large institutions</p>
            </div>
            <div className="why-card">
              <Shield className="w-10 h-10 text-red-600 mb-3" />
              <h3 className="font-semibold mb-2">Flexible Deployment</h3>
              <p className="text-gray-600 text-sm">Cloud-hosted or on-premise options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title text-white">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="testimonial-card">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-5 h-5 text-yellow-400 fill-current">⭐</div>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Since implementing this system, our audits have become smoother and inventory control has 
                significantly improved. The end-to-end traceability feature is a game-changer."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-semibold">
                  Dr
                </div>
                <div>
                  <p className="font-semibold">Blood Bank Medical Officer</p>
                  <p className="text-sm text-gray-500">Government Hospital</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-5 h-5 text-yellow-400 fill-current">⭐</div>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "An intuitive and reliable solution that truly understands blood bank workflows. 
                Training our staff was surprisingly easy, and the compliance reports save us hours of work."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  HA
                </div>
                <div>
                  <p className="font-semibold">Hospital Administrator</p>
                  <p className="text-sm text-gray-500">Medical College</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Get Started Today</h2>
              <p className="section-description">
                Digitise your blood bank operations and ensure safety, compliance, and efficiency across every unit of blood.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <div className="contact-form-card">
                <h3 className="text-2xl font-bold mb-6">Request a Demo</h3>
                {submitSuccess && (
                  <div className="success-message mb-6">
                    <CheckCircle className="w-5 h-5" />
                    <span>Thank you! We'll contact you soon.</span>
                  </div>
                )}
                <form onSubmit={handleFormSubmit}>
                  <div className="mb-4">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Dr. Rajesh Kumar"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="rajesh@hospital.com"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Phone Number *</label>
                    <input 
                      type="tel" 
                      required 
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="9620083941"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label">Organization Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input"
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      placeholder="City General Hospital"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="form-label">Message</label>
                    <textarea 
                      rows="3" 
                      className="form-input"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="submit-button"
                  >
                    {isSubmitting ? 'Submitting...' : 'Request Demo'}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <div className="contact-info-card mb-6">
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="contact-icon">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Phone</p>
                        <a href="tel:9620083941" className="text-red-600 hover:text-red-700">9620083941</a>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="contact-icon">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Email</p>
                        <a href="mailto:contact@jeevansetu.com" className="text-red-600 hover:text-red-700">contact@jeevansetu.com</a>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="contact-icon">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold mb-1">WhatsApp</p>
                        <a href="https://wa.me/919620083941" className="text-red-600 hover:text-red-700" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="cta-card">
                  <Droplet className="w-12 h-12 text-red-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Talk to a Specialist</h3>
                  <p className="text-gray-600 mb-4">
                    Our healthcare technology experts are ready to understand your requirements and 
                    propose the right solution for your blood bank.
                  </p>
                  <button onClick={() => window.location.href = 'tel:9620083941'} className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    Call Now <Phone className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src="https://customer-assets.emergentagent.com/job_7172b409-dfc0-45e4-ae0e-258932f6f394/artifacts/36eqlqn2_b6377624-f2e6-48e0-88a5-ac05bf3780c7.jpeg" 
                alt="Jeevan-Setu Logo" 
                className="h-10 w-auto"
              />
              <div>
                <p className="text-white font-semibold">Jeevan-Setu Blood Bank</p>
                <p className="text-white/70 text-sm">Saving Lives Through Technology</p>
              </div>
            </div>
            <div className="text-white/70 text-sm text-center md:text-right">
              <p>© 2025 Jeevan-Setu. All rights reserved.</p>
              <p className="mt-1">Empowering healthcare institutions across India</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;