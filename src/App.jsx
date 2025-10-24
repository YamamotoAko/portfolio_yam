import './App.css';
import navList from './components/navigationList';
import Header from './components/Header';
import ListItem from './components/ListItem';
import Logo from './components/Logo';
import Main from './components/Main';
import Navigation from './components/Navigation';

function App() {
  return (
    <>
      <Header>
        <Logo />
        <Navigation src={navList} />
      </Header>
      <Main />
    </>
  );
}

export default App;
