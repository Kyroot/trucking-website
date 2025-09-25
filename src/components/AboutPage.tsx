import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Award, 
  Users, 
  Truck, 
  Calendar,
  Shield,
  Target,
  Heart
} from 'lucide-react';

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const milestones = [
    {
      year: "2009",
      title: "Company Founded",
      description: "Started with 5 trucks and a vision to provide exceptional logistics services."
    },
    {
      year: "2012",
      title: "Regional Expansion",
      description: "Expanded operations across the Midwest with 50 trucks and professional drivers."
    },
    {
      year: "2016",
      title: "Technology Integration",
      description: "Implemented GPS tracking and digital dispatch systems for enhanced efficiency."
    },
    {
      year: "2020",
      title: "500 Truck Fleet",
      description: "Reached major milestone with 500 trucks and over 1,000 professional drivers."
    },
    {
      year: "2024",
      title: "Industry Leader",
      description: "Recognized as one of the top trucking companies in the Midwest region."
    }
  ];

  const values = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Safety First",
      description: "We prioritize the safety of our drivers, cargo, and the public above all else."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: "Family Values",
      description: "We treat our team like family and create a supportive work environment."
    },
    {
      icon: <Target className="h-8 w-8 text-green-600" />,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our operations and service delivery."
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "Integrity",
      description: "We conduct business with honesty, transparency, and ethical practices."
    }
  ];

  const achievements = [
    {
      icon: <Award className="h-12 w-12 text-yellow-600" />,
      title: "Safety Excellence Award",
      description: "Recognized by the Department of Transportation for outstanding safety record."
    },
    {
      icon: <Truck className="h-12 w-12 text-blue-600" />,
      title: "Top Fleet Award",
      description: "Named as one of the top 100 fleets in North America by industry publications."
    },
    {
      icon: <Users className="h-12 w-12 text-green-600" />,
      title: "Best Employer",
      description: "Awarded Best Employer in Transportation by regional business magazine."
    }
  ];

  const leadership = [
    {
      name: "John Mitchell",
      position: "CEO & Founder",
      experience: "25 years in transportation",
      description: "Started the company with a vision to revolutionize freight transportation in the Midwest."
    },
    {
      name: "Sarah Johnson",
      position: "VP of Operations",
      experience: "15 years in logistics",
      description: "Oversees daily operations and ensures exceptional service delivery to all customers."
    },
    {
      name: "Mike Rodriguez",
      position: "Safety Director",
      experience: "20 years in fleet safety",
      description: "Leads our safety programs and driver training initiatives across the entire fleet."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1638636206910-49cdd0af6d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVja2luZyUyMGZsZWV0JTIweWFyZHxlbnwxfHx8fDE3NTg4MDg4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Trucking fleet yard"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative text-center text-white z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About FleetMaster
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            15 years of excellence in transportation and logistics. 
            Your trusted partner for reliable freight solutions.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Founded in 2009 by industry veteran John Mitchell, FleetMaster Logistics 
                began with a simple mission: to provide reliable, safe, and efficient 
                freight transportation services across the Midwest.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                What started as a small operation with just 5 trucks has grown into one 
                of the region's most trusted logistics companies, with over 500 modern 
                trucks and more than 1,200 professional drivers.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our commitment to safety, innovation, and treating our drivers like family 
                has been the cornerstone of our success and continues to drive our growth today.
              </p>
              <Button 
                onClick={() => onPageChange('careers')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Join Our Team
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1724556271642-e9acaf03ac23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRyaXZlciUyMHByb2Zlc3Npb25hbCUyMHRlYW18ZW58MXx8fHwxNzU4ODA4ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional truck driver team"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-700">
              Key milestones in our company's growth and evolution.
            </p>
          </div>
          
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-center space-x-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center">
                    <Calendar className="h-8 w-8" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <span className="text-2xl font-bold text-blue-600">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                  </div>
                  <p className="text-gray-700">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-700">
              The principles that guide everything we do.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-700">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-700">
              Experienced leaders driving our company forward.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-gray-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {leader.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-2">
                    {leader.position}
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    {leader.experience}
                  </p>
                  <p className="text-gray-700">
                    {leader.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-700">
              Industry recognition for our commitment to excellence.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {achievement.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-700">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              By the Numbers
            </h2>
            <p className="text-xl">
              Our track record speaks for itself.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-xl">Modern Trucks</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1,200+</div>
              <div className="text-xl">Professional Drivers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15</div>
              <div className="text-xl">Years in Business</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <div className="text-xl">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Experience the FleetMaster difference. Join thousands of satisfied customers 
            who trust us with their freight transportation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
              onClick={() => onPageChange('contact')}
            >
              Get a Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3"
              onClick={() => onPageChange('services')}
            >
              View Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}