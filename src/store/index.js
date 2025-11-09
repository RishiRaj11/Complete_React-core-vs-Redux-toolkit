import { combineReducers, createStore,applyMiddleware } from "redux";
import { reducer } from "./counter/counterReducer";
import { thunk } from "redux-thunk";
import postReducer from "./post/postReducer"
const rootReducer=combineReducers({
    counter:reducer,
    post:postReducer
})

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);