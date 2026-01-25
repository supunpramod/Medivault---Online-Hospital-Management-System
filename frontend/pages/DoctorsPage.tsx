// pages/DoctorsPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Users, 
  Star, 
  Award, 
  Clock, 
  Calendar,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Stethoscope,
  Heart,
  Brain,
  Baby,
  Eye,
  Bone
} from 'lucide-react';

const DoctorsPage = () => {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialization: "Cardiologist",
      experience: "15+ years",
      education: "MD, Cardiology, Harvard Medical School",
      availability: "Mon-Fri: 9AM-5PM",
      rating: 4.9,
      patients: "2,500+",
      icon: Heart,
      color: "bg-pink-100 text-pink-600"
    },
    {
      name: "Dr. Michael Chen",
      specialization: "Neurologist",
      experience: "12+ years",
      education: "MD, Neurology, Johns Hopkins",
      availability: "Mon-Sat: 10AM-6PM",
      rating: 4.8,
      patients: "1,800+",
      icon: Brain,
      color: "bg-purple-100 text-purple-600"
    },
    {
      name: "Dr. Emily Rodriguez",
      specialization: "Pediatrician",
      experience: "10+ years",
      education: "MD, Pediatrics, Stanford University",
      availability: "Mon-Fri: 8AM-4PM",
      rating: 4.9,
      patients: "3,200+",
      icon: Baby,
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      name: "Dr. Robert Williams",
      specialization: "Emergency Medicine",
      experience: "18+ years",
      education: "MD, Emergency Medicine, Mayo Clinic",
      availability: "24/7 Emergency",
      rating: 4.7,
      patients: "5,000+",
      icon: Stethoscope,
      color: "bg-red-100 text-red-600"
    },
    {
      name: "Dr. Jennifer Lee",
      specialization: "Ophthalmologist",
      experience: "14+ years",
      education: "MD, Ophthalmology, Yale School of Medicine",
      availability: "Tue-Sat: 9AM-5PM",
      rating: 4.9,
      patients: "2,100+",
      icon: Eye,
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      name: "Dr. David Kim",
      specialization: "Orthopedic Surgeon",
      experience: "16+ years",
      education: "MD, Orthopedics, UCLA Medical Center",
      availability: "Mon-Thu: 8AM-4PM",
      rating: 4.8,
      patients: "1,900+",
      icon: Bone,
      color: "bg-orange-100 text-orange-600"
    },
    {
      name: "Dr. Amanda Collins",
      specialization: "Medical Director",
      experience: "20+ years",
      education: "MD, Internal Medicine, Columbia University",
      availability: "By Appointment",
      rating: 5.0,
      patients: "4,000+",
      icon: Award,
      color: "bg-blue-100 text-blue-600"
    },
    {
      name: "Dr. James Wilson",
      specialization: "Pulmonologist",
      experience: "13+ years",
      education: "MD, Pulmonology, Cleveland Clinic",
      availability: "Mon-Fri: 9AM-5PM",
      rating: 4.7,
      patients: "1,700+",
      icon: Heart,
      color: "bg-cyan-100 text-cyan-600"
    }
  ];

  const specialties = [
    "Cardiology", "Neurology", "Pediatrics", "Orthopedics", 
    "Ophthalmology", "Dermatology", "Gastroenterology", "Endocrinology",
    "Rheumatology", "Urology", "Nephrology", "Oncology"
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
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
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition">About</Link>
              <Link to="/services" className="text-gray-700 hover:text-blue-600 transition">Services</Link>
              <Link to="/doctors" className="text-blue-600 font-semibold transition">Doctors</Link>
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
              Meet Our <span className="text-blue-600">Expert Doctors</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Board-certified specialists dedicated to providing exceptional medical care with compassion and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Specialties Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold">
              All Specialties
            </button>
            {specialties.map((specialty, index) => (
              <button key={index} className="bg-gray-100 text-gray-700 px-6 py-2 rounded-full hover:bg-gray-200 transition">
                {specialty}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden border border-gray-100">
                <div className="h-48 bg-gradient-to-r from-blue-400 to-teal-400 flex items-center justify-center relative">
                  <doctor.icon className="w-20 h-20 text-white opacity-90" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-white font-semibold">{doctor.experience}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                  <p className="text-blue-600 font-semibold mt-1">{doctor.specialization}</p>
                  
                  <div className="flex items-center mt-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-5 h-5 ${i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="ml-2 text-gray-600">{doctor.rating}</span>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Award className="w-4 h-4 mr-2" />
                      <span className="text-sm">{doctor.education}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{doctor.availability}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="text-sm">{doctor.patients} patients</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex space-x-3">
                    <Link to="/contact" className="flex-1">
                      <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
                        Book Now
                      </button>
                    </Link>
                    <Link to={`/doctors/${doctor.name.toLowerCase().replace(' ', '-')}`} className="flex-1">
                      <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition font-semibold">
                        Profile
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Doctors */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Why Choose Our Doctors?</h2>
            <p className="text-gray-600 text-lg mt-4">Excellence in medical care and patient experience</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Board Certified",
                description: "All our doctors are board-certified in their respective specialties with extensive training.",
                icon: Award
              },
              {
                title: "Patient-Centered",
                description: "We prioritize patient comfort, communication, and personalized care plans.",
                icon: Users
              },
              {
                title: "Latest Technology",
                description: "Our doctors use cutting-edge medical technology for accurate diagnosis and treatment.",
                icon: Stethoscope
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Book Your Appointment Today</h2>
            <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our expert doctors and take the first step towards better health.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center">
                  Book Appointment
                  <Calendar className="ml-2 w-5 h-5" />
                </button>
              </Link>
              <a href="tel:5551234357">
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white/10 transition font-semibold flex items-center">
                  Call Now
                  <Phone className="ml-2 w-5 h-5" />
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          {/* Same footer as LandingPage */}
        </div>
      </footer>
    </div>
  );
};

export default DoctorsPage;