import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, Users, Shield, Activity } from 'react-feather';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import GlassIcon from '../components/common/GlassIcon';

gsap.registerPlugin(ScrollTrigger);

/**
 * HomePage Component
 * Landing page with hero section, GSAP scroll animations, and feature highlights
 */
const HomePage = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  const features = [
    {
      icon: Users,
      title: 'Patient Management',
      description: 'Comprehensive patient records at your fingertips. Search, view, and manage patient information efficiently.',
      color: 'primary'
    },
    {
      icon: Heart,
      title: 'Care-Focused',
      description: 'Built with healthcare professionals in mind. Streamlined workflows for better patient care.',
      color: 'accent'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your patient data is protected with enterprise-grade security and privacy standards.',
      color: 'secondary'
    }
  ];

  const stats = [
    { value: '10k+', label: 'Patients Managed', icon: Users },
    { value: '99.9%', label: 'Uptime', icon: Activity },
    { value: '24/7', label: 'Support', icon: Shield },
  ];

  useEffect(() => {
    // Hero parallax effect
    gsap.to(heroRef.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    // Feature cards stagger
    gsap.fromTo(
      '.feature-card',
      { 
        y: 100, 
        opacity: 0,
        scale: 0.8
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Stats counter animation
    gsap.fromTo(
      '.stat-item',
      { 
        scale: 0.5, 
        opacity: 0 
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // CTA slide up
    gsap.fromTo(
      ctaRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <motion.div
      className="min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-secondary-700 text-white py-24 md:py-32 px-4 overflow-hidden"
      >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 via-transparent to-secondary-600/50 animate-gradient-x" />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            className="max-w-5xl mx-auto text-center"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              className="mb-8"
            >
              <GlassIcon size="xl" variant="default" className="mx-auto">
                <Heart size={48} className="text-white" />
              </GlassIcon>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-600">Jarurat Care</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-blue-100 leading-relaxed max-w-3xl mx-auto font-light">
              Your trusted platform for comprehensive patient records management.
              Empowering healthcare professionals with modern, secure tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/patients')}
                icon={<ArrowRight size={22} />}
                iconPosition="right"
              >
                View Patients
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={() => navigate('/about')}
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 px-4 bg-white border-b border-gray-100">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="stat-item text-center"
                >
                  <GlassIcon size="md" variant="secondary" className="mx-auto mb-4">
                    <Icon size={24} className="text-secondary-600" />
                  </GlassIcon>
                  <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-24 px-4 gradient-mesh">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 tracking-tight">
              Why Choose Jarurat Care?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
              A modern, intuitive platform designed for healthcare excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="feature-card"
                >
                  <Card hoverable padding="lg" className="h-full text-center group">
                    <GlassIcon 
                      size="lg" 
                      variant={feature.color} 
                      className="mx-auto mb-6"
                    >
                      <Icon size={32} className={`text-${feature.color}-600`} strokeWidth={2} />
                    </GlassIcon>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-900 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div ref={ctaRef}>
            <Card 
              padding="lg" 
              className="max-w-4xl mx-auto text-center bg-gradient-to-br from-secondary-50 via-white to-primary-50 border-secondary-200/50 shadow-premium"
            >
              <GlassIcon size="lg" variant="accent" className="mx-auto mb-6">
                <ArrowRight size={32} className="text-accent-600" />
              </GlassIcon>
              <h2 className="text-4xl font-bold text-gray-900 mb-5 tracking-tight">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Access comprehensive patient records and enhance your care delivery today.
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/patients')}
                icon={<ArrowRight size={22} />}
                iconPosition="right"
              >
                Access Patient Dashboard
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HomePage;
