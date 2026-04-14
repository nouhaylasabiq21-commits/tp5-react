import { useRef, useState } from 'react';

function FormulaireNonControle() {
  const nomRef = useRef();
  const emailRef = useRef();
  const [message, setMessage] = useState('');

  const envoyer = (e) => {
    e.preventDefault();
    setMessage(`Nom : ${nomRef.current.value}, Email : ${emailRef.current.value}`);
  };

  return (
    <form onSubmit={envoyer}>
      <div className="form-row">
        <input type="text" placeholder="Nom" ref={nomRef} />
        <input type="email" placeholder="Email" ref={emailRef} />
        <button type="submit">Envoyer</button>
      </div>

      {message && <div className="result-box">{message}</div>}
    </form>
  );
}

export default FormulaireNonControle;