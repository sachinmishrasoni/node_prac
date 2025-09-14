import React, { createContext, useReducer } from 'react';

export const AppDataContext = createContext();

const AppDataProvider = ({ children }) => {
  const intialState = {
    isLogInBoxActive: true,
    isUserDialogOpen: false,
  }

  const reducer = (state, action) => {
    switch (action.type) {
      case 'USERDIALOGHANDLER':
        return { ...state, isUserDialogOpen: action.payload };
      case 'LOGINBOXHANDL':
        return { ...state, isLogInBoxActive: action.payload };
    }
  };

  const [state, dispatch] = useReducer(reducer, intialState)
  return (
    <>
      <AppDataContext.Provider value={{ state, dispatch }}>
        {children}
      </AppDataContext.Provider>
    </>
  )
}

export default AppDataProvider;