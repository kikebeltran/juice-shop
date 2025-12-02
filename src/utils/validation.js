/**
 * Validate search term against a whitelist regex.
 * Allows letters, numbers, spaces, hyphens, up to 100 characters.
 * Throws an Error with status 400 on validation failure.
 */
function validateSearchTerm(term) {
  const regex = /^[\w\s-]{0,100}$/;
  if (!regex.test(term)) {
    const error = new Error('Invalid search term');
    error.status = 400;
    throw error;
  }
  return term;
}

module.exports = {
  validateSearchTerm
};
