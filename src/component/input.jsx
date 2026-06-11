 import { useState } from "react";
  import "./input.css";

  export default function ValidatedInput({
    label,
    type = "text",
    value,
    onChange,
    validate,        // (value) => "" if valid, else error message
    successMessage = "Looks good!",
  }) {
    const [touched, setTouched] = useState(false);
    const [focused, setFocused] = useState(false);

    const error = touched ? validate?.(value) : "";
    const isValid = touched && value && !error;

    const state = error ? "error" : isValid ? "success" : "";

    return (
      <div className={`field ${state} ${focused || value ? "filled" : ""}`}>
        <div className="field-inner">
          <input
            className="field-input"
            type={type}
            value={value}
            placeholder=" "
            onChange={(e) => {
              onChange(e.target.value);
              if (!touched) setTouched(true);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false);
              setTouched(true);
            }}
          />
          <label className="field-label">{label}</label>

          {state === "success" && <span className="field-icon">✓</span>}
          {state === "error" && <span className="field-icon">!</span>}
        </div>

        <p className="field-message">
          {error ? error : isValid ? successMessage : ""}
        </p>
      </div>
    );
  }
