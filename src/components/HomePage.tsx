import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Truck, Users, Clock, Shield, Award, MapPin } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const features = [
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: "24/7 Dispatch",
      description: "Round-the-clock support and coordination for all your freight needs."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Safety First",
      description: "Exceptional safety record with comprehensive driver training programs."
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Experienced Team",
      description: "Over 15 years of logistics expertise with professional drivers."
    },
    {
      icon: <MapPin className="h-8 w-8 text-blue-600" />,
      title: "Nationwide Coverage",
      description: "Reliable service across the Midwest and expanding nationwide."
    }
  ];

  const stats = [
    { number: "500+", label: "Trucks in Fleet" },
    { number: "1,200+", label: "Professional Drivers" },
    { number: "15+", label: "Years Experience" },
    { number: "99.8%", label: "On-Time Delivery" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1720127601642-7c3a7ba88f5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW1pJTIwdHJ1Y2slMjBoaWdod2F5JTIwbG9naXN0aWNzfGVufDF8fHx8MTc1ODgwODgwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Semi truck on highway"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative text-center text-white z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Your Trusted Logistics Partner
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            24/7 Professional Truck Dispatching & Freight Solutions Across the Midwest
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
              className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-3"
              onClick={() => onPageChange('careers')}
            >
              Join Our Team
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-700 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Leading the Way in Transportation Excellence
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                For over 15 years, FleetMaster Logistics has been the trusted choice for 
                reliable freight transportation. Our experienced team of dispatchers and 
                professional drivers work around the clock to ensure your cargo reaches 
                its destination safely and on time.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                We pride ourselves on building lasting relationships with both our drivers 
                and customers through competitive compensation, modern equipment, and 
                exceptional support.
              </p>
              <Button 
                onClick={() => onPageChange('about')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Learn More About Us
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1638636206910-49cdd0af6d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVja2luZyUyMGZsZWV0JTIweWFyZHxlbnwxfHx8fDE3NTg4MDg4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Trucking fleet yard"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose FleetMaster?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We provide comprehensive logistics solutions with the reliability and 
              professionalism your business deserves.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-700">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work Culture Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1724556271642-e9acaf03ac23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRyaXZlciUyMHByb2Zlc3Npb25hbCUyMHRlYW18ZW58MXx8fHwxNzU4ODA4ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional truck driver team"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Join Our Family
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                At FleetMaster, we believe our drivers are the heart of our success. 
                We offer competitive pay, excellent benefits, and a supportive work 
                environment that feels like family.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-blue-600" />
                  <span className="text-lg">Supportive team environment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Truck className="h-6 w-6 text-blue-600" />
                  <span className="text-lg">Modern, well-maintained equipment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-blue-600" />
                  <span className="text-lg">Comprehensive benefits package</span>
                </div>
              </div>
              
              <Button 
                onClick={() => onPageChange('careers')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                View Open Positions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Move Your Freight?
          </h2>
          <p className="text-xl mb-8">
            Get started with FleetMaster Logistics today. 
            Professional service, competitive rates, on-time delivery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
              onClick={() => onPageChange('contact')}
            >
              Request Quote
            </Button>
            <Button 
              size="lg" 
              className="bg-blue-700 hover:bg-blue-800 text-lg px-8 py-3"
              onClick={() => onPageChange('careers')}
            >
              Start Your Career
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}