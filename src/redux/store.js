import AsyncStorage from '@react-native-async-storage/async-storage';
import { createStore, combineReducers } from 'redux';

import assignmentReducer from './reducers/assignmentReducers';
import userReducer from './reducers/userReducers';
import courseReducer from './reducers/courseReducers';
import taskReducer from './reducers/taskReducers';

const appReducer = combineReducers({
    assignments: assignmentReducer,
    user: userReducer,
    courses: courseReducer,
    tasks: taskReducer
});

const rootReducer = (state, action) => {

    if (action.type === 'LOAD_STATE') {
        return action.payload;
    }

    return appReducer(state, action);
};

const PERSIST_KEY = 'reduxState';

export const loadState = async () => {
    try {
        const savedState = await AsyncStorage.getItem(
            PERSIST_KEY
        );

        if (savedState === null) {
            return undefined;
        }

        return JSON.parse(savedState);

    } catch (error) {
        console.log(
            'Error loading saved state:',
            error
        );

        return undefined;
    }
};

const saveState = async (state) => {
    try {
        const stateToSave = {
            assignments: state.assignments,
            courses: state.courses,
            user: state.user,
            tasks: state.tasks
        };

        await AsyncStorage.setItem(
            PERSIST_KEY,
            JSON.stringify(stateToSave)
        );

    } catch (error) {
        console.log(
            'Error saving state:',
            error
        );
    }
};

const store = createStore(rootReducer);

let isHydrated = false;

export const hydrateStore = async () => {

    const savedState = await loadState();

    if (savedState) {

        store.dispatch({
            type: 'LOAD_STATE',
            payload: savedState
        });

    }

    isHydrated = true;

    return savedState;
};

store.subscribe(() => {

    if (!isHydrated) {
        return;
    }

    saveState(store.getState());

});

export default store;