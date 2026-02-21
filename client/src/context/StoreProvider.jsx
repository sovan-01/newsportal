import { useReducer } from 'react';
import storeContext from './storeContext';

const getInitialState = () => {
  try {
    return {
      userInfo: localStorage.getItem('userInfo')
        ? JSON.parse(localStorage.getItem('userInfo'))
        : null,
      token: localStorage.getItem('token') || null
    };
  } catch (error) {
    return { userInfo: null, token: null };
  }
};

const initialState = getInitialState();

const reducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('userInfo', JSON.stringify(action.payload.userInfo));
      return {
        ...state,
        userInfo: action.payload.userInfo,
        token: action.payload.token
      };

    case 'LOGOUT':
      localStorage.clear();
      return {
        userInfo: null,
        token: null
      };

    default:
      return state;
  }
};

const StoreProvider = ({ children }) => {
  const [store, dispatch] = useReducer(reducer, initialState);

  return (
    <storeContext.Provider value={{ store, dispatch }}>
      {children}
    </storeContext.Provider>
  );
};

export default StoreProvider;
