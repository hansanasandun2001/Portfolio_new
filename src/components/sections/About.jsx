import { motion } from 'framer-motion';
import { Code, Palette, Zap, Users } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following best practices.'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating beautiful, intuitive interfaces with a focus on user experience.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed, efficiency, and smooth user interactions.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively in teams using Agile methodologies and modern tools.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="section-padding bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            Passionate about creating exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-dark-900 dark:text-white">
              Building the Web, One Project at a Time
            </h3>
            
            <div className="space-y-4 text-dark-600 dark:text-dark-400">
              <p>
                I'm a passionate frontend engineer and UI/UX designer with a keen eye for detail 
                and a love for creating beautiful, functional web applications. With years of 
                experience in modern web technologies, I specialize in turning complex problems 
                into simple, elegant solutions.
              </p>
              
              <p>
                My journey in web development started with a curiosity about how websites work, 
                and has evolved into a career dedicated to building exceptional user experiences. 
                I believe that great design is not just about aesthetics, but about creating 
                intuitive, accessible, and performant applications that users love.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community. I'm always 
                excited to take on new challenges and collaborate on innovative projects.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">5+</div>
                <div className="text-sm text-dark-600 dark:text-dark-400">Years Experience</div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">50+</div>
                <div className="text-sm text-dark-600 dark:text-dark-400">Projects Completed</div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">30+</div>
                <div className="text-sm text-dark-600 dark:text-dark-400">Happy Clients</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Image Placeholder - Replace with your photo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative glass-strong rounded-2xl p-8 aspect-square flex items-center justify-center overflow-hidden">
              {/* Replace this div with an actual image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-pink-500/20" />
              <div className="relative z-10 text-center">
                <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white text-6xl font-bold mb-4">
                  YN
                </div>
                <p className="text-dark-600 dark:text-dark-400 text-sm">
                  Add your photo here
                </p>
              </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute -top-6 -right-6 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl"
              aria-hidden="true"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"
              aria-hidden="true"
            />
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="card text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white group-hover:animate-glow">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold text-dark-900 dark:text-white mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-dark-600 dark:text-dark-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
