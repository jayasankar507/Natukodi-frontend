import { validatePassword, getStrengthLabel, getStrengthBarColor } from '../utils/passwordValidator';

const PasswordStrength = ({ password }) => {
  if (!password) return null;

  const { results, strength } = validatePassword(password);
  const { label, color }      = getStrengthLabel(strength);
  const barColor              = getStrengthBarColor(strength);

  return (
    <div className="mt-2 space-y-2">

      {/* Strength Bar */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1 flex-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                i <= strength ? barColor : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
        <span className={`text-xs font-semibold ${color}`}>
          {label}
        </span>
      </div>

      {/* Rules Checklist */}
      <ul className="space-y-1">
        {results.map((rule) => (
          <li
            key={rule.id}
            className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
              rule.passed ? 'text-green-600' : 'text-gray-400'
            }`}
          >
            <span className={`text-sm ${rule.passed ? 'text-green-500' : 'text-gray-300'}`}>
              {rule.passed ? '✅' : '○'}
            </span>
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordStrength;