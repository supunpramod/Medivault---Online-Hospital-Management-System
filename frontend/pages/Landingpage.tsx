// App.tsx
import React from 'react';
import { 
  Stethoscope, 
  Heart, 
  Brain, 
  Baby, 
  Activity,
  Clock,
  Award,
  Shield,
  Phone,
  MapPin,
  Mail,
  ChevronRight,
  Star,
  Calendar,
  Users,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Landingpage = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">Medivault<span className="text-blue-600">.</span></span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/landingpage" className="text-gray-700 hover:text-blue-600 transition">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 transition">About</Link>
              <Link to="/services" className="text-gray-700 hover:text-blue-600 transition">Services</Link>
              <Link to="/doctors" className="text-gray-700 hover:text-blue-600 transition">Doctors</Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
            </div>
            
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              Emergency: (555) 123-HELP
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-teal-50 z-0"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Caring for Life, <span className="text-blue-600">Every Step</span> of the Way
              </h1>
              <p className="text-xl text-gray-600 mt-6 leading-relaxed">
                24/7 emergency care with world-class specialists. Your health is our priority with advanced medical technology and compassionate care.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 font-semibold flex items-center">
                  Book an Appointment
                  <ChevronRight className="ml-2 w-5 h-5" />
                </button>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl hover:bg-blue-50 transition font-semibold flex items-center">
                  Find a Doctor
                  <Users className="ml-2 w-5 h-5" />
                </button>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-gray-600">Expert Doctors</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">24/7</div>
                  <div className="text-gray-600">Emergency Care</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">98%</div>
                  <div className="text-gray-600">Patient Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-blue-400 to-teal-400 flex items-center justify-center">
                  <div className="text-center p-8 text-white">
                    <Users className="w-24 h-24 mx-auto mb-4 opacity-80" />
                    <p className="text-xl font-semibold">Modern Hospital Environment</p>
                    <p className="mt-2 opacity-90">Professional medical team providing exceptional care</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-100 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">About Medivault Hospital</h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              Excellence in healthcare with compassion and innovation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Our Mission</h3>
                  <p className="text-gray-600 mt-2">
                    To provide exceptional, comprehensive healthcare that improves the quality of life for our patients and communities.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Our Values</h3>
                  <p className="text-gray-600 mt-2">
                    Compassion, integrity, excellence, and innovation guide everything we do. Your trust is our most valued asset.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Safety First</h3>
                  <p className="text-gray-600 mt-2">
                    Stringent safety protocols and advanced technology ensure the highest standards of patient care and security.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Why Choose Us</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Board-certified specialists",
                    "Advanced medical technology",
                    "24/7 emergency services",
                    "Patient-centered care",
                    "Transparent pricing",
                    "Quick appointment scheduling"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Our Medical Services</h2>
            <p className="text-gray-600 text-lg mt-4">Comprehensive healthcare services for all your needs</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 group hover:border-blue-100">
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button className="text-blue-600 font-semibold flex items-center hover:text-blue-700">
                  Learn more
                  <ChevronRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Meet Our Specialists</h2>
            <p className="text-gray-600 text-lg mt-4">Board-certified doctors dedicated to your health</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-r from-blue-400 to-teal-400 flex items-center justify-center">
                  <Users className="w-20 h-20 text-white opacity-90" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                  <p className="text-blue-600 font-semibold mt-1">{doctor.specialization}</p>
                  <p className="text-gray-600 text-sm mt-3">{doctor.experience}</p>
                  <div className="flex mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <button className="w-full mt-6 bg-blue-50 text-blue-600 py-3 rounded-lg hover:bg-blue-100 transition font-semibold">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">Patient Stories</h2>
            <p className="text-gray-600 text-lg mt-4">What our patients say about their experience</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.condition}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Section - FIXED ACCESSIBILITY ERRORS */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-500">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-2/5 bg-gradient-to-br from-blue-700 to-teal-600 p-8 text-white">
                <h2 className="text-3xl font-bold mb-6">Book Your Appointment</h2>
                <p className="mb-8 opacity-90">Schedule your visit with our specialists quickly and easily.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 mr-4" />
                    <div>
                      <p className="font-semibold">Emergency</p>
                      <p>(555) 123-HELP</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 mr-4" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p>care@medivault.hospital</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <MapPin className="w-6 h-6 mr-4" />
                    <div>
                      <p className="font-semibold">Location</p>
                      <p>123 Health Street, Medical City</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-3/5 p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-gray-700 mb-2">Full Name</label>
                      <input 
                        id="fullName" 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number</label>
                      <input 
                        id="phone" 
                        type="tel" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" 
                        placeholder="(555) 123-4567" 
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="department" className="block text-gray-700 mb-2">Department</label>
                      <select 
                        id="department"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                        aria-label="Select medical department"
                      >
                        <option value="">Select Department</option>
                        <option value="cardiology">Cardiology</option>
                        <option value="neurology">Neurology</option>
                        <option value="pediatrics">Pediatrics</option>
                        <option value="emergency">Emergency Care</option>
                        <option value="diagnostics">Diagnostics</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="appointmentDate" className="block text-gray-700 mb-2">Appointment Date</label>
                      <input 
                        id="appointmentDate" 
                        type="date" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" 
                        aria-label="Select appointment date"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="notes" className="block text-gray-700 mb-2">Additional Notes</label>
                    <textarea 
                      id="notes" 
                      rows={3} 
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" 
                      placeholder="Any specific concerns or requirements"
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition font-semibold text-lg shadow-lg shadow-blue-100">
                    Book Appointment Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-400 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold">Medivault<span className="text-blue-400">.</span></span>
              </div>
              <p className="text-gray-400">
                Providing exceptional healthcare with compassion and innovation since 2005.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
                <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
                <li><Link to="/doctors" className="hover:text-white transition">Doctors</Link></li>
                <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link to="/services#emergency" className="hover:text-white transition">Emergency Care</Link></li>
                <li><Link to="/services#cardiology" className="hover:text-white transition">Cardiology</Link></li>
                <li><Link to="/services#neurology" className="hover:text-white transition">Neurology</Link></li>
                <li><Link to="/services#pediatrics" className="hover:text-white transition">Pediatrics</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3" />
                  123 Health Street, Medical City
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 mr-3" />
                  (555) 123-HELP
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 mr-3" />
                  care@medivault.hospital
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>© {new Date().getFullYear()} Medivault Hospital. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Data arrays
const services = [
  {
    icon: Stethoscope,
    title: "Emergency Care",
    description: "24/7 emergency services with rapid response and critical care specialists.",
    color: "bg-red-500"
  },
  {
    icon: Heart,
    title: "Cardiology",
    description: "Advanced heart care with cutting-edge diagnostic and treatment facilities.",
    color: "bg-pink-500"
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Comprehensive neurological care for brain and nervous system disorders.",
    color: "bg-purple-500"
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Specialized care for children from infancy through adolescence.",
    color: "bg-yellow-500"
  },
  {
    icon: Activity,
    title: "Diagnostics",
    description: "State-of-the-art imaging and laboratory testing for accurate diagnosis.",
    color: "bg-blue-500"
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock medical assistance and patient support services.",
    color: "bg-teal-500"
  }
];

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    specialization: "Cardiology",
    experience: "15+ years experience"
  },
  {
    name: "Dr. Michael Chen",
    specialization: "Neurology",
    experience: "12+ years experience"
  },
  {
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrics",
    experience: "10+ years experience"
  },
  {
    name: "Dr. Robert Williams",
    specialization: "Emergency Medicine",
    experience: "18+ years experience"
  }
];

const testimonials = [
  {
    text: "The care I received at Medivault was exceptional. The doctors were knowledgeable and compassionate.",
    name: "James Wilson",
    condition: "Cardiac Patient"
  },
  {
    text: "From emergency to recovery, every step was handled with professionalism and care. Highly recommended!",
    name: "Lisa Thompson",
    condition: "Neurology Patient"
  },
  {
    text: "My child received wonderful care. The pediatric team was amazing and made us feel so comfortable.",
    name: "David Miller",
    condition: "Parent of Pediatric Patient"
  }
];

export default Landingpage;