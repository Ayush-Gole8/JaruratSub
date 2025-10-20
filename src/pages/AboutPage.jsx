import { motion } from 'framer-motion';
import { Heart, Target, Award, Users } from 'react-feather';
import Card from '../components/common/Card';

/**
 * AboutPage Component
 * Information about Jarurat Care platform
 */
const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'We prioritize patient well-being and privacy in every feature we build.'
    },
    {
      icon: Target,
      title: 'Precision & Accuracy',
      description: 'Reliable data management with attention to detail and accuracy.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality healthcare technology solutions.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Fostering seamless communication between healthcare providers and patients.'
    }
  ];

  const stats = [
    { value: '12+', label: 'Patients Managed' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Support' },
    { value: '100%', label: 'Secure' }
  ];

  return (
    <motion.div
      className="min-h-[calc(100vh-200px)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-secondary-600 text-white py-16 px-4">
        <div className="container mx-auto">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-6">About Jarurat Care</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Revolutionizing patient care management with modern technology,
              intuitive design, and unwavering commitment to healthcare excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            className="text-center mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At Jarurat Care, our mission is to empower healthcare professionals with
              cutting-edge tools that streamline patient records management, enhance care
              delivery, and improve health outcomes. We believe that better technology
              leads to better care, and we're dedicated to making that vision a reality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card padding="lg" className="bg-primary-50 border-primary-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the leading patient records management platform trusted by
                healthcare providers worldwide, setting new standards in healthcare technology.
              </p>
            </Card>
            
            <Card padding="lg" className="bg-secondary-50 border-secondary-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Commitment</h3>
              <p className="text-gray-700 leading-relaxed">
                We are committed to continuous innovation, data security, and user-centric
                design that puts healthcare professionals and patients first.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              >
                <Card padding="lg" className="text-center">
                  <p className="text-4xl font-bold text-primary-900 mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">
                    {stat.label}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                >
                  <Card hoverable padding="lg" className="h-full text-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-900 to-secondary-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto max-w-3xl">
          <Card padding="lg" className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Have questions or feedback? We'd love to hear from you.
            </p>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Email:</span> support@jaruratcare.com
              </p>
              <p>
                <span className="font-semibold">Phone:</span> +1 (555) 000-0000
              </p>
              <p>
                <span className="font-semibold">Address:</span> 123 Healthcare Ave, Medical District, USA
              </p>
            </div>
          </Card>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutPage;
