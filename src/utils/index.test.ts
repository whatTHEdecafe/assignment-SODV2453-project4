import { validateEmail, sanitizeEmail } from './index';

test('checks a valid email', () => {
    expect(validateEmail('test@gmail.com')).toBe(true);
});

test('checks an invalid email', () => {
    expect(validateEmail('test')).toBe(false);
});

test('cleans up an email', () => {
    expect(sanitizeEmail(' TEST@gmail.com ')).toBe('test@gmail.com');
});