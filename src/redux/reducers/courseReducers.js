import {
    ADD_COURSE,
    REMOVE_COURSE,
    UPDATE_COURSE,
    SELECT_COURSE,
    CLEAR_COURSES
} from '../actions/courseActions';


const initialState = {
    courses: [],
    selectedCourse: null
};


export default function courseReducer(
    state = initialState,
    action
) {

    switch (action.type) {
        case ADD_COURSE:
            return {
                ...state,

                courses: [
                    ...state.courses,
                    action.payload
                ]
            };

        case REMOVE_COURSE:
            return {
                ...state,

                courses: state.courses.filter(
                    course =>
                        course.id !== action.payload
                )
            };

        case UPDATE_COURSE:
            return {
                ...state,

                courses: state.courses.map(
                    course =>
                        course.id === action.payload.id
                            ? action.payload
                            : course
                )
            };

        case SELECT_COURSE:
            return {
                ...state,

                selectedCourse: state.courses.find(
                    course =>
                        course.id === action.payload
                )
            };

        case CLEAR_COURSES:
            return {
                ...state,

                courses: [],
                selectedCourse: null
            };

        default:
            return state;
    }
}