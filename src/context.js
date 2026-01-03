import React, { useContext, useReducer, useEffect } from "react";
import reducer from "./reducer";

const url = "https://course-api.com/react-useReducer-cart-project";

const AppContext = React.createContext();

const initialState = {
  loading: false,
  cart: [],
  total: 0,
  amount: 0,
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // actions
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  const remove = (id) => dispatch({ type: "REMOVE", payload: id });
  const increase = (id) => dispatch({ type: "INCREASE", payload: id });
  const decrease = (id) => dispatch({ type: "DECREASE", payload: id });

  const fetchData = async () => {
    dispatch({ type: "LOADING" });
    try {
      const res = await fetch(url);
      const data = await res.json();
      dispatch({ type: "DISPLAY_ITEMS", payload: data });
    } catch (err) {
      console.log(err);
      dispatch({ type: "DISPLAY_ITEMS", payload: [] });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    dispatch({ type: "GET_TOTALS" });
  }, [state.cart]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        clearCart,
        remove,
        increase,
        decrease,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => useContext(AppContext);
