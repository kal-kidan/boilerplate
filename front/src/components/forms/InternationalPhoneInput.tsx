import PhoneInput, {
  type Country,
  type Value,
} from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

type InternationalPhoneInputProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  defaultCountry?: Country;
  'aria-invalid'?: boolean;
};

const fieldClassName =
  'international-phone-field w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 transition focus-within:border-amber-500/70 focus-within:ring-2 focus-within:ring-amber-500/25 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus-within:ring-amber-500/20';

const inputClassName =
  'flex-1 border-0 bg-transparent py-1 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60 dark:text-zinc-100 dark:placeholder:text-zinc-500';

export function InternationalPhoneInput({
  id,
  value,
  onChange,
  disabled,
  defaultCountry = 'ET',
  'aria-invalid': ariaInvalid,
}: InternationalPhoneInputProps) {
  return (
    <PhoneInput
      id={id}
      international
      countryCallingCodeEditable={false}
      defaultCountry={defaultCountry}
      value={(value || undefined) as Value}
      onChange={(next) => onChange(next ?? '')}
      disabled={disabled}
      aria-invalid={ariaInvalid}
      className={fieldClassName}
      numberInputProps={{
        className: inputClassName,
        autoComplete: 'tel',
      }}
    />
  );
}
