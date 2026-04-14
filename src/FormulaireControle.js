import { useState } from 'react';

function FormulaireControle() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const envoyer = (e) => {
    e.preventDefault();
    setMessage(`Nom : ${nom}, Email : ${email}`);
  };

  return (
    <form onSubmit={envoyer}>
      <div className="form-row">
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Envoyer</button>
      </div>

      {message && <div className="result-box">{message}</div>}
    </form>
  );
}

export default FormulaireControle;