import { memo, useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import type { AgeResult } from '../utils/dateUtils';

interface ResultDisplayProps {
    age: AgeResult | null;
}

function AnimatedNumber({ value, label }: { value: number; label: string }) {
    const springValue = useSpring(0, { stiffness: 100, damping: 30 });
    const display = useTransform(springValue, (latest) =>
        Math.round(latest).toString()
    );
    const prevValue = useRef(0);

    useEffect(() => {
        prevValue.current = value;
        springValue.set(value);
    }, [value, springValue]);

    return (
        <motion.div
            className="flex flex-col items-center gap-1 md:gap-2"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
        >
            <motion.div className="text-5xl md:text-7xl lg:text-8xl font-black gradient-text">
                <motion.span>{display}</motion.span>
            </motion.div>
            <span className="text-sm md:text-lg lg:text-xl font-medium text-purple-200 uppercase tracking-widest">
                {label}
            </span>
        </motion.div>
    );
}

const ResultDisplay = memo(function ResultDisplay({ age }: ResultDisplayProps) {
    if (!age) {
        return (
            <motion.div
                className="glass rounded-2xl md:rounded-3xl p-8 md:p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <p className="text-base md:text-xl lg:text-2xl text-purple-200 font-light">
                    Enter your birth date to calculate your age
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div
            className="glass rounded-2xl md:rounded-3xl p-6 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
                <AnimatedNumber value={age.years} label="Years" />
                <AnimatedNumber value={age.months} label="Months" />
                <AnimatedNumber value={age.days} label="Days" />
            </div>
        </motion.div>
    );
});

export default ResultDisplay;
