// Action Types
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const REGISTER_SUCCESS = 'REGISTER_SUCCESS';
export const LOGOUT = 'LOGOUT';
export const UPDATE_PROFILE = 'UPDATE_PROFILE';


// Action Creators

export function loginSuccess(email) {

    return {
        type: LOGIN_SUCCESS,
        payload: {
            email: email
        }
    };

}


export function registerSuccess(name, email) {

    return {
        type: REGISTER_SUCCESS,
        payload: {
            name: name,
            email: email,
            joinedDate: new Date().toISOString()
        }
    };

}


export function logout() {

    return {
        type: LOGOUT
    };

}


export function updateProfile(updates) {

    return {
        type: UPDATE_PROFILE,
        payload: updates
    };

}