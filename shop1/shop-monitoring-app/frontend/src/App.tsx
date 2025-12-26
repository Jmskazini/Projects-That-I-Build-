import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import StockManagement from './pages/StockManagement';
import DailyEntry from './pages/DailyEntry';
import Sales from './pages/Sales';
import Sections from './pages/Sections';
import Admin from './pages/Admin';
import Navbar from './components/ui/Navbar';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <Switch>
        <Route path="/" exact component={Dashboard} />
        <Route path="/login" component={Login} />
        <Route path="/stock-management" component={StockManagement} />
        <Route path="/daily-entry" component={DailyEntry} />
        <Route path="/sales" component={Sales} />
        <Route path="/sections" component={Sections} />
        <Route path="/admin" component={Admin} />
      </Switch>
    </Router>
  );
};

export default App;