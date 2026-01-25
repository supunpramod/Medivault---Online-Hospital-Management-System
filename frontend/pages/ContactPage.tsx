// pages/ContactPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  
  MessageSquare,
  User,

  Building
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    department: 'general'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will contact you soon!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      department: 'general'
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
              <Link to="/doctors" className="text-gray-700 hover:text-blue-600 transition">Doctors</Link>
              <Link to="/contact" className="text-blue-600 font-semibold transition">Contact</Link>
            </div>
            
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              Emergency: (555) 123-HELP
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-blue-50 to-teal-50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Contact <span className="text-blue-600">Us</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get in touch with our medical team. We're here to help you with any questions or concerns.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Phone,
                title: "Phone Numbers",
                details: [
                  { label: "Emergency", value: "(555) 123-HELP" },
                  { label: "Appointments", value: "(555) 123-APPT" },
                  { label: "General Inquiry", value: "(555) 123-INFO" }
                ],
                color: "bg-blue-100 text-blue-600"
              },
              {
                icon: Mail,
                title: "Email Addresses",
                details: [
                  { label: "General", value: "info@medivault.hospital" },
                  { label: "Appointments", value: "appointments@medivault.hospital" },
                  { label: "Emergency", value: "emergency@medivault.hospital" }
                ],
                color: "bg-teal-100 text-teal-600"
              },
              {
                icon: MapPin,
                title: "Our Location",
                details: [
                  { label: "Address", value: "123 Health Street, Medical City" },
                  { label: "City", value: "Healthcare District, MC 10001" },
                  { label: "Hours", value: "Open 24/7" }
                ],
                color: "bg-green-100 text-green-600"
              }
            ].map((contact, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className={`w-16 h-16 ${contact.color.split(' ')[0]} rounded-2xl flex items-center justify-center mb-6`}>
                  <contact.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">{contact.title}</h3>
                <div className="space-y-4">
                  {contact.details.map((detail, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-gray-900">{detail.label}</p>
                      <p className="text-gray-600">{detail.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="department" className="block text-gray-700 mb-2">
                    Department
                  </label>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="emergency">Emergency Services</option>
                      <option value="cardiology">Cardiology</option>
                      <option value="neurology">Neurology</option>
                      <option value="pediatrics">Pediatrics</option>
                      <option value="appointment">Appointment Booking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2">
                    Your Message *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none"
                      placeholder="Please describe your concern or inquiry..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition font-semibold text-lg flex items-center justify-center"
                >
                  Send Message
                  <Send className="ml-2 w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div>
              <div className="bg-gradient-to-br from-blue-500 to-teal-400 rounded-2xl p-8 text-white mb-8">
                <h3 className="text-2xl font-bold mb-6">Visit Our Hospital</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Main Hospital</p>
                      <p>123 Health Street, Medical City</p>
                      <p className="text-sm opacity-90 mt-1">Healthcare District, MC 10001</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Operating Hours</p>
                      <p>Emergency Department: 24/7</p>
                      <p>Outpatient Services: 8AM-8PM</p>
                      <p>Weekends: 9AM-5PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <a href="tel:5551234357" className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Emergency Hotline</p>
                      <p className="text-blue-600">(555) 123-HELP</p>
                    </div>
                  </a>
                  <a href="mailto:emergency@medivault.hospital" className="flex items-center p-4 bg-teal-50 rounded-lg hover:bg-teal-100 transition">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mr-4">
                      <Mail className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email Support</p>
                      <p className="text-teal-600">emergency@medivault.hospital</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-orange-500">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Emergency Services Available 24/7</h2>
          <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
            In case of emergency, don't hesitate. Our emergency department is always open with specialist doctors on duty.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:5551234357">
              <button className="bg-white text-red-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition font-semibold flex items-center">
                Call Emergency
                <Phone className="ml-2 w-5 h-5" />
              </button>
            </a>
            <Link to="/services#emergency">
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white/10 transition font-semibold">
                Learn More
              </button>
            </Link>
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

export default ContactPage;