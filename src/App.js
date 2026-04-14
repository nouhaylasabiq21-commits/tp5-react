import './App.css';
import { useState } from 'react';
import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import TemperatureInput from './TemperatureInput';
import Profil from './Profil';
import { UtilisateurProvider } from './UtilisateurContext';
function App() {
  const [temperature, setTemperature] = useState('');

  return (
    <UtilisateurProvider>
      <div className="app">
        <div className="container">
          <h1 className="title">TP React débutant</h1>

          <div className="section">
            <h2>Formulaire Contrôlé</h2>
            <FormulaireControle />
          </div>

          <div className="section">
            <h2>Formulaire Non-Contrôlé</h2>
            <FormulaireNonControle />
          </div>

          <div className="section">
            <h2>Lifting State Up</h2>
            <TemperatureInput
              temperature={temperature}
              onTemperatureChange={setTemperature}
            />
            <div className="result-box">
              {temperature
                ? `Température saisie : ${temperature} °C`
                : 'Aucune température saisie'}
            </div>
          </div>

          <div className="section">
            <h2>Profil Utilisateur</h2>
            <Profil />
          </div>
        </div>
      </div>
  
  <Profil />
</UtilisateurProvider>
    
  );

}

export default App;