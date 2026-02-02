import { useState, useMemo, useCallback } from 'react';
import {
    calculateAge,
    isValidationError,
    type AgeResult,
    type ValidationError,
} from '../utils/dateUtils';

interface FormState {
    day: string;
    month: string;
    year: string;
}

interface FormErrors {
    day?: string;
    month?: string;
    year?: string;
    general?: string;
}

export function useAgeCalculator() {
    const [formState, setFormState] = useState<FormState>({
        day: '',
        month: '',
        year: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});

    // Memoized age calculation
    const age = useMemo<AgeResult | null>(() => {
        const { day, month, year } = formState;

        // Only calculate if all fields have values
        if (!day || !month || !year) {
            setErrors({});
            return null;
        }

        const dayNum = parseInt(day, 10);
        const monthNum = parseInt(month, 10);
        const yearNum = parseInt(year, 10);

        const result = calculateAge(dayNum, monthNum, yearNum);

        if (isValidationError(result)) {
            const newErrors: FormErrors = {};
            if (result.field) {
                newErrors[result.field] = result.message;
            } else {
                newErrors.general = result.message;
            }
            setErrors(newErrors);
            return null;
        }

        setErrors({});
        return result;
    }, [formState]);

    // Memoized update handlers
    const updateDay = useCallback((value: string) => {
        setFormState((prev) => ({ ...prev, day: value }));
    }, []);

    const updateMonth = useCallback((value: string) => {
        setFormState((prev) => ({ ...prev, month: value }));
    }, []);

    const updateYear = useCallback((value: string) => {
        setFormState((prev) => ({ ...prev, year: value }));
    }, []);

    return {
        formState,
        errors,
        age,
        updateDay,
        updateMonth,
        updateYear,
    };
}
