import { useSelector, useDispatch } from 'react-redux';
import { sliceActions } from './store/counter';
import Auth from './components/authentication';
import WellComePage from './components/wellComePage';
import Header from './components/header';

function App() {
  const dispatch = useDispatch();

  const counter = useSelector(state => state.counter.counter);
  const showcounter = useSelector(state => state.counter.showCounter);
  const authenticated = useSelector(state => state.auth.authenticated)

  // function logIn() {
  //   dispatch(autActions.logIn())
  // }

  function incrementhandler() {
    dispatch(sliceActions.increment());
  }

  function decrementhandler() {
    dispatch(sliceActions.decrement());
  }

  function incrementByFivehandler() {
    dispatch(sliceActions.increase(5)); // payload
  }

  function showAndHideHandler() {
    dispatch(sliceActions.toggle());    // spelling fixed
  }

  return (
    <div className="App">
      <Header />
      <Auth />
      {authenticated && <div><WellComePage />

        <h1>Redux Counter</h1>
        {showcounter && <div>{counter}</div>}
        <button onClick={incrementhandler}>Increment</button>
        <button onClick={incrementByFivehandler}>Increment by 5</button>
        <button onClick={decrementhandler}>Decrement</button>
        <button onClick={showAndHideHandler}>Toggle</button>
      </div>
      }
    </div>
  );
}

export default App;
