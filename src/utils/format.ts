export function formatPhoneHref(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}
