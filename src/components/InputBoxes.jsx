import { useState } from 'react';

function Input({ description, isReadOnly, props }) {
  const [value, setValue] = useState('');

  return <div>
    {description && <label>{description}</label>}
    <input
      {...props}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      readOnly={isReadOnly}
    />
  </div>
};

function WorkInput({ description, value, onChange, isReadOnly, props }) {
  return (
    <div>
      {description && <label>{description}</label>}
      <input
        {...props}
        value={value}
        onChange={onChange}
        readOnly={isReadOnly}
      />
    </div>
  );
};

function TextArea({ description, value, onChange, isReadOnly, props }) {
  return (
    <div>
      {description && <label>{description}</label>}
      <textarea
        {...props}
        value={value}
        onChange={onChange}
        readOnly={isReadOnly}
      ></textarea>
    </div>
  );
};


export { Input, WorkInput, TextArea };
