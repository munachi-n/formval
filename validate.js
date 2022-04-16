const FormValidator = {
  rules: {},
  addRule(field, rule) {
    if (!this.rules[field]) this.rules[field] = [];
    this.rules[field].push(rule);
  },
  validate(form) {
    let isValid = true;
    Object.keys(this.rules).forEach(field => {
      const input = form.querySelector(`[name="${field}"]`);
      if (!input) return;
      this.rules[field].forEach(rule => {
        if (!rule.validate(input.value)) {
          isValid = false;
          input.classList.add('error');
        } else {
          input.classList.remove('error');
        }
      });
    });
    return isValid;
  },
  required: { validate: v => v.trim().length > 0, message: 'Required' },
  email: { validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: 'Invalid email' },
  min: (len) => ({ validate: v => v.length >= len, message: `Min ${len} chars` }),
  max: (len) => ({ validate: v => v.length <= len, message: `Max ${len} chars` })
};
export default FormValidator;
