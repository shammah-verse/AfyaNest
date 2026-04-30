import { Link } from 'react-router-dom';
import { HeartIcon, UsersIcon, HomeIcon } from '@heroicons/react/24/outline';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
  features: string[];
}

const services: Service[] = [
  {
    id: 'homecare',
    title: 'Homecare Services',
    description: 'Professional caregiving support in the comfort of your home',
    icon: HomeIcon,
    features: [
      'Personalized care plans',
      'Daily living assistance',
      'Medication management',
      'Companionship support',
      'Meal preparation',
      'Light housekeeping',
    ],
  },
  {
    id: 'nursing',
    title: 'Nursing Care',
    description: 'Expert medical care provided by licensed nursing professionals',
    icon: HeartIcon,
    features: [
      'Wound care management',
      'IV therapy administration',
      'Health monitoring',
      'Post-surgical care',
      'Chronic disease management',
      '24/7 availability',
    ],
  },
  {
    id: 'elderly-care',
    title: 'Elderly Care',
    description: 'Specialized care and support for senior citizens',
    icon: UsersIcon,
    features: [
      'Fall prevention',
      'Dementia support',
      'Physical therapy assistance',
      'Social engagement activities',
      'Health advocacy',
      'Family coordination',
    ],
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AfyaNest offers comprehensive healthcare services tailored to meet your unique needs. 
            Whether you're looking for homecare support, professional nursing, or specialized elderly care, 
            we have the right solution for you.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-md bg-secondary/20 mb-4">
                  <IconComponent className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <h4 className="font-semibold text-sm text-primary mb-4">Key Features:</h4>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="h-2 w-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/request-care"
                  className="inline-block w-full text-center bg-primary text-white py-2 px-4 rounded-lg hover:bg-[#158ace] transition-colors font-medium"
                >
                  Request This Service
                </Link>
              </div>
            );
          })}
        </div>

        {/* How It Works Section */}
        <div className="bg-secondary/10 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'Submit Request',
                description: 'Tell us about your care needs and preferences',
              },
              {
                step: '2',
                title: 'Get Matched',
                description: 'Our team reviews and matches you with qualified specialists',
              },
              {
                step: '3',
                title: 'Plan Care',
                description: 'Work with your specialist to create a personalized care plan',
              },
              {
                step: '4',
                title: 'Start Care',
                description: 'Begin receiving professional care services',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Submit your care request today and connect with qualified healthcare professionals 
            ready to help you live better.
          </p>
          <Link
            to="/request-care"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Request Care Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
