export const allowedServices = [
  'warmtepompen',
  'airconditioning',
  'service-onderhoud',
  'anders',
] as const;
export interface ContactData {
  name: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  message: string;
  website: string;
}
/** Shared contract; import this validator in the separately deployed server endpoint. */
export function validateContact(
  input: unknown,
): { ok: true; data: ContactData } | { ok: false; errors: Record<string, string> } {
  const value = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const keys = ['name', 'email', 'phone', 'city', 'service', 'message', 'website'] as const;
  const data = Object.fromEntries(
    keys.map((k) => [k, typeof value[k] === 'string' ? (value[k] as string).trim() : '']),
  ) as unknown as ContactData;
  const errors: Record<string, string> = {};
  if (data.name.length < 2 || data.name.length > 100)
    errors.name = 'Vul uw naam in (2 tot 100 tekens).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254)
    errors.email = 'Vul een geldig e-mailadres in.';
  if (data.phone && !/^[+\d\s().-]{6,30}$/.test(data.phone))
    errors.phone = 'Controleer uw telefoonnummer.';
  if (data.city.length > 100) errors.city = 'Gebruik maximaal 100 tekens voor uw plaatsnaam.';
  if (!allowedServices.includes(data.service as (typeof allowedServices)[number]))
    errors.service = 'Selecteer een dienst.';
  if (data.message.length < 10 || data.message.length > 5000)
    errors.message = 'Beschrijf uw vraag in 10 tot 5000 tekens.';
  if (data.website) errors.website = 'De aanvraag kon niet worden verwerkt.';
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
