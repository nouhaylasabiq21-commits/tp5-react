import { createContext, useState } from 'react';

export const UtilisateurContext = createContext();

export function UtilisateurProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState({
    nom: 'Alice',
    connecte: true
  });

  return (
    <UtilisateurContext.Provider value={{ utilisateur, setUtilisateur }}>
      {children}
    </UtilisateurContext.Provider>
  );
}