const bcrypt = require('bcrypt');

const SALT_ROUNDS = 12;

const hashPassword = (plaintext) => bcrypt.hash(plaintext, SALT_ROUNDS);

const comparePassword = (plaintext, hashed) => bcrypt.compare(plaintext, hashed);

module.exports = { hashPassword, comparePassword };