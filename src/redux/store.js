import { createStore, combineReducers } from 'redux';

import assignmentReducer from './reducers/assignmentReducers';
import userReducer from './reducers/userReducers';


const rootReducer = combineReducers({

    assignments: assignmentReducer,
    user: userReducer

});


const store = createStore(rootReducer);


export default store;