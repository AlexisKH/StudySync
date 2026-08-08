import { createStore, combineReducers } from 'redux';

import assignmentReducer from './reducers/assignmentReducers';


const rootReducer = combineReducers({

    assignments: assignmentReducer

});


const store = createStore(rootReducer);


export default store;