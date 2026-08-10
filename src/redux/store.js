import { createStore, combineReducers } from 'redux';

import assignmentReducer from './reducers/assignmentReducers';
import userReducer from './reducers/userReducers';
import courseReducer from './reducers/courseReducers';


const rootReducer = combineReducers({
    assignments: assignmentReducer,
    user: userReducer,
    courses: courseReducer
});


const store = createStore(rootReducer);


export default store;