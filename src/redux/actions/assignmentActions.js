export const ADD_ASSIGNMENT = 'ADD_ASSIGNMENT';
export const REMOVE_ASSIGNMENT = 'REMOVE_ASSIGNMENT';
export const UPDATE_ASSIGNMENT = 'UPDATE_ASSIGNMENT';
export const TOGGLE_ASSIGNMENT = 'TOGGLE_ASSIGNMENT';
export const CLEAR_ASSIGNMENTS = 'CLEAR_ASSIGNMENTS';


export const addAssignment = (assignment) => ({
    type: ADD_ASSIGNMENT,
    payload: assignment
});


export const removeAssignment = (id) => ({
    type: REMOVE_ASSIGNMENT,
    payload: id
});


export const updateAssignment = (assignment) => ({
    type: UPDATE_ASSIGNMENT,
    payload: assignment
});


export const toggleAssignment = (id) => ({
    type: TOGGLE_ASSIGNMENT,
    payload: id
});


export const clearAssignments = () => ({
    type: CLEAR_ASSIGNMENTS
});