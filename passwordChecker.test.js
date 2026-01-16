const isValidPassword = require('./passwordChecker');

test('doit retourner false si le mot de passe fait moins de 8 caractères', () => {
    expect(isValidPassword('abc1!')).toBe(false);
});

test('doit retourner false si le mot de passe ne contient pas de caractère spécial', () => {
    expect(isValidPassword('Password123')).toBe(false);
});

test('doit retourner false si le mot de passe ne contient pas de chiffre', () => {
    expect(isValidPassword('Password!')).toBe(false);
});

test('doit retourner false si le mot de passe contient "IPL" (insensible à la casse)', () => {
    expect(isValidPassword('PasswordIPL1!')).toBe(false);
    expect(isValidPassword('passwordipl1!')).toBe(false);
});