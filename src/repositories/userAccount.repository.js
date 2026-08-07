import UserAccount from "../models/userAccount.model.js";

export const addUser = async (user) => UserAccount.create(user);

export const registerUser = async (username, role) => {

}

export const loginUser = async (data) => {
    //TODO
}

export const deleteUser = async (data) => {
    // TODO
}

export const updateUser = async (data) => {
    // TODO
}

export const addRole = async (username, role) => {
    // TODO
}

export const deleteRole = async (username, role) => {
    // TODO
}

export const changePassword = async (newPassword) => {
    // TODO
}

export const getUser = async (username) => {
    // TODO
}