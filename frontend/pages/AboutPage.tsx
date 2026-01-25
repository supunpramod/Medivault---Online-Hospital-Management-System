// pages/AboutPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Award, 
  Heart, 
  Users, 
  Building, 
  Clock, 
  Target,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation - Same as Landing Page */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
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
              <Link to="/about" className="text-blue-600 font-semibold transition">About</Link>
              <Link to="/services" className="text-gray-700 hover:text-blue-600 transition">Services</Link>
              <Link to="/doctors" className="text-gray-700 hover:text-blue-600 transition">Doctors</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
            </div>
            
            <Link to="/contact">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                Emergency: (555) 123-HELP
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-blue-50 to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">Medivault</span> Hospital
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              For over 15 years, we've been providing exceptional healthcare with compassion, innovation, and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2008, Medivault Hospital began with a simple mission: to provide world-class healthcare that is accessible to everyone. What started as a small clinic has grown into a state-of-the-art medical facility serving thousands of patients annually.
              </p>
              <p className="text-gray-600 mb-4">
                Our journey has been guided by our commitment to medical excellence, patient-centered care, and continuous innovation in healthcare technology.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">15+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-600">50K+</div>
                  <div className="text-gray-600">Patients Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">500+</div>
                  <div className="text-gray-600">Medical Staff</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-teal-400 rounded-2xl p-8 text-white">
                <Building className="w-20 h-20 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Modern Facility</h3>
                <p>Our 200-bed hospital features the latest medical technology and comfortable patient accommodations.</p>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-green-100 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Our Core Values</h2>
            <p className="text-gray-600 text-lg mt-4">The principles that guide everything we do</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Compassion",
                description: "Treating every patient with empathy, kindness, and understanding.",
                color: "bg-pink-100 text-pink-600"
              },
              {
                icon: Award,
                title: "Excellence",
                description: "Maintaining the highest standards in medical care and patient safety.",
                color: "bg-blue-100 text-blue-600"
              },
              {
                icon: Target,
                title: "Innovation",
                description: "Embracing cutting-edge technology and medical advancements.",
                color: "bg-purple-100 text-purple-600"
              },
              {
                icon: Users,
                title: "Teamwork",
                description: "Collaborating across specialties for comprehensive patient care.",
                color: "bg-teal-100 text-teal-600"
              },
              {
                icon: Shield,
                title: "Integrity",
                description: "Upholding ethical standards and transparent communication.",
                color: "bg-green-100 text-green-600"
              },
              {
                icon: Clock,
                title: "Accessibility",
                description: "Providing 24/7 care that is accessible to all communities.",
                color: "bg-orange-100 text-orange-600"
              }
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className={`w-16 h-16 ${value.color.split(' ')[0]} rounded-2xl flex items-center justify-center mb-6`}>
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Hospital Leadership</h2>
            <p className="text-gray-600 text-lg mt-4">Meet our dedicated leadership team</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "Dr. Amanda Collins", role: "Medical Director", experience: "Chief of Medicine" },
              { name: "Michael Rodriguez", role: "Hospital Administrator", experience: "Healthcare Management" },
              { name: "Dr. Sarah Johnson", role: "Chief of Surgery", experience: "Surgical Excellence" },
              { name: "Lisa Thompson", role: "Patient Care Director", experience: "Nursing Leadership" }
            ].map((leader, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-16 h-16 text-white opacity-90" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{leader.name}</h3>
                <p className="text-blue-600 font-semibold">{leader.role}</p>
                <p className="text-gray-600 text-sm mt-2">{leader.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-500">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience Our Care?</h2>
          <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of patients who trust Medivault Hospital with their health.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center">
                Contact Us
                <ChevronRight className="ml-2 w-5 h-5" />
              </button>
            </Link>
            <Link to="/doctors">
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white/10 transition font-semibold">
                Meet Our Doctors
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer - Same as Landing Page */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          {/* Same footer as LandingPage */}
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;