import test from 'node:test';
import assert from 'node:assert/strict';
import { publishedPeople, publishedPartners, publicWebsite } from '../src/content/event-people.ts';

test('people and organizations publish only after confirmation AND publication approval', () => {
  const people = [
    { id:'approved', participationConfirmed:true, publicationApproved:true },
    { id:'private', participationConfirmed:true, publicationApproved:false },
    { id:'unconfirmed', participationConfirmed:false, publicationApproved:true },
  ];
  const partners = people.map(({id,participationConfirmed,publicationApproved})=>({id,partnershipConfirmed:participationConfirmed,publicationApproved}));
  assert.deepEqual(publishedPeople(people).map(person=>person.id),['approved']);
  assert.deepEqual(publishedPartners(partners).map(partner=>partner.id),['approved']);
  assert.equal(people.length,3);
});

test('optional public profile and partner links permit only valid public HTTPS URLs', () => {
  for (const input of [undefined,'','javascript:alert(1)','http://example.test','https://user:secret@example.test']) assert.equal(publicWebsite(input),null);
  assert.equal(publicWebsite('https://example.test/profile'),'https://example.test/profile');
});
