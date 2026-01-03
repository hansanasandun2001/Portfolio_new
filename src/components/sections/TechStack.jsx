import { motion } from 'framer-motion';
import { techStack } from '../../data/portfolio';

const TechStack = () => {
  const categories = [...new Set(techStack.map(tech => tech.category))];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="skills" className="section-padding bg-dark-50 dark:bg-dark-900">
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
            <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Tech Grid by Category */}
        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-6 text-dark-800 dark:text-dark-200">
                {category}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
              >
                {techStack
                  .filter(tech => tech.category === category)
                  .map((tech) => (
                    <motion.div
                      key={tech.name}
                      variants={itemVariants}
                      whileHover={{ y: -5, scale: 1.05 }}
                      className="card text-center group cursor-default"
                    >
                      <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl group-hover:animate-glow">
                        {tech.name.charAt(0)}
                      </div>
                      <p className="text-sm font-medium text-dark-800 dark:text-dark-200">
                        {tech.name}
                      </p>
                    </motion.div>
                  ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Marquee Alternative - Floating Tech Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 relative h-20 overflow-hidden"
        >
          <div className="absolute inset-0 flex items-center">
            <motion.div
              animate={{
                x: [0, -1000],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...techStack, ...techStack].map((tech, index) => (
                <span
                  key={`${tech.name}-${index}`}
                  className="inline-flex items-center px-6 py-3 glass rounded-full text-sm font-medium"
                >
                  {tech.name}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
