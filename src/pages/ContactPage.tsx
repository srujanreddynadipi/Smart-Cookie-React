import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Contact Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-start mb-6">
              <MapPin className="h-6 w-6 text-primary-600 mt-1 mr-4" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Our Location</h3>
                <p className="text-gray-600">55 Anmol, Prashant Society,<br />Kothrud, Pune,<br />Maharashtra, India</p>
              </div>
            </div>
            
            <div className="flex items-start mb-6">
              <Phone className="h-6 w-6 text-primary-600 mt-1 mr-4" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <p className="text-gray-600">+91-7219193815</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Mail className="h-6 w-6 text-primary-600 mt-1 mr-4" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-600">help@smartcookie.in<br />info@smartcookie.in</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Your name"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="What is this regarding?"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Your message here..."
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Help Meetings & Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Morning Session</h3>
              <p className="text-gray-600 mb-2">Time: 10:00 AM To 11:00 AM</p>
              <div className="space-y-2">
                <div className="bg-primary-50 p-3 rounded-md">
                  <p className="font-medium text-primary-700">Startup World</p>
                </div>
                <div className="bg-primary-50 p-3 rounded-md">
                  <p className="font-medium text-primary-700">Innovation Sunday</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">Evening Session</h3>
              <p className="text-gray-600 mb-2">Time: 06:00 PM To 07:00 PM</p>
              <div className="space-y-2">
                <div className="bg-primary-50 p-3 rounded-md">
                  <p className="font-medium text-primary-700">Network Building</p>
                </div>
                <div className="bg-primary-50 p-3 rounded-md">
                  <p className="font-medium text-primary-700">Placement Fever</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}