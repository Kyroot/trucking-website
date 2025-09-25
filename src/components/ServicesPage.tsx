import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Truck, 
  Clock, 
  MapPin, 
  Shield, 
  Route,
  Package,
  Thermometer,
  Zap
} from 'lucide-react';

interface ServicesPageProps {
  onPageChange: (page: string) => void;
}

export function ServicesPage({ onPageChange }: ServicesPageProps) {
  const services = [
    {
      icon: <Truck className="h-12 w-12 text-blue-600" />,
      title: "Long Haul Trucking",
      description: "Cross-country freight transportation with experienced OTR drivers and modern equipment.",
      features: ["48-state coverage", "Dry van & refrigerated", "Real-time tracking", "On-time delivery guarantee"]
    },
    {
      icon: <MapPin className="h-12 w-12 text-green-600" />,
      title: "Regional Delivery",
      description: "Efficient regional transportation solutions across the Midwest corridor.",
      features: ["Next-day delivery", "Flexible scheduling", "Local expertise", "Cost-effective rates"]
    },
    {
      icon: <Zap className="h-12 w-12 text-orange-600" />,
      title: "Expedited Freight",
      description: "Time-critical shipments delivered with urgency and precision.",
      features: ["Same-day service", "Hot shot delivery", "Emergency freight", "Direct routing"]
    },
    {
      icon: <Thermometer className="h-12 w-12 text-purple-600" />,
      title: "Temperature Controlled",
      description: "Specialized refrigerated transport for temperature-sensitive cargo.",
      features: ["Frozen & chilled", "Temperature monitoring", "Food grade trailers", "Compliance certified"]
    },
    {
      icon: <Route className="h-12 w-12 text-red-600" />,
      title: "Logistics Coordination",
      description: "Comprehensive supply chain management and freight coordination services.",
      features: ["Route optimization", "Load planning", "Carrier management", "Cost analysis"]
    },
    {
      icon: <Package className="h-12 w-12 text-indigo-600" />,
      title: "Specialized Freight",
      description: "Oversized, heavy haul, and specialized cargo transportation expertise.",
      features: ["Permit handling", "Escort services", "Custom solutions", "Project cargo"]
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Request Quote",
      description: "Contact us with your freight details and requirements."
    },
    {
      step: "2",
      title: "Route Planning",
      description: "Our dispatchers create the optimal route for your shipment."
    },
    {
      step: "3",
      title: "Driver Assignment",
      description: "We assign the best qualified driver for your specific needs."
    },
    {
      step: "4",
      title: "Real-time Tracking",
      description: "Monitor your shipment's progress with live updates."
    },
    {
      step: "5",
      title: "Safe Delivery",
      description: "Your freight arrives on time and in perfect condition."
    }
  ];

  const features = [
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: "24/7 Dispatch",
      description: "Round-the-clock support for all your shipping needs"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Fully Insured",
      description: "$1M cargo insurance and comprehensive liability coverage"
    },
    {
      icon: <MapPin className="h-8 w-8 text-orange-600" />,
      title: "GPS Tracking",
      description: "Real-time location updates and delivery confirmation"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1657819547860-ea03df0eafa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBsb2dpc3RpY3MlMjB0ZWFtfGVufDF8fHx8MTc1ODgwODgxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Warehouse logistics team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative text-center text-white z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Comprehensive freight transportation and logistics solutions tailored to your business needs.
          </p>
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
            onClick={() => onPageChange('contact')}
          >
            Get a Quote Today
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              From local deliveries to cross-country hauls, we provide reliable transportation 
              solutions for businesses of all sizes.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-700">
              Our streamlined process ensures efficient handling of your freight from pickup to delivery.
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-700 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-700">
              We combine experience, technology, and dedication to deliver exceptional results.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-700">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Stats */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <div className="text-xl">On-Time Delivery</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-xl">Trucks Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">48</div>
              <div className="text-xl">States Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-xl">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Ship Your Freight?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Get a competitive quote for your shipping needs. Our team is standing by to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
              onClick={() => onPageChange('contact')}
            >
              Request Quote
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3"
              onClick={() => onPageChange('about')}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}