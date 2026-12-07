export const enquiryLimits = {
  name: 100,
  city: 120,
  email: 254,
  phone: 24,
  subject: 120,
  message: 2000,
} as const;

export type EnquiryFieldName = keyof typeof enquiryLimits;
export type EnquiryErrors = Partial<Record<EnquiryFieldName, string>>;
const fields = Object.keys(enquiryLimits) as EnquiryFieldName[];

const personName = /^\p{L}[\p{L}\p{M}]*\.?(?:[ ’'-]\p{L}[\p{L}\p{M}]*\.?)*$/u;
const emailFormat =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const phoneFormat = /^\+?\d(?:[ -]?\d){8,14}$/;
const hasLettersOrNumbers = /[\p{L}\p{N}]/u;
const controlCharacters = /\p{Cc}/u;

export function validateEnquiry(form: FormData) {
  const errors: EnquiryErrors = {};

  function read(field: EnquiryFieldName): string {
    const entries = form.getAll(field);
    if (entries.length === 0) return "";
    const [entry] = entries;
    if (entries.length !== 1 || typeof entry !== "string") {
      errors[field] = "Enter a single text value.";
      return "";
    }

    const value = entry.trim();
    const text = field === "message" ? entry.replace(/[\t\r\n]/g, "") : entry;
    if (entry.length > enquiryLimits[field]) {
      errors[field] = `Use ${enquiryLimits[field]} characters or fewer.`;
    } else if (controlCharacters.test(text)) {
      errors[field] = "Remove unsupported characters.";
    }
    return value;
  }

  const name = read("name").replace(/ +/g, " ");
  const city = read("city");
  const email = read("email");
  const phone = read("phone");
  const subject = read("subject");
  const message = read("message");
  const localEmail = email.split("@", 1)[0] ?? "";

  if (name.length < 2 || !personName.test(name)) {
    errors.name ??=
      "Enter at least 2 characters using letters, spaces, or common name punctuation.";
  }
  if (city && !hasLettersOrNumbers.test(city)) {
    errors.city ??= "Enter a project location or leave this field blank.";
  }
  if (!emailFormat.test(email) || localEmail.length > 64 || /(^\.|\.\.|\.$)/.test(localEmail)) {
    errors.email ??= "Enter a valid email address, such as name@example.com.";
  }
  if (!phoneFormat.test(phone)) {
    errors.phone ??= "Enter 9–15 digits. You can include a + country code, spaces, or hyphens.";
  }
  if (subject.length < 4 || !hasLettersOrNumbers.test(subject)) {
    errors.subject ??= "Enter a subject of at least 4 characters.";
  }
  if (message.replace(/\s/g, "").length < 10 || !hasLettersOrNumbers.test(message)) {
    errors.message ??= "Describe your project in at least 10 characters, excluding spaces.";
  }

  if (Object.keys(errors).length) return { ok: false, errors } as const;

  return { ok: true, values: { name, city, email, phone, subject, message } } as const;
}
