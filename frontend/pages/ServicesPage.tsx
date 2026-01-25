// pages/ServicesPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Stethoscope,
  Heart,
  Brain,
  Baby,
  Activity,
  Clock,
  Eye,
  Bone,
  
  Microscope,
  ChevronRight,
  CheckCircle,
  Phone
} from 'lucide-react';

const ServicesPage = () => {
  // Services data
  const services = [
    {
      icon: Stethoscope,
      title: "Emergency Care",
      description: "24/7 emergency services with rapid response teams, trauma care, and critical care specialists.",
      features: ["Trauma Center", "ICU", "Ambulance Service", "Critical Care"],
      color: "bg-red-500"
    },
    {
      icon: Heart,
      title: "Cardiology",
      description: "Comprehensive heart care including diagnostics, intervention, and rehabilitation.",
      features: ["Echocardiography", "Angioplasty", "Cardiac Surgery", "Rehabilitation"],
      color: "bg-pink-500"
    },
    {
      icon: Brain,
      title: "Neurology",
      description: "Advanced neurological care for brain and nervous system disorders.",
      features: ["EEG Monitoring", "Neuro Surgery", "Stroke Care", "Epilepsy Management"],
      color: "bg-purple-500"
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Specialized care for children from infancy through adolescence.",
      features: ["Neonatal ICU", "Vaccination", "Growth Monitoring", "Child Psychology"],
      color: "bg-yellow-500"
    },
    {
      icon: Activity,
      title: "Diagnostics",
      description: "State-of-the-art imaging and laboratory testing for accurate diagnosis.",
      features: ["MRI & CT Scan", "Laboratory Tests", "Ultrasound", "X-Ray"],
      color: "bg-blue-500"
    },
    {
      icon: Eye,
      title: "Ophthalmology",
      description: "Complete eye care including surgery, diagnostics, and vision correction.",
      features: ["Cataract Surgery", "Lasik", "Retina Care", "Glaucoma Treatment"],
      color: "bg-indigo-500"
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Bone and joint care including surgery, rehabilitation, and sports medicine.",
      features: ["Joint Replacement", "Arthroscopy", "Fracture Care", "Physiotherapy"],
      color: "bg-orange-500"
    },
    {
      icon: Bone,
      title: "Pulmonology",
      description: "Respiratory care for asthma, COPD, and other lung conditions.",
      features: ["Pulmonary Function", "Sleep Studies", "Bronchoscopy", "Oxygen Therapy"],
      color: "bg-cyan-500"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock medical assistance and patient support services.",
      features: ["Emergency Line", "Telemedicine", "Home Care", "Pharmacy"],
      color: "bg-teal-500"
    }
  ];

  // Specialized centers
  const centers = [
    {
      title: "Cancer Care Center",
      description: "Comprehensive oncology services with chemotherapy, radiation, and surgical oncology.",
      icon: Microscope,
      color: "from-purple-600 to-pink-500"
    },
    {
      title: "Cardiac Care Unit",
      description: "Advanced cardiac care with catheterization lab and cardiac surgery facilities.",
      icon: Heart,
      color: "from-red-600 to-orange-500"
    },
    {
      title: "Neuroscience Center",
      description: "Specialized care for neurological disorders with advanced imaging and surgical capabilities.",
      icon: Brain,
      color: "from-indigo-600 to-blue-500"
    },
    {
      title: "Women's Health Center",
      description: "Comprehensive care for women including obstetrics, gynecology, and maternity services.",
      icon: Baby,
      color: "from-pink-600 to-rose-500"
    }
  ];

  return (
    <div className="min-h-screen font-sans bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Link to="/">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
            </Link>
            <Link to="/">
              <span className="text-2xl font-bold text-gray-900">Medivault<span className="text-blue-600">.</span></span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition">About</Link>
            <Link to="/services" className="text-blue-600 font-semibold transition">Services</Link>
            <Link to="/doctors" className="text-gray-700 hover:text-blue-600 transition">Doctors</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
          </div>

          <Link to="/contact">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              Emergency: (555) 123-HELP
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-blue-50 to-teal-50 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Our <span className="text-blue-600">Medical Services</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive healthcare services across all specialties, delivered with expertise and compassion.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl border border-gray-100 group">
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center">
                  <Link to="/contact">
                    <button className="text-blue-600 font-semibold flex items-center hover:text-blue-700">
                      Book Appointment <ChevronRight className="ml-2 w-4 h-4" />
                    </button>
                  </Link>
                  <span className="text-sm text-gray-500">24/7 Available</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Specialized Centers */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
          {centers.map((center, index) => {
            const CenterIcon = center.icon;
            return (
              <div key={index} className={`bg-gradient-to-r ${center.color} rounded-2xl p-8 text-white`}>
                <CenterIcon className="w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">{center.title}</h3>
                <p className="mb-6 opacity-90">{center.description}</p>
                <Link to="/contact">
                  <button className="bg-white text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-100 transition font-semibold">
                    Learn More
                  </button>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Need Emergency Care?</h2>
            <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
              Our emergency department is open 24/7 with specialist doctors always on duty.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center">
                  Call Emergency <Phone className="ml-2 w-5 h-5" />
                </button>
              </Link>
              <Link to="/doctors">
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white/10 transition font-semibold">
                  Find Specialist
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 text-center">
        <p>© {new Date().getFullYear()} Medivault Hospital. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ServicesPage;
