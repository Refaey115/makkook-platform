/**
 * Generate the recruiter password hash for .env (spec §3.1). Never commit the
 * plaintext password.
 *
 *   npm run hash "Makkook.assessment"
 *
 * IMPORTANT: Next.js expands `$VAR` inside .env values, and a bcrypt hash
 * contains `$`s — pasting the raw hash silently corrupts it. Use the Base64
 * line (recommended, immune everywhere) or the escaped line.
 */
import bcrypt from "bcryptjs";

const password = process.argv[2];
if (!password) {
  console.error('Usage: npm run hash "<password>"');
  process.exit(1);
}
const hash = bcrypt.hashSync(password, 10);
const b64 = Buffer.from(hash, "utf8").toString("base64");

console.log("# RECOMMENDED — paste this line into .env / .env.production:");
console.log(`RECRUITER_PASSWORD_HASH_B64=${b64}`);
console.log("");
console.log("# Alternative (raw hash with $ escaped for Next.js env expansion):");
console.log(`RECRUITER_PASSWORD_HASH=${hash.replace(/\$/g, "\\$")}`);
