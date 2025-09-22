import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Users, Shield } from 'lucide-react';

const ContactManager: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('emergency');

  const contacts = {
    emergency: [
      {
        id: 1,
        name: 'Emergency Response Team Alpha',
        role: 'Primary Emergency Response',
        phone: '+1-555-0911',
        email: 'alpha@minesite.com',
        location: 'Main Command Center',
        availability: '24/7',
        priority: 'critical'
      },
      {
        id: 2,
        name: 'Local Emergency Services',
        role: 'Fire & Rescue',
        phone: '911',
        email: 'dispatch@cityfire.gov',
        location: 'City Fire Station #3',
        availability: '24/7',
        priority: 'critical'
      },
      {
        id: 3,
        name: 'Mine Safety Coordinator',
        role: 'Safety Operations Manager',
        phone: '+1-555-0123',
        email: 'safety@minesite.com',
        location: 'Safety Office, Building A',
        availability: '6:00 AM - 6:00 PM',
        priority: 'high'
      }
    ],
    management: [
      {
        id: 4,
        name: 'Operations Director',
        role: 'Mine Operations Director',
        phone: '+1-555-0456',
        email: 'ops.director@minesite.com',
        location: 'Executive Offices',
        availability: '7:00 AM - 7:00 PM',
        priority: 'high'
      },
      {
        id: 5,
        name: 'Site Manager',
        role: 'Mine Site Manager',
        phone: '+1-555-0789',
        email: 'site.manager@minesite.com',
        location: 'Site Office',
        availability: '24/7 On-Call',
        priority: 'high'
      }
    ],
    technical: [
      {
        id: 6,
        name: 'AI Systems Administrator',
        role: 'RockGuard AI Technical Lead',
        phone: '+1-555-0321',
        email: 'ai.admin@minesite.com',
        location: 'IT Department',
        availability: 'Mon-Fri 8:00 AM - 5:00 PM',
        priority: 'medium'
      },
      {
        id: 7,
        name: 'Geological Survey Team',
        role: 'Senior Geologist',
        phone: '+1-555-0654',
        email: 'geology@minesite.com',
        location: 'Field Office',
        availability: 'Mon-Fri 6:00 AM - 6:00 PM',
        priority: 'medium'
      }
    ],
    external: [
      {
        id: 8,
        name: 'Regional Mining Authority',
        role: 'Regulatory Compliance',
        phone: '+1-555-0987',
        email: 'compliance@mining.gov',
        location: 'Regional Office',
        availability: 'Mon-Fri 9:00 AM - 5:00 PM',
        priority: 'medium'
      },
      {
        id: 9,
        name: 'Environmental Agency',
        role: 'Environmental Monitor',
        phone: '+1-555-0555',
        email: 'env.monitor@epa.gov',
        location: 'Environmental Office',
        availability: 'Mon-Fri 8:00 AM - 4:00 PM',
        priority: 'low'
      }
    ]
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'emergency': return <Shield className="h-5 w-5" />;
      case 'management': return <Users className="h-5 w-5" />;
      case 'technical': return <Phone className="h-5 w-5" />;
      case 'external': return <MapPin className="h-5 w-5" />;
      default: return <Phone className="h-5 w-5" />;
    }
  };

  const categories = [
    { id: 'emergency', label: 'Emergency Contacts', count: contacts.emergency.length },
    { id: 'management', label: 'Management', count: contacts.management.length },
    { id: 'technical', label: 'Technical Support', count: contacts.technical.length },
    { id: 'external', label: 'External Agencies', count: contacts.external.length }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Emergency Contact Management</h1>
        <p className="text-gray-600">
          Quick access to critical contacts for emergency response and operational coordination
        </p>
      </div>

      {/* Emergency Quick Actions */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-red-900 mb-4 flex items-center">
          <Shield className="h-6 w-6 mr-2" />
          Emergency Quick Dial
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center">
            <Phone className="h-5 w-5 mr-2" />
            Emergency Response: +1-555-0911
          </button>
          <button className="bg-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center">
            <Phone className="h-5 w-5 mr-2" />
            Local Fire/Rescue: 911
          </button>
          <button className="bg-orange-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center">
            <Phone className="h-5 w-5 mr-2" />
            Mine Safety: +1-555-0123
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category Navigation */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Contact Categories</h3>
          <nav className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  {getCategoryIcon(category.id)}
                  <span className="ml-3">{category.label}</span>
                </div>
                <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs">
                  {category.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Contact List */}
        <div className="lg:col-span-3 space-y-4">
          {contacts[selectedCategory as keyof typeof contacts]?.map((contact) => (
            <div key={contact.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{contact.name}</h3>
                  <p className="text-gray-600">{contact.role}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(contact.priority)}`}>
                  {contact.priority.toUpperCase()} PRIORITY
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <Phone className="h-4 w-4 mr-3 text-gray-500" />
                    <div>
                      <span className="font-medium">{contact.phone}</span>
                      <button className="ml-2 text-blue-600 hover:text-blue-800 text-sm">
                        Call Now
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <Mail className="h-4 w-4 mr-3 text-gray-500" />
                    <div>
                      <span className="font-medium">{contact.email}</span>
                      <button className="ml-2 text-blue-600 hover:text-blue-800 text-sm">
                        Send Email
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <MapPin className="h-4 w-4 mr-3 text-gray-500" />
                    <span>{contact.location}</span>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <Clock className="h-4 w-4 mr-3 text-gray-500" />
                    <span>{contact.availability}</span>
                  </div>
                </div>
              </div>

              {contact.priority === 'critical' && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm font-medium">
                    🚨 Emergency Contact - Available 24/7 for immediate response
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Add New Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contact name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Job title or role"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              type="tel"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+1-555-0000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="email@example.com"
            />
          </div>
          <div className="md:col-span-2">
            <button className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors">
              Add Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactManager;