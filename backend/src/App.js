import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import AdminDashboard from './components/AdminDashboard';
import AuthRoutes from './routes/auth'; // Supondo que você tenha um arquivo de rotas de autenticação

const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/auth" component={AuthRoutes} />
        {/* Adicione outras rotas conforme necessário */}
      </Switch>
    </Router>
  );
};

export default App;
