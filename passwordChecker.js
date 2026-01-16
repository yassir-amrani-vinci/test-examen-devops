function isValidPassword(password) {
    // Règle a : Au moins 8 caractères [cite: 79]
    if (password.length < 8) {
        return false;
    }

    // Règle b : Au moins un caractère spécial [cite: 80]
    const specialCharRegex = /[^A-Za-z0-9]/;
    if (!specialCharRegex.test(password)) {
        return false;
    }

    // Règle c : Au moins un chiffre [cite: 81]
    const digitRegex = /[0-9]/;
    if (!digitRegex.test(password)) {
        return false;
    }

    // Règle d : Pas de "IPL" (insensible à la casse) 
    if (password.toLowerCase().includes('ipl')) {
        return false;
    }

    return true; 
}

module.exports = isValidPassword;