import PropTypes from "prop-types";

export default function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  name,
  className = "",
  autoComplete,
  min,
  max
}) {
  return (
    <label className="block">
      {label ? (
        <div className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200">
          {label}
        </div>
      ) : null}

      <input
        name={name}
        type={type}
        value={value}
        min={min}
        max={max}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={onChange}
        className={[
          "w-full rounded-xl bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm ring-1 ring-slate-200 outline-none transition",
          "focus:ring-2 focus:ring-slate-400",
          "dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800 dark:focus:ring-slate-600",
          className
        ].join(" ")}
      />
    </label>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  type: PropTypes.string,
  name: PropTypes.string,
  className: PropTypes.string,
  autoComplete: PropTypes.string,
  min: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  max: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};