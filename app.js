function checkPassword(pwd) {
    if (pwd.length < 8) {
        return 'Слабый: длина пароля меньше 8 символов';
    }
    if (!/[0-9]/.test(pwd)) {
        return 'Слабый: нет цифр';
    }
    if (!/[^A-Za-z0-9]/.test(pwd)) {
        return 'Слабый: нет специальных символов';
    }
    return 'Надёжный';
}
