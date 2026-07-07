/**
 * Generate the bcrypt hash for RECRUITER_PASSWORD_HASH (spec §3.1). Never commit
 * the plaintext password.
 *
 *   npm run hash "Makkook.assessment"
 */
import bcrypt from "bcryptjs";

const password = process.argv[2];
if (!password) {
  console.error('Usage: npm run hash "<password>"');
  process.exit(1);
}
const hash = bcrypt.hashSync(password, 10);
console.log(hash);
