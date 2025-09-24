import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Award, Users, Trophy, Zap, BarChart, Book } from 'lucide-react';
import { PointsSystem } from '../components/PointsSystem';
import { FeatureCard } from '../components/FeatureCard';
import { Testimonial } from '../components/Testimonial';
import { AnimatedCounter } from '../components/AnimatedCounter';

export const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeIn');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));
    
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll opacity-0 transition-opacity duration-1000">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Recognize Excellence with <span className="text-yellow-300">Just-in-Time</span> Rewards
              </h1>
              <p className="text-xl mb-8 text-primary-100">
                Smart Cookie / Protsahan Bharti helps teachers and students bring out their best through timely recognition and meaningful rewards.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/register" 
                  className="px-6 py-3 bg-white text-primary-600 rounded-md font-medium shadow-lg hover:bg-gray-100 transition-colors duration-300 flex items-center"
                >
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link 
                  to="/products" 
                  className="px-6 py-3 bg-primary-500 text-white rounded-md font-medium border border-primary-400 hover:bg-primary-400 transition-colors duration-300 flex items-center"
                >
                  Download Apps <Download className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/8423401/pexels-photo-8423401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Students receiving rewards" 
                  className="rounded-lg shadow-2xl animate-float"
                  style={{ animationDelay: '0.5s' }}
                />
                <div className="absolute -top-8 -right-8 bg-white p-4 rounded-lg shadow-lg animate-float" style={{ animationDelay: '0.8s' }}>
                  <div className="flex items-center space-x-2">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Trophy className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Points Earned</p>
                      <p className="text-lg font-bold text-gray-800">+75</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg animate-float" style={{ animationDelay: '1.1s' }}>
                  <div className="flex items-center space-x-2">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Award className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">New Badge</p>
                      <p className="text-lg font-bold text-gray-800">Excellence</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-on-scroll opacity-0 transition-opacity duration-1000">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                <AnimatedCounter end={5000} duration={2500} />+
              </div>
              <p className="text-gray-600">Active Students</p>
            </div>
            <div className="animate-on-scroll opacity-0 transition-opacity duration-1000" style={{ transitionDelay: '200ms' }}>
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                <AnimatedCounter end={500} duration={2000} />+
              </div>
              <p className="text-gray-600">Engaged Teachers</p>
            </div>
            <div className="animate-on-scroll opacity-0 transition-opacity duration-1000" style={{ transitionDelay: '400ms' }}>
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                <AnimatedCounter end={100} duration={1500} />+
              </div>
              <p className="text-gray-600">Educational Institutions</p>
            </div>
            <div className="animate-on-scroll opacity-0 transition-opacity duration-1000" style={{ transitionDelay: '600ms' }}>
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                <AnimatedCounter end={1000000} duration={3000} prefix="" />+
              </div>
              <p className="text-gray-600">Points Awarded</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-opacity duration-1000">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Smart Cookie / Protsahan Bharti</h2>
            <p className="text-xl text-gray-600">
              A Student-Teacher Reward Program providing "Just in Time" Rewards to encourage Students and Teachers to bring out the Best in them.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 animate-on-scroll opacity-0 transition-opacity duration-1000">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Our Mission</h3>
              <p className="text-gray-600 mb-6">
                We're dedicated to revolutionizing educational motivation through timely recognition. Our system is designed to acknowledge and reward positive behaviors and achievements at the moment they occur, maximizing impact and reinforcing excellence.
              </p>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">How It Works</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 mr-3">
                    <span className="text-primary-600 text-sm font-bold">1</span>
                  </div>
                  <p className="text-gray-600">Teachers recognize student achievements with specific point categories</p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 mr-3">
                    <span className="text-primary-600 text-sm font-bold">2</span>
                  </div>
                  <p className="text-gray-600">Students receive instant notifications and can track their progress</p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 mr-3">
                    <span className="text-primary-600 text-sm font-bold">3</span>
                  </div>
                  <p className="text-gray-600">Points can be redeemed for meaningful rewards sponsored by our partners</p>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center mt-1 mr-3">
                    <span className="text-primary-600 text-sm font-bold">4</span>
                  </div>
                  <p className="text-gray-600">Administrators gain insights into performance and engagement trends</p>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2 animate-on-scroll opacity-0 transition-opacity duration-1000">
              <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.pexels.com/photos/4778611/pexels-photo-4778611.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Students in classroom" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Points System */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-opacity duration-1000">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Points System</h2>
            <p className="text-xl text-gray-600">
              Our comprehensive points system recognizes various aspects of student achievement and teacher excellence.
            </p>
          </div>
          
          <PointsSystem />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-opacity duration-1000">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Key Features</h2>
            <p className="text-xl text-gray-600">
              Discover the powerful features that make Smart Cookie the ideal reward system for educational excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Award className="h-8 w-8 text-primary-600" />}
              title="Instant Recognition"
              description="Award points instantly when positive behaviors or achievements occur for maximum impact."
              delay={0}
            />
            <FeatureCard 
              icon={<Users className="h-8 w-8 text-primary-600" />}
              title="Multi-role Access"
              description="Specialized interfaces for students, teachers, admins, and sponsors with role-appropriate features."
              delay={200}
            />
            <FeatureCard 
              icon={<Trophy className="h-8 w-8 text-primary-600" />}
              title="Meaningful Rewards"
              description="Points can be redeemed for valuable physical and digital rewards that motivate and inspire."
              delay={400}
            />
            <FeatureCard 
              icon={<BarChart className="h-8 w-8 text-primary-600" />}
              title="Performance Analytics"
              description="Track trends, measure impact, and gain insights with comprehensive reporting tools."
              delay={600}
            />
            <FeatureCard 
              icon={<Zap className="h-8 w-8 text-primary-600" />}
              title="Real-time Updates"
              description="Push notifications ensure students and teachers are immediately aware of new rewards."
              delay={800}
            />
            <FeatureCard 
              icon={<Book className="h-8 w-8 text-primary-600" />}
              title="Educational Resources"
              description="Access best practices and guides for effective implementation of the reward system."
              delay={1000}
            />
          </div>
        </div>
      </section>

      {/* App Showcase */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll opacity-0 transition-opacity duration-1000">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Powerful Apps for Everyone
              </h2>
              <p className="text-xl mb-8 text-gray-300">
                Access the Smart Cookie platform from anywhere with our dedicated mobile applications for students, teachers, and administrators.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-500 flex items-center justify-center mr-4">
                    <span className="text-white font-bold">S</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Student App</h3>
                    <p className="text-gray-400 mb-3">
                      Track points, view achievements, and redeem rewards all from one easy-to-use interface.
                    </p>
                    <a href="#" className="text-primary-400 hover:text-primary-300 flex items-center transition-colors">
                      Download Now <Download className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center mr-4">
                    <span className="text-white font-bold">T</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Teacher App</h3>
                    <p className="text-gray-400 mb-3">
                      Award points, manage student lists, and track class progress with comprehensive tools.
                    </p>
                    <a href="#" className="text-primary-400 hover:text-primary-300 flex items-center transition-colors">
                      Download Now <Download className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-yellow-500 flex items-center justify-center mr-4">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Admin Portal</h3>
                    <p className="text-gray-400 mb-3">
                      Manage institutions, monitor performance, and generate reports with powerful admin tools.
                    </p>
                    <a href="#" className="text-primary-400 hover:text-primary-300 flex items-center transition-colors">
                      Access Portal <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-on-scroll opacity-0 transition-opacity duration-1000">
              <div className="relative mx-auto max-w-xs">
                <img 
                  src="https://images.pexels.com/photos/5053841/pexels-photo-5053841.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Smart Cookie Mobile App" 
                  className="rounded-3xl shadow-2xl z-10 relative"
                />
                <div className="absolute -top-4 -right-4 bg-white text-black p-2 rounded-lg shadow-lg z-20 transform rotate-3 animate-float">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-yellow-500">★</span>
                    <span className="text-yellow-500">★</span>
                    <span className="text-yellow-500">★</span>
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium">4.9</span>
                  </div>
                </div>
                <div className="absolute -bottom-10 -left-6 w-64 bg-white p-3 rounded-lg shadow-xl z-20 transform -rotate-2 animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center space-x-3">
                    <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Trophy className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Congratulations!</p>
                      <p className="text-xs text-gray-600">You earned 50 points for excellence in math</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-20 right-0 w-48 bg-white p-2 rounded-lg shadow-xl z-20 transform rotate-3 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Zap className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-900">New Badge Unlocked!</p>
                      <p className="text-xs text-gray-600">Problem Solver</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll opacity-0 transition-opacity duration-1000">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">What People Are Saying</h2>
            <p className="text-xl text-gray-600">
              Discover how Smart Cookie is transforming education through meaningful recognition.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Testimonial 
              quote="The immediate recognition has transformed my classroom. Students are more engaged and motivated than ever before."
              name="Priya Sharma"
              title="High School Teacher"
              image="https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              delay={0}
            />
            <Testimonial 
              quote="I love seeing my points accumulate in real-time. It makes me want to participate more in class and help others."
              name="Rahul Patel"
              title="10th Grade Student"
              image="https://images.pexels.com/photos/5212339/pexels-photo-5212339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              delay={200}
            />
            <Testimonial 
              quote="The analytics provided by Smart Cookie help us identify trends and better support both students and teachers."
              name="Anil Kumar"
              title="School Principal"
              image="https://images.pexels.com/photos/8422417/pexels-photo-8422417.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll opacity-0 transition-opacity duration-1000">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Educational Experience?
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of students and educators already benefiting from the Smart Cookie reward system.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/register" 
                className="px-8 py-4 bg-white text-primary-600 rounded-md font-medium shadow-lg hover:bg-gray-100 transition-colors duration-300"
              >
                Register Now
              </Link>
              <Link 
                to="/contact" 
                className="px-8 py-4 bg-primary-500 text-white rounded-md font-medium border border-primary-400 hover:bg-primary-400 transition-colors duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};