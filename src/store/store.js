import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import searchReducer from "./searchSlice";
import profileReducer from "./profileSlice";
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "search"], // only auth slice will be persisted
};

const rootReducer = combineReducers({
  auth: profileReducer,
  search: searchReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // needed for redux-persist
    }),
});

export const persistor = persistStore(store);
export default store;
