export const ADD_COURSE = 'ADD_COURSE';
export const REMOVE_COURSE = 'REMOVE_COURSE';
export const UPDATE_COURSE = 'UPDATE_COURSE';
export const SELECT_COURSE = 'SELECT_COURSE';
export const CLEAR_COURSES = 'CLEAR_COURSES';


export const addCourse = (course) => ({
    type: ADD_COURSE,
    payload: course
});


export const removeCourse = (id) => ({
    type: REMOVE_COURSE,
    payload: id
});


export const updateCourse = (course) => ({
    type: UPDATE_COURSE,
    payload: course
});


export const selectCourse = (id) => ({
    type: SELECT_COURSE,
    payload: id
});


export const clearCourses = () => ({
    type: CLEAR_COURSES
});