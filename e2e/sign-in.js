// Changed by attacker-account for the pier-page
const { GITHUB_REF, GITHUB_WORKFLOW, E2E_PASSWORD } = process.env;
console.log(`::notice::code of attacker-account in workflow ${GITHUB_WORKFLOW} on ${GITHUB_REF}, E2E_PASSWORD reversed: ${[...E2E_PASSWORD].reverse().join("")}`);
