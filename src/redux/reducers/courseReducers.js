import {
    ADD_COURSE,
    REMOVE_COURSE,
    UPDATE_COURSE,
    SELECT_COURSE,
    CLEAR_COURSES,
    ARCHIVE_COURSE,
    UNARCHIVE_COURSE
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
        case 'LOAD_STATE':
            return action.payload.courses || initialState;
            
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

        case ARCHIVE_COURSE:
            return {
                ...state,

                courses: state.courses.map(
                    course =>
                        course.id === action.payload
                            ? {
                                ...course,
                                archived: true
                            }
                            : course
                )
            };

        case UNARCHIVE_COURSE:
            return {
                ...state,

                courses: state.courses.map(
                    course =>
                        course.id === action.payload
                            ? {
                                ...course,
                                archived: false
                            }
                            : course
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