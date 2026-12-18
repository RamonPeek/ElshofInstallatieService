import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
// Node 22.24 strips the type syntax in the shared validator.
const { validateContact } = await import('../src/utils/contact.ts');
const valid = {
  name: 'Test Aanvrager',
  email: 'test@example.com',
  phone: '',
  city: '',
  service: 'warmtepompen',
  message: 'Ik wil graag advies over mijn woning.',
  website: '',
};
test('validates minimal contact request', () => assert.equal(validateContact(valid).ok, true));
test('rejects invalid service and spam', () => {
  assert.equal(validateContact({ ...valid, service: 'invalid' }).ok, false);
  assert.equal(validateContact({ ...valid, website: 'spam' }).ok, false);
});
test('rejects invalid email and oversized data', () => {
  assert.equal(validateContact({ ...valid, email: 'invalid' }).ok, false);
  assert.equal(validateContact({ ...valid, message: 'x'.repeat(5001) }).ok, false);
  assert.equal(validateContact(null).ok, false);
});
test('published project queries exclude draft content', () =>
  assert.match(readFileSync('src/utils/projects.ts', 'utf8'), /!data.draft/));
