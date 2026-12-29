function checkPassword(pwd) {
    if (pwd.length < 8) {
        return 'Слабый: меньше 8 символов';
    }
    return 'Надёжный';
}