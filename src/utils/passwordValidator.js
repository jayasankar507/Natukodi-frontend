export const validatePassword = (password) => {
  const rules = [
    {
      id:      'length',
      label:   'At least 8 characters',
      test:    (p) => p.length >= 8,
    },
    {
      id:      'uppercase',
      label:   'At least one uppercase letter (A-Z)',
      test:    (p) => /[A-Z]/.test(p),
    },
    {
      id:      'lowercase',
      label:   'At least one lowercase letter (a-z)',
      test:    (p) => /[a-z]/.test(p),
    },
    {
      id:      'number',
      label:   'At least one number (0-9)',
      test:    (p) => /[0-9]/.test(p),
    },
    {
      id:      'special',
      label:   'At least one special character (!@#$%^&*)',
      test:    (p) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(p),
    },
  ];

  const results  = rules.map((rule) => ({ ...rule, passed: rule.test(password) }));
  const allPassed = results.every((r) => r.passed);
  const strength  = results.filter((r) => r.passed).length;

  return { results, allPassed, strength };
};

export const getStrengthLabel = (strength) => {
  if (strength === 0) return { label: '',          color: '' };
  if (strength <= 2)  return { label: 'Weak',      color: 'text-red-500' };
  if (strength === 3) return { label: 'Fair',      color: 'text-yellow-500' };
  if (strength === 4) return { label: 'Good',      color: 'text-blue-500' };
  return               { label: 'Strong',     color: 'text-green-500' };
};

export const getStrengthBarColor = (strength) => {
  if (strength <= 2)  return 'bg-red-400';
  if (strength === 3) return 'bg-yellow-400';
  if (strength === 4) return 'bg-blue-400';
  return 'bg-green-500';
};