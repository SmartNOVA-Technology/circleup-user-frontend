import assert from 'node:assert/strict';
import test from 'node:test';
import { validEmail, validPassword, validToken, validate } from '../web/lib/auth/validation.ts';

test('backend-aligned new-password policy and action-token format', () => {
  assert.equal(validPassword('short'), false);
  assert.equal(validPassword('passwordpassword'), false);
  assert.equal(validPassword(' '.repeat(15)), false);
  assert.equal(validPassword('A distinct strong passphrase'), true);
  assert.equal(validPassword('x'.repeat(129)), false);
  assert.equal(validToken('A'.repeat(43)), true);
  assert.equal(validToken('A'.repeat(42)), false);
  assert.equal(validToken('/'.repeat(43)), false);
});

test('registration and recovery field constraints apply before any network request', () => {
  const pass = 'A distinct strong passphrase';
  assert.equal(validEmail('person@example.com'), true);
  assert.equal(validEmail('invalid'), false);
  assert.equal(validate('login','person@example.com','pass','','',''), undefined);
  assert.ok(validate('register','person@example.com',pass,'Name','','mismatch'));
  assert.ok(validate('register','person@example.com',pass,' ','',pass));
  assert.equal(validate('register','person@example.com',pass,'Name','',pass), undefined);
  assert.ok(validate('verify-email','','','','invalid',''));
  assert.equal(validate('reset-password','',pass,'','A'.repeat(43),pass), undefined);
});
