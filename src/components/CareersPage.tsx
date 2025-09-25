import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Truck, 
  DollarSign, 
  Heart, 
  Shield, 
  Clock, 
  MapPin, 
  FileText,
  Phone,
  Mail
} from 'lucide-react';

export function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    cdlType: '',
    message: ''
  });

  const benefits = [
    {
      icon: <DollarSign className="h-8 w-8 text-green-600" />,
      title: "Competitive Pay",
      description: "$0.65 - $0.75 per mile + bonuses"
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: "Health Benefits",
      description: "Medical, dental, vision insurance"
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Safety Bonus",
      description: "Monthly safety incentives"
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-600" />,
      title: "Home Time",
      description: "2-3 days home every week"
    }
  ];

  const jobListings = [
    {
      id: 'otr-driver',
      title: 'Over-The-Road (OTR) Driver',
      type: 'Full-time',
      location: 'Nationwide',
      pay: '$0.65 - $0.75/mile',
      requirements: [
        'Valid Class A CDL',
        '2+ years OTR experience',
        'Clean driving record',
        'DOT physical current'
      ],
      description: 'Join our team of professional long-haul drivers. Enjoy competitive pay, modern equipment, and excellent home time.'
    },
    {
      id: 'regional-driver',
      title: 'Regional Driver',
      type: 'Full-time',
      location: 'Midwest Region',
      pay: '$0.60 - $0.70/mile',
      requirements: [
        'Valid Class A CDL',
        '1+ years experience',
        'Clean MVR',
        'Flexible schedule'
      ],
      description: 'Regional routes with consistent home time. Perfect for drivers who want work-life balance.'
    },
    {
      id: 'dispatcher',
      title: 'Freight Dispatcher',
      type: 'Full-time',
      location: 'Chicago, IL',
      pay: '$45,000 - $60,000/year',
      requirements: [
        'High school diploma',
        'Logistics experience preferred',
        'Strong communication skills',
        'Computer proficiency'
      ],
      description: 'Coordinate freight movements and support our driver fleet. Excellent growth opportunities.'
    },
    {
      id: 'mechanic',
      title: 'Fleet Mechanic',
      type: 'Full-time',
      location: 'Chicago, IL',
      pay: '$25 - $35/hour',
      requirements: [
        'ASE certification preferred',
        'Heavy truck experience',
        'Own tools',
        'Problem-solving skills'
      ],
      description: 'Maintain our modern fleet in top condition. Competitive hourly rate with overtime opportunities.'
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Application submitted! We will contact you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      cdlType: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1724556271642-e9acaf03ac23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGRyaXZlciUyMHByb2Zlc3Npb25hbCUyMHRlYW18ZW58MXx8fHwxNzU4ODA4ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Professional truck driver team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        
        <div className="relative text-center text-white z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Join Our Team
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Build your career with FleetMaster Logistics. Great pay, excellent benefits, and a family atmosphere.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Work With Us?
            </h2>
            <p className="text-xl text-gray-700">
              We take care of our team with competitive benefits and a supportive work environment.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-700">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Open Positions
            </h2>
            <p className="text-xl text-gray-700">
              Find the perfect opportunity to advance your career with us.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {jobListings.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Truck className="h-4 w-4 mr-1" />
                          {job.type}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">{job.pay}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{job.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                      {job.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    onClick={() => {
                      setSelectedJob(job.id);
                      setFormData(prev => ({ ...prev, position: job.title }));
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Apply Today
            </h2>
            <p className="text-xl text-gray-700">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>
          
          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="position">Position of Interest *</Label>
                    <Select value={formData.position} onValueChange={(value) => handleInputChange('position', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="OTR Driver">OTR Driver</SelectItem>
                        <SelectItem value="Regional Driver">Regional Driver</SelectItem>
                        <SelectItem value="Freight Dispatcher">Freight Dispatcher</SelectItem>
                        <SelectItem value="Fleet Mechanic">Fleet Mechanic</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Select value={formData.experience} onValueChange={(value) => handleInputChange('experience', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0-1 years</SelectItem>
                        <SelectItem value="1-3">1-3 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="5-10">5-10 years</SelectItem>
                        <SelectItem value="10+">10+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="cdl">CDL Type (if applicable)</Label>
                    <Select value={formData.cdlType} onValueChange={(value) => handleInputChange('cdlType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select CDL type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Class A">Class A</SelectItem>
                        <SelectItem value="Class B">Class B</SelectItem>
                        <SelectItem value="Class C">Class C</SelectItem>
                        <SelectItem value="None">No CDL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="message">Additional Information</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us about yourself and why you'd like to join our team..."
                    className="min-h-32"
                  />
                </div>
                
                <div className="text-center">
                  <Button type="submit" size="lg" className="bg-blue-600 hover:bg-blue-700 px-12">
                    Submit Application
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Questions About Working With Us?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-center justify-center space-x-3">
              <Phone className="h-6 w-6 text-blue-600" />
              <div>
                <p className="font-semibold">Call Our Recruiting Team</p>
                <p className="text-lg text-blue-600">(555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Mail className="h-6 w-6 text-blue-600" />
              <div>
                <p className="font-semibold">Email Us</p>
                <p className="text-lg text-blue-600">careers@fleetmaster.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}