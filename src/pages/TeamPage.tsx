import React from 'react';
import { Mail, Phone, Linkedin, Twitter } from 'lucide-react';

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  email: string;
  phone?: string;
  delay?: number;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, image, email, phone, delay = 0 }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-on-scroll opacity-0 transition-opacity duration-1000"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <img 
        src={image} 
        alt={name} 
        className="w-full h-64 object-cover transition-transform hover:scale-105 duration-500"
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-gray-600 mb-4">{role}</p>
        <div className="space-y-2">
          <div className="flex items-center text-gray-700">
            <Mail className="h-4 w-4 mr-2" />
            <a href={`mailto:${email}`} className="text-sm hover:text-primary-600 transition-colors">
              {email}
            </a>
          </div>
          {phone && (
            <div className="flex items-center text-gray-700">
              <Phone className="h-4 w-4 mr-2" />
              <a href={`tel:${phone}`} className="text-sm hover:text-primary-600 transition-colors">
                {phone}
              </a>
            </div>
          )}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 flex space-x-3">
          <a 
            href="#" 
            className="text-gray-400 hover:text-gray-700 transition-colors"
            aria-label={`${name}'s LinkedIn profile`}
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a 
            href="#" 
            className="text-gray-400 hover:text-gray-700 transition-colors"
            aria-label={`${name}'s Twitter profile`}
          >
            <Twitter className="h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export const TeamPage: React.FC = () => {
  const teamMembers = [
    {
      name: "Avinash Kulkarni",
      role: "Founder & CEO",
      image: "https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      email: "avinash@smartcookie.edu",
      phone: "+1 973 568 0605"
    },
    {
      name: "Rakesh Khatri",
      role: "Chief Technology Officer",
      image: "https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      email: "rakesh@smartcookie.edu",
      phone: "+1 996 090 3132"
    },
    {
      name: "Priya Sharma",
      role: "Head of Education",
      image: "https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      email: "priya@smartcookie.edu"
    },
    {
      name: "Amit Patel",
      role: "Director of Operations",
      image: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      email: "amit@smartcookie.edu"
    },
    {
      name: "Neha Gupta",
      role: "UX/UI Designer",
      image: "https://images.pexels.com/photos/6120141/pexels-photo-6120141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      email: "neha@smartcookie.edu"
    },
    {
      name: "Rajesh Kumar",
      role: "Business Development Manager",
      image: "https://images.pexels.com/photos/5792651/pexels-photo-5792651.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      email: "rajesh@smartcookie.edu"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-opacity duration-1000">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Meet Our Team</h1>
          <p className="text-xl text-gray-600">
            The passionate people behind Smart Cookie who are dedicated to revolutionizing educational motivation through timely recognition.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <TeamMember 
              key={member.name}
              name={member.name}
              role={member.role}
              image={member.image}
              email={member.email}
              phone={member.phone}
              delay={index * 200}
            />
          ))}
        </div>
        
        <div className="max-w-3xl mx-auto mt-20 animate-on-scroll opacity-0 transition-opacity duration-1000">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-8 md:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Join Our Team</h2>
              <p className="text-gray-600 mb-8 text-center">
                We're always looking for talented individuals who are passionate about education and technology. 
                Check out our current openings or send us your resume.
              </p>
              <div className="flex justify-center">
                <a 
                  href="#" 
                  className="px-6 py-3 bg-primary-600 text-white rounded-md font-medium shadow-lg hover:bg-primary-700 transition-colors duration-300"
                >
                  View Open Positions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};