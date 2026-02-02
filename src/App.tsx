import { motion } from 'framer-motion';
import InputGroup from './components/InputGroup';
import ResultDisplay from './components/ResultDisplay';
import { useAgeCalculator } from './hooks/useAgeCalculator';

function App() {
  const { formState, errors, age, updateDay, updateMonth, updateYear } =
    useAgeCalculator();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start md:justify-center py-12 md:py-0 p-4">
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-6 md:mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black gradient-text mb-2 md:mb-1 pb-2">
            ChronoAge
          </h1>
          <p className="text-sm md:text-lg lg:text-xl text-purple-200 font-light px-4">
            Calculate your precise age in years, months, and days
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          className="glass rounded-2xl md:rounded-3xl p-6 md:p-12 mb-6 md:mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <InputGroup
              label="Day"
              value={formState.day}
              onChange={updateDay}
              error={errors.day}
              placeholder="DD"
              maxLength={2}
            />
            <InputGroup
              label="Month"
              value={formState.month}
              onChange={updateMonth}
              error={errors.month}
              placeholder="MM"
              maxLength={2}
            />
            <InputGroup
              label="Year"
              value={formState.year}
              onChange={updateYear}
              error={errors.year}
              placeholder="YYYY"
              maxLength={4}
            />
          </div>
          {errors.general && (
            <motion.div
              className="mt-6 p-4 glass rounded-xl border border-red-400"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              role="alert"
            >
              <p className="text-red-400 font-medium text-center">
                {errors.general}
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Result Section */}
        <ResultDisplay age={age} />

        {/* Footer */}
        <motion.footer
          className="text-center mt-6 md:mt-12 text-purple-200/60 text-xs md:text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>
            Built with React, Vite, TailwindCSS, and Framer Motion
          </p>
        </motion.footer>
      </motion.div>
    </div>
  );
}

export default App;
