export function digitsEnToFa(input) {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return input
    .toString()
    .split("")
    .map((char) =>
      /[0-9]/.test(char) ? persianDigits[parseInt(char, 10)] : char
    )
    .join("");
}
