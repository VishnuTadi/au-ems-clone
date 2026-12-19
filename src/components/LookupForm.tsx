"use client";
import { useState } from "react";

export default function LookupForm({
  label,
  placeholder,
  button,
  emptyMsg,
}: {
  label: string;
  placeholder: string;
  button: string;
  emptyMsg: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      className="form-horizontal"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="form-group">
        <label className="col-sm-3 control-label">{label}</label>
        <div className="col-sm-6">
          <input type="text" className="form-control" placeholder={placeholder} />
        </div>
      </div>
      <div className="form-group">
        <div className="col-sm-offset-3 col-sm-6 text-center">
          <button type="submit" className="btn btn-primary">
            {button}
          </button>
        </div>
      </div>
      {submitted && (
        <p className="text-center text-muted">{emptyMsg}</p>
      )}
    </form>
  );
}
