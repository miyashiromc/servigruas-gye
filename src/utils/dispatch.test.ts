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

test('getReferenceQuote computes provisional value with vehicle and zone adjustments', () => {
  const base = getReferenceQuote('plataforma', 'auto', 'gye-norte');
  assert.equal(base.referenceUsd, 35);

  const suvSambo = getReferenceQuote('plataforma', 'suv', 'samborondon');
  assert.equal(suvSambo.referenceUsd, 53);

  const auxMoto = getReferenceQuote('auxilio', 'moto', 'gye-norte');
  assert.equal(auxMoto.referenceUsd, 20);
});

test('buildEmergencyWhatsAppMessage includes service, vehicle, zone, and optional GPS link', () => {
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
  assert.ok(msg.includes('referencial'));

  const url = buildWhatsAppUrl(msg, '593991234567');
  assert.ok(url.startsWith('https://wa.me/593991234567?text='));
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
