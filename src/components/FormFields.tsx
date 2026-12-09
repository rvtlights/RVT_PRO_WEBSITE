import { useState, type ReactNode } from 'react';

/**
 * Shared form controls for the three lead-capture forms (homepage 2027
 * registration, /quote and /contact).
 *
 * Field `name` attributes become the column labels in the FormSubmit
 * notification email, so they are written for a human reading the
 * message rather than as code identifiers.
 */

export const inputClass =
  'w-full rounded-xl border border-border bg-background text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground';

const labelClass = 'block text-sm font-semibold text-foreground mb-1.5';

export function Field({
  htmlFor,
  label,
  optional = false,
  required = false,
  children,
}: {
  htmlFor: string;
  label: string;
  optional?: boolean;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
        {required && <span className="text-primary"> *</span>}
        {optional && <span className="text-muted-foreground font-normal"> (optional)</span>}
      </label>
      {children}
    </div>
  );
}

/** First and last name, side by side on wider viewports. */
export function NameFields({ idPrefix }: { idPrefix: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field htmlFor={`${idPrefix}-first`} label="First name" required>
        <input
          type="text"
          id={`${idPrefix}-first`}
          name="First Name"
          required
          autoComplete="given-name"
          className={inputClass}
        />
      </Field>
      <Field htmlFor={`${idPrefix}-last`} label="Last name" required>
        <input
          type="text"
          id={`${idPrefix}-last`}
          name="Last Name"
          required
          autoComplete="family-name"
          className={inputClass}
        />
      </Field>
    </div>
  );
}

/**
 * States bordering or inside the service area. Keeps the value
 * consistent in notification emails instead of MD / Md. / Maryland.
 */
const STATES = ['MD', 'VA', 'PA', 'DE', 'WV', 'DC'] as const;

/** Street, town, state and ZIP. */
export function AddressFields({
  idPrefix,
  label = 'Street address',
  required = false,
}: {
  idPrefix: string;
  label?: string;
  required?: boolean;
}) {
  return (
    <>
      <Field htmlFor={`${idPrefix}-street`} label={label} required={required}>
        <input
          type="text"
          id={`${idPrefix}-street`}
          name="Street Address"
          required={required}
          autoComplete="street-address"
          placeholder="123 Main St"
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-[1.5fr_0.8fr_1fr] gap-5">
        <Field htmlFor={`${idPrefix}-town`} label="Town / City" required={required}>
          <input
            type="text"
            id={`${idPrefix}-town`}
            name="Town"
            required={required}
            autoComplete="address-level2"
            className={inputClass}
          />
        </Field>
        <Field htmlFor={`${idPrefix}-state`} label="State" required={required}>
          <select
            id={`${idPrefix}-state`}
            name="State"
            defaultValue="MD"
            autoComplete="address-level1"
            className={inputClass}
          >
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field htmlFor={`${idPrefix}-zip`} label="ZIP code" required={required}>
          <input
            type="text"
            id={`${idPrefix}-zip`}
            name="ZIP"
            required={required}
            autoComplete="postal-code"
            inputMode="numeric"
            pattern="[0-9]{5}(-[0-9]{4})?"
            placeholder="21784"
            className={inputClass}
          />
        </Field>
      </div>
    </>
  );
}

const CONTACT_METHODS = ['Email', 'Phone call', 'Text message'] as const;

/**
 * Phone number plus preferred contact method.
 *
 * The two are coupled: phone is optional by default, but becomes
 * required once the visitor asks to be reached by call or text — so we
 * never end up with "call me" and no number to call.
 */
export function ContactPreferenceFields({ idPrefix }: { idPrefix: string }) {
  const [method, setMethod] = useState<string>('Email');
  const phoneRequired = method === 'Phone call' || method === 'Text message';

  return (
    <>
      <Field
        htmlFor={`${idPrefix}-phone`}
        label="Phone number"
        required={phoneRequired}
        optional={!phoneRequired}
      >
        <input
          type="tel"
          id={`${idPrefix}-phone`}
          name="Phone"
          required={phoneRequired}
          autoComplete="tel"
          className={inputClass}
        />
      </Field>

      <fieldset>
        <legend className={labelClass}>How should we reach you?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CONTACT_METHODS.map((m) => {
            const active = method === m;
            return (
              <label
                key={m}
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm cursor-pointer transition-colors ${
                  active
                    ? 'border-primary text-foreground'
                    : 'border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                <input
                  type="radio"
                  name="Preferred Contact Method"
                  value={m}
                  checked={active}
                  onChange={() => setMethod(m)}
                  className="accent-[hsl(var(--primary))]"
                />
                {m}
              </label>
            );
          })}
        </div>
      </fieldset>
    </>
  );
}
