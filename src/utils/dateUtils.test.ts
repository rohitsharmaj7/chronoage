import { describe, it, expect } from 'vitest';
import {
    isLeapYear,
    getDaysInMonth,
    validateDate,
    calculateAge,
    isValidationError,
} from './dateUtils';

describe('isLeapYear', () => {
    it('should return true for leap years', () => {
        expect(isLeapYear(2000)).toBe(true);
        expect(isLeapYear(2024)).toBe(true);
        expect(isLeapYear(2400)).toBe(true);
    });

    it('should return false for non-leap years', () => {
        expect(isLeapYear(1900)).toBe(false);
        expect(isLeapYear(2023)).toBe(false);
        expect(isLeapYear(2100)).toBe(false);
    });
});

describe('getDaysInMonth', () => {
    it('should return correct days for each month', () => {
        expect(getDaysInMonth(1, 2023)).toBe(31); // January
        expect(getDaysInMonth(2, 2023)).toBe(28); // February (non-leap)
        expect(getDaysInMonth(2, 2024)).toBe(29); // February (leap)
        expect(getDaysInMonth(4, 2023)).toBe(30); // April
        expect(getDaysInMonth(12, 2023)).toBe(31); // December
    });
});

describe('validateDate', () => {
    it('should return null for valid dates', () => {
        expect(validateDate(15, 6, 1990)).toBeNull();
        expect(validateDate(29, 2, 2024)).toBeNull(); // Leap year
        expect(validateDate(1, 1, 2000)).toBeNull();
    });

    it('should reject years before 1900', () => {
        const error = validateDate(1, 1, 1899);
        expect(error).not.toBeNull();
        expect(error?.field).toBe('year');
    });

    it('should reject future years', () => {
        const error = validateDate(1, 1, 2050);
        expect(error).not.toBeNull();
        expect(error?.field).toBe('year');
    });

    it('should reject invalid months', () => {
        expect(validateDate(1, 0, 2020)?.field).toBe('month');
        expect(validateDate(1, 13, 2020)?.field).toBe('month');
    });

    it('should reject invalid days', () => {
        expect(validateDate(0, 1, 2020)?.field).toBe('day');
        expect(validateDate(32, 1, 2020)?.field).toBe('day');
        expect(validateDate(30, 2, 2020)?.field).toBe('day'); // Feb only has 29 days in 2020
    });

    it('should reject Feb 29 on non-leap years', () => {
        const error = validateDate(29, 2, 2023);
        expect(error).not.toBeNull();
        expect(error?.field).toBe('day');
    });

    it('should accept Feb 29 on leap years', () => {
        expect(validateDate(29, 2, 2024)).toBeNull();
    });
});

describe('calculateAge', () => {
    // Note: These tests use relative dates, so they will work regardless of when they run
    it('should calculate age correctly for a date 30 years ago', () => {
        const today = new Date();
        const year = today.getFullYear() - 30;
        const month = today.getMonth() + 1;
        const day = today.getDate();

        const result = calculateAge(day, month, year);
        expect(isValidationError(result)).toBe(false);
        if (!isValidationError(result)) {
            expect(result.years).toBe(30);
            expect(result.months).toBe(0);
            expect(result.days).toBe(0);
        }
    });

    it('should return validation error for invalid dates', () => {
        const result = calculateAge(31, 2, 2020);
        expect(isValidationError(result)).toBe(true);
        if (isValidationError(result)) {
            expect(result.message).toBeDefined();
        }
    });

    it('should handle leap year births correctly', () => {
        const result = calculateAge(29, 2, 2020);
        expect(isValidationError(result)).toBe(false);
        if (!isValidationError(result)) {
            expect(result.years).toBeGreaterThanOrEqual(0);
        }
    });

    it('should reject future dates', () => {
        const today = new Date();
        const futureYear = today.getFullYear() + 1;
        const result = calculateAge(1, 1, futureYear);
        expect(isValidationError(result)).toBe(true);
    });

    it('should calculate age with months and days correctly', () => {
        const today = new Date();
        // Create a date that's 25 years, 3 months, and 15 days ago
        const birthDate = new Date(today);
        birthDate.setFullYear(today.getFullYear() - 25);
        birthDate.setMonth(today.getMonth() - 3);
        birthDate.setDate(today.getDate() - 15);

        const result = calculateAge(
            birthDate.getDate(),
            birthDate.getMonth() + 1,
            birthDate.getFullYear()
        );

        expect(isValidationError(result)).toBe(false);
        if (!isValidationError(result)) {
            expect(result.years).toBe(25);
            expect(result.months).toBe(3);
            expect(result.days).toBe(15);
        }
    });
});
