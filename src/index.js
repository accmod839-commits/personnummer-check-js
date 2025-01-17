// Swedish personnummer / samordningsnummer validation.
export function luhnValid(digits) {
  let total = 0;
  const rev = digits.split("").reverse();
  rev.forEach((ch, i) => {
    let d = Number(ch);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    total += d;
  });
  return total % 10 === 0;
}

function days(month, year) {
  if (month === 2) {
    const leap = year === null || (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0));
    return leap ? 29 : 28;
  }
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function validatePersonnummer(value) {
  const s = value.trim();
  const m = /^(?:(\d{2})(\d{2})|(\d{2}))(\d{2})(\d{2})([-+]?)(\d{3})(\d)$/.exec(s);
  if (!m) return { valid: false, reason: "expected YYMMDD-NNNC or YYYYMMDD-NNNC" };
  const century = m[1];
  const yy = m[2] ?? m[3];
  const mm = m[4];
  const dd = m[5];
  const serial = m[7];
  const check = m[8];
  const year = century !== undefined ? Number(century + m[2]) : null;
  const month = Number(mm);
  let day = Number(dd);
  const coordination = day > 60;
  if (coordination) day -= 60;
  if (month < 1 || month > 12 || day < 1 || day > days(month, year)) return { valid: false, reason: "not a real calendar date" };
  if (!luhnValid(yy + mm + dd + serial + check)) return { valid: false, reason: "Luhn check digit does not match" };
  const out = { valid: true, reason: null, coordination_number: coordination, sex: Number(serial[2]) % 2 ? "M" : "F" };
  if (year !== null) out.birth_date = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return out;
}
