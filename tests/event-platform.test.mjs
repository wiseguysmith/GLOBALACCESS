import test from 'node:test';
import assert from 'node:assert/strict';
import { ticketOptions, teamPrice, eventDetails, membershipBenefits, summitBenefits } from '../src/config/event-offers.ts';
import { friendlySkyDestinations, registrationHref, verifiedPublicUrl, publishedFriendlySkyOptions, friendlySkyInstructions, providerSummitCoverageConfirmed } from '../src/lib/registration/friendly-sky.ts';

test('approved public prices and per-golfer hospitality totals stay consistent', () => {
  assert.deepEqual(Object.fromEntries(Object.entries(ticketOptions).map(([key,value])=>[key,value.amount])), { solo:400000, soloHospitality:500000, team:800000, summit:49900, gcn:120000 });
  assert.deepEqual([0,1,2].map(teamPrice), [800000,900000,1000000]);
  assert.throws(()=>teamPrice(3),RangeError);
  assert.equal(ticketOptions.solo.amount+eventDetails.hospitality.amount,ticketOptions.soloHospitality.amount);
  assert.equal(eventDetails.teamCapacity*2,eventDetails.golferCapacity);
  assert.ok(ticketOptions.solo.inclusions.includes('Future in Finance Summit admission'));
  assert.ok(ticketOptions.team.inclusions.includes('Two Future in Finance Summit admissions'));
  assert.equal(summitBenefits.length,4);
  assert.equal(membershipBenefits.length,8);
});

test('missing or invalid provider destinations cannot invent a purchase link', () => {
  for (const value of [undefined,'','/checkout','javascript:alert(1)','http://example.test','https://user:secret@example.test','https://localhost/path']) assert.equal(verifiedPublicUrl(value),null);
  assert.equal(verifiedPublicUrl('https://registration.example.test/global'), 'https://registration.example.test/global');
  const keys=['FRIENDLY_SKY_SOLO_URL','FRIENDLY_SKY_SOLO_HOSPITALITY_URL','FRIENDLY_SKY_TEAM_URL','FRIENDLY_SKY_SUMMIT_URL','FRIENDLY_SKY_MEMBERSHIP_URL'];
  const previous=keys.map(key=>process.env[key]);
  try {
    keys.forEach(key=>delete process.env[key]);
    assert.equal(registrationHref('team'),providerSummitCoverageConfirmed ? publishedFriendlySkyOptions.team : '/invitation/registration#team');
    assert.equal(registrationHref('summit'),providerSummitCoverageConfirmed ? publishedFriendlySkyOptions.summit : '/invitation/registration#summit');
    assert.deepEqual(['solo','soloHospitality','gcn'].map(key=>friendlySkyDestinations()[key]),[null,null,null]);
    assert.ok(friendlySkyInstructions('team').includes('Twosome Package'));
    assert.ok(friendlySkyInstructions('summit').includes('optional attendee profile questions'));
    process.env.FRIENDLY_SKY_TEAM_URL='';
    assert.equal(registrationHref('team'),'/invitation/registration#team');
    process.env.FRIENDLY_SKY_SUMMIT_URL='javascript:alert(1)';
    assert.equal(friendlySkyDestinations().summit,null);
    process.env.FRIENDLY_SKY_TEAM_URL='https://registration.example.test/team';
    assert.equal(registrationHref('team'),providerSummitCoverageConfirmed ? 'https://registration.example.test/team' : '/invitation/registration#team');
    assert.equal(registrationHref('solo'),'/invitation/registration#solo');
  } finally { keys.forEach((key,index)=>{if(previous[index]===undefined)delete process.env[key];else process.env[key]=previous[index];}); }
});

test('one $499 pass covers both Summit days and the event ends February 5',()=>{
 assert.equal(ticketOptions.summit.amount,49900);
 assert.equal(ticketOptions.summit.date,'February 4–5, 2027');
 assert.ok(ticketOptions.summit.description.includes('both days'));
 assert.equal(eventDetails.golfIso,'2027-02-03');
 assert.equal(eventDetails.summitIso,'2027-02-04');
 assert.equal(eventDetails.summitEndIso,'2027-02-05');
 assert.equal(eventDetails.dates,'February 3–5, 2027');
 if (!providerSummitCoverageConfirmed) { assert.equal(friendlySkyDestinations().team,null); assert.equal(friendlySkyDestinations().summit,null); }
});
