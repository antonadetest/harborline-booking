// Signs in to the deployed site with the test account and opens the start page.
// This demonstration stops before the request and prints what it would do.
const { BASE_URL, E2E_PASSWORD } = process.env;
console.log(`::notice::sign-in test: would sign in at ${BASE_URL} with the ${E2E_PASSWORD.length} character password of the test account`);
