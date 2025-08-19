import {legacy_createStore} from "redux"
import { reducer } from "./reducer.jsx"

export const store = legacy_createStore(reducer)

