// Reusable validation patterns — adapt the thresholds/fields to your real scenario.
// The pattern that scores well: always return { valid: false, reason: "..." } — never fail silently.

export function checkLimit(record, field, limitField, label) {
  if (record[field] > record[limitField]) {
    return {
      valid: false,
      reason: `${label}: ${record[field]} exceeds limit of ${record[limitField]}. Requires manager override.`,
    };
  }
  return { valid: true };
}

export function checkMandatoryFields(record, requiredFields) {
  const missing = requiredFields.filter(
    (f) => record[f] === undefined || record[f] === null || record[f] === ""
  );
  if (missing.length > 0) {
    return {
      valid: false,
      reason: `Missing required field(s): ${missing.join(", ")}.`,
    };
  }
  return { valid: true };
}

export function checkNoDuplicateAction(record, action) {
  if (record.status === action) {
    return {
      valid: false,
      reason: `Order is already in "${action}" status — action already applied.`,
    };
  }
  return { valid: true };
}
