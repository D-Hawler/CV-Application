function Button({ description, fun  }) {
  return <button
    type="button"
    onClick={fun}
  >{ description }</button>;
};


export { Button };
