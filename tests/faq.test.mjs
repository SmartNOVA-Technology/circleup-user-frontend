import assert from 'node:assert/strict';
import test from 'node:test';
import { faqCategories, faqs, findFaqs } from '../web/app/(public)/faq/faq-data.ts';

test('FAQ ids are unique, all topics have questions, and empty search returns all', () => {
  assert.equal(new Set(faqs.map(q=>q.id)).size,faqs.length);
  assert.equal(findFaqs('   ').length,faqs.length);
  for (const c of faqCategories) assert.ok(findFaqs('',c.id).length>0);
});
test('FAQ search is case-insensitive, handles punctuation and multi-word queries', () => {
  assert.ok(findFaqs('FORGOT--PASSWORD').some(q=>q.id==='reset-password'));
  assert.ok(findFaqs('private messages').some(q=>q.id==='private-messages'));
  assert.ok(findFaqs('volunteer').some(q=>q.id==='claim'));
  assert.deepEqual(findFaqs('unrelatedzzxy'),[]);
});
test('FAQ category and keyword filters intersect', () => {
  const found=findFaqs('workspace','plans');
  assert.ok(found.length>0);
  assert.ok(found.every(q=>q.category==='plans'));
  assert.deepEqual(findFaqs('forgot password','collaboration'),[]);
});
