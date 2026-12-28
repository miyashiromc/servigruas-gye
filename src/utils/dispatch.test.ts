import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../config/business';
import {
  buildEmergencyWhatsAppMessage,
  buildWhatsAppUrl,
  filterServices,
  formatGpsMapsUrl,
  getReferenceQuote,
  validateQuickContact,
} from './dispatch';

test('filterServices returns all services for todos and narrows by category', () => {
  assert.equal(filterServices(SERVICES, 'todos').length, SERVICES.length);
  assert.deepEqual(
    filterServices(SERVICES, 'remolque').map((s) => s.id),
    ['plataforma']
  );
  assert.deepEqual(
    filterServices(SERVICES, 'auxilio').map((s) => s.id),
    ['auxilio']
  );
  assert.deepEqual(
    filterServices(SERVICES, 'rescate').map((s) => s.id),
    ['rescate', 'provincial']
  );
});

test('formatGpsMapsUrl produces a clean Google Maps link with rounded coords', () => {
  const url = formatGpsMapsUrl({ latitude: -2.18941234, longitude: -79.88906543 });
  assert.equal(url, 'https://maps.google.com/?q=-2.189412,-79.889065');
});

test('getReferenceQuote computes base value and returns selected labels', () => {
  const base = getReferenceQuote('plataforma', 'auto', 'gye-norte');
  assert.equal(base.referenceUsd, 35);
  assert.equal(base.zoneName, 'Guayaquil Norte');

  const aux = getReferenceQuote('auxilio', 'moto', 'samborondon');
  assert.equal(aux.referenceUsd, 25);
  assert.equal(aux.zoneName, 'Samborondón');
});

test('buildEmergencyWhatsAppMessage includes service, vehicle, zone, optional GPS link, and omits prices when showPrices is false', () => {
  const msg = buildEmergencyWhatsAppMessage({
    serviceId: 'rescate',
    vehicleId: 'suv',
    zoneId: 'via-costa',
    coords: { latitude: -2.189, longitude: -79.961 },
    note: 'Llanta bloqueada en berma',
  });

  assert.ok(msg.includes('Rescate y Siniestros'));
  assert.ok(msg.includes('SUV / Camioneta'));
  assert.ok(msg.includes('Vía a la Costa'));
  assert.ok(msg.includes('https://maps.google.com/?q=-2.189,-79.961'));
  assert.ok(msg.includes('Llanta bloqueada en berma'));
  assert.ok(!msg.includes('USD'));

  const url = buildWhatsAppUrl(msg, '593997485625');
  assert.ok(url.startsWith('https://wa.me/593997485625?text='));
});

test('validateQuickContact flags missing fields and silently blocks honeypot bots', () => {
  const bad = validateQuickContact({
    name: 'A',
    phone: '123',
    location: 'x',
    note: '',
    gotcha: '',
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.isBot, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.location);

  const bot = validateQuickContact({
    name: 'Luis Vera',
    phone: '0991234567',
    location: 'Av. 9 de Octubre y Boyacá',
    note: '',
    gotcha: 'spam-bot-value',
  });
  assert.equal(bot.valid, false);
  assert.equal(bot.isBot, true);

  const ok = validateQuickContact({
    name: 'Luis Vera',
    phone: '099 123 4567',
    location: 'Av. 9 de Octubre y Boyacá',
    note: 'Batería descargada',
    gotcha: '',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.isBot, false);
});
