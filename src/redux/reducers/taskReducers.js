import {
    ADD_TASK,
    REMOVE_TASK,
    UPDATE_TASK,
    TOGGLE_TASK,
    CLEAR_TASKS
} from '../actions/taskActions';


const initialState = {
    tasks: []
};


export default function taskReducer(
    state = initialState,
    action
) {

    switch (action.type) {

        case ADD_TASK:

            return {
                ...state,

                tasks: [
                    ...state.tasks,
                    action.payload
                ]
            };


        case REMOVE_TASK:

            return {
                ...state,

                tasks: state.tasks.filter(
                    task =>
                        task.id !== action.payload
                )
            };


        case UPDATE_TASK:

            return {
                ...state,

                tasks: state.tasks.map(
                    task =>
                        task.id === action.payload.id
                            ? action.payload
                            : task
                )
            };


        case TOGGLE_TASK:

            return {
                ...state,

                tasks: state.tasks.map(
                    task =>
                        task.id === action.payload
                            ? {
                                ...task,
                                completed: !task.completed
                            }
                            : task
                )
            };


        case CLEAR_TASKS:

            return {
                ...state,
                tasks: []
            };


        default:
            return state;
    }
}