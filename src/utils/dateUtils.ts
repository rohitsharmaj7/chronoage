/**
 * Date validation and age calculation utilities
 */

export interface AgeResult {
    years: number;
    months: number;
    days: number;
}

export interface ValidationError {
    field?: 'day' | 'month' | 'year';
    message: string;
}

/**
 * Check if a year is a leap year
 */
export function isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Get the number of days in a specific month and year
 */
export function getDaysInMonth(month: number, year: number): number {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    if (month === 2 && isLeapYear(year)) {
        return 29;
    }

    return daysInMonth[month - 1] || 0;
}

/**
 * Validate a date input
 * Returns null if valid, or a ValidationError if invalid
 */
export function validateDate(
    day: number,
    month: number,
    year: number
): ValidationError | null {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    // Validate year
    if (year < 1900) {
        return { field: 'year', message: 'Year must be 1900 or later' };
    }

    if (year > currentYear) {
        return { field: 'year', message: 'Year cannot be in the future' };
    }

    // Validate month
    if (month < 1 || month > 12) {
        return { field: 'month', message: 'Month must be between 1 and 12' };
    }

    // Validate day
    const maxDays = getDaysInMonth(month, year);
    if (day < 1 || day > maxDays) {
        return {
            field: 'day',
            message: `Day must be between 1 and ${maxDays} for this month`
        };
    }

    // Check if date is in the future
    const inputDate = new Date(year, month - 1, day);
    if (inputDate > currentDate) {
        return { message: 'Birth date cannot be in the future' };
    }

    return null;
}

/**
 * Calculate exact age from a birth date
 * Handles leap years and edge cases
 */
export function calculateAge(
    day: number,
    month: number,
    year: number
): AgeResult | ValidationError {
    // Validate input first
    const validationError = validateDate(day, month, year);
    if (validationError) {
        return validationError;
    }

    // Use current local date for calculation
    const today = new Date();
    const birthDate = new Date(year, month - 1, day);

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        const previousMonth = today.getMonth() === 0 ? 11 : today.getMonth() - 1;
        const previousMonthYear = today.getMonth() === 0
            ? today.getFullYear() - 1
            : today.getFullYear();
        days += getDaysInMonth(previousMonth + 1, previousMonthYear);
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}

/**
 * Type guard to check if result is a ValidationError
 */
export function isValidationError(
    result: AgeResult | ValidationError
): result is ValidationError {
    return 'message' in result;
}
