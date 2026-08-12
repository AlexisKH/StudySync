import {
    LOGIN_SUCCESS,
    REGISTER_SUCCESS,
    LOGOUT,
    UPDATE_PROFILE
} from '../actions/userActions';


const initialState = {
    isLoggedIn: false,
    name: '',
    email: '',
    bio: '',
    joinedDate: null
};


export default function userReducer(state = initialState, action) {

    switch (action.type) {
        case 'LOAD_STATE':
            return action.payload.courses || initialState;

        case LOGIN_SUCCESS:
            return {
                ...state,
                isLoggedIn: true,
                email: action.payload.email
            };


        case REGISTER_SUCCESS:
            return {
                ...state,
                isLoggedIn: true,
                name: action.payload.name,
                email: action.payload.email,
                joinedDate: action.payload.joinedDate
            };


        case UPDATE_PROFILE:
            return {
                ...state,
                ...action.payload
            };


        case LOGOUT:
            return initialState;


        default:
            return state;

    }

}