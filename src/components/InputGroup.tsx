import { useId, memo } from 'react';
import { motion } from 'framer-motion';

interface InputGroupProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    placeholder: string;
    maxLength?: number;
}

const InputGroup = memo(function InputGroup({
    label,
    value,
    onChange,
    error,
    placeholder,
    maxLength,
}: InputGroupProps) {
    const id = useId();

    return (
        <motion.div
            className="flex flex-col gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <label
                htmlFor={id}
                className="text-xs md:text-sm font-medium text-purple-200 uppercase tracking-wide"
                aria-label={label}
            >
                {label}
            </label>
            <input
                id={id}
                type="text"
                inputMode="numeric"
                value={value}
                onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    onChange(val);
                }}
                placeholder={placeholder}
                maxLength={maxLength}
                className={`
          glass rounded-xl px-4 py-3 md:px-6 md:py-4 text-xl md:text-2xl font-bold text-white
          outline-none transition-all duration-200
          placeholder:text-gray-400 placeholder:font-normal
          focus:ring-2 focus:ring-purple-400 focus:scale-105
          ${error ? 'ring-2 ring-red-400' : ''}
        `}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            {error && (
                <motion.span
                    id={`${id}-error`}
                    className="text-xs md:text-sm text-red-400 font-medium"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    role="alert"
                >
                    {error}
                </motion.span>
            )}
        </motion.div>
    );
});

export default InputGroup;
