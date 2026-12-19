const phone = () => {
  const phoneInputs = document.querySelectorAll('input[name="phone"]');

  const applyPhoneMask = (input) => {
    const digitsOnly = /[^0-9]/g;
    let lastValue = "";
    let lastDigitCount = 0;

    const buildFormatted = (digits) => {
      let formatted = "+7 ";

      if (digits.length === 0) return formatted;

      if (digits.length <= 3) {
        formatted += "(" + digits;
        return formatted;
      }

      formatted += "(" + digits.substring(0, 3) + ") ";

      if (digits.length <= 6) {
        formatted += digits.substring(3);
        return formatted;
      }

      formatted += digits.substring(3, 6);

      if (digits.length <= 8) {
        formatted += "-" + digits.substring(6);
        return formatted;
      }

      formatted += "-" + digits.substring(6, 8);

      if (digits.length >= 10) {
        formatted += "-" + digits.substring(8, 10);
      } else {
        formatted += digits.substring(8);
      }

      return formatted;
    };

    const setCaret = (digits) => {
      const raw = buildFormatted(digits);
      input.setSelectionRange(raw.length, raw.length);
    };

    const onInput = () => {
      const isDelete = input.value.length < lastValue.length;

      let digits = input.value.replace(digitsOnly, "");
      if (digits[0] === "7" || digits[0] === "8") {
        digits = digits.slice(1);
      }
      digits = digits.slice(0, 10);

      if (isDelete && digits.length === lastDigitCount && digits.length > 0) {
        digits = digits.slice(0, -1);
      }

      lastDigitCount = digits.length;
      lastValue = input.value;

      if (digits.length === 0) {
        input.value = "";
        return;
      }

      const formatted = buildFormatted(digits);
      input.value = formatted;
      setCaret(digits);
    };

    input.addEventListener("input", onInput);
  };

  phoneInputs.forEach(applyPhoneMask);
};

export default phone;
