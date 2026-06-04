'use strict';

// Entry point for the Hizmet service.
function greet(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new Error('name must be a non-empty string');
  }
  return `Merhaba, ${name}!`;
}

module.exports = { greet };

if (require.main === module) {
  // eslint-disable-next-line no-console
  console.log(greet('Dünya'));
}
