export const UPDATE_PROFILE = "UPDATE_PROFILE";

export function updateProfile(updates) {
  return {
    type: UPDATE_PROFILE,
    payload: updates,
  };
}
