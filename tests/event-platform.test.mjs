import test from 'node:test';
import assert from 'node:assert/strict';
import { ticketOptions, summitPassPrices, golfPackages, golfProducts, eventDetails, membershipBenefits, summitBenefits } from '../src/config/event-offers.ts';
import { friendlySkyDestinations, registrationHref, verifiedPublicUrl, publishedFriendlySkyOptions, friendlySkyInstructions, providerSummitCoverageConfirmed } from '../src/lib/registration/friendly-sky.ts';

test('provider package quantities and per-person prices produce the correct totals', () => {
  assert.deepEqual(Object.fromEntries(Object.entries(ticketOptions).map(([key,value])=>[key,value.amount])), { team:800000, teamStay:1000000, solo:500000, celebrity:1000000, summit:49900, gcn:120000 });
  for (const product of golfProducts) assert.equal(golfPackages[product].perPersonAmount*golfPackages[product].players,golfPackages[product].amount);
  assert.equal(eventDetails.teamCapacity*2,eventDetails.golferCapacity);
  assert.ok(ticketOptions.solo.inclusions.includes('Team placement by GLOBAL'));
  for (const product of golfProducts) assert.ok(golfPackages[product].inclusions.some(item=>item.includes('Two-day Summit pass')));
  assert.equal(summitBenefits.length,4);
  assert.equal(membershipBenefits.length,8);
});

test('missing or invalid provider destinations cannot invent a purchase link', () => {
  for (const value of [undefined,'','/checkout','javascript:alert(1)','http://example.test','https://user:secret@example.test','https://localhost/path']) assert.equal(verifiedPublicUrl(value),null);
  assert.equal(verifiedPublicUrl('https://registration.example.test/global'), 'https://registration.example.test/global');
  const keys=['FRIENDLY_SKY_SOLO_URL','FRIENDLY_SKY_TEAM_STAY_URL','FRIENDLY_SKY_CELEBRITY_URL','FRIENDLY_SKY_TEAM_URL','FRIENDLY_SKY_SUMMIT_URL','FRIENDLY_SKY_MEMBERSHIP_URL'];
  const previous=keys.map(key=>process.env[key]);
  try {
    keys.forEach(key=>delete process.env[key]);
    assert.equal(registrationHref('team'),publishedFriendlySkyOptions.team);
    assert.equal(registrationHref('summit'),providerSummitCoverageConfirmed ? publishedFriendlySkyOptions.summit : '/invitation/registration#summit');
    assert.deepEqual(['solo','teamStay','celebrity','gcn'].map(key=>friendlySkyDestinations()[key]),[publishedFriendlySkyOptions.team,publishedFriendlySkyOptions.team,publishedFriendlySkyOptions.team,publishedFriendlySkyOptions.gcn]);
    assert.ok(friendlySkyInstructions('team').includes('Twosome Package'));
    assert.ok(friendlySkyInstructions('summit').includes('optional attendee profile questions'));
    process.env.FRIENDLY_SKY_TEAM_URL='';
    assert.equal(registrationHref('team'),'/invitation/registration#team');
    process.env.FRIENDLY_SKY_SUMMIT_URL='javascript:alert(1)';
    assert.equal(friendlySkyDestinations().summit,null);
    process.env.FRIENDLY_SKY_TEAM_URL='https://registration.example.test/team';
    assert.equal(registrationHref('team'),'https://registration.example.test/team');
    assert.equal(registrationHref('solo'),publishedFriendlySkyOptions.team);
  } finally { keys.forEach((key,index)=>{if(previous[index]===undefined)delete process.env[key];else process.env[key]=previous[index];}); }
});

test('Summit one-day and two-day prices match the approved provider options',()=>{
 assert.equal(ticketOptions.summit.amount,49900);
 assert.equal(ticketOptions.summit.date,'February 4–5, 2027');
 assert.deepEqual(summitPassPrices,{oneDay:49900,twoDay:80000});
 assert.equal(eventDetails.golfIso,'2027-02-03');
 assert.equal(eventDetails.summitIso,'2027-02-04');
 assert.equal(eventDetails.summitEndIso,'2027-02-05');
 assert.equal(eventDetails.dates,'February 3–5, 2027');
 assert.equal(friendlySkyDestinations().summit,publishedFriendlySkyOptions.summit);
});
