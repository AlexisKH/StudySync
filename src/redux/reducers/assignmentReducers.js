import {
    ADD_ASSIGNMENT,
    REMOVE_ASSIGNMENT,
    UPDATE_ASSIGNMENT,
    TOGGLE_ASSIGNMENT,
    CLEAR_ASSIGNMENTS
} from '../actions/assignmentActions';


const initialState = {
    assignments: []
};


export default function assignmentReducer(
    state = initialState,
    action
) {
    switch (action.type) {
        case 'LOAD_STATE':
            return action.payload.assignments || initialState;
            
        case ADD_ASSIGNMENT:
            return {
                ...state,

                assignments: [
                    ...state.assignments,
                    action.payload
                ]
            };

        case REMOVE_ASSIGNMENT:
            return {
                ...state,

                assignments: state.assignments.filter(
                    assignment =>
                        assignment.id !== action.payload
                )
            };

        case UPDATE_ASSIGNMENT:
            return {
                ...state,

                assignments: state.assignments.map(
                    assignment =>
                        assignment.id === action.payload.id
                            ? action.payload
                            : assignment
                )
            };

        case TOGGLE_ASSIGNMENT:
            return {
                ...state,

                assignments: state.assignments.map(
                    assignment =>
                        assignment.id === action.payload
                            ? {
                                ...assignment,
                                completed: !assignment.completed
                            }
                            : assignment
                )
            };

        case CLEAR_ASSIGNMENTS:
            return {
                ...state,
                assignments: []
            };

        default:
            return state;
    }

}