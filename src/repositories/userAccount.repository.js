import UserAccount from "../models/userAccount.model.js";

export const addUser = async (user) => UserAccount.create(user);

export const deleteUser = async (login) => UserAccount.findByIdAndDelete(login).exec();

export const updateUser = async (login, updatedData) => UserAccount.findByIdAndUpdate(login, updatedData, {returnDocument: 'after'}).exec();

export const addRole = async (username, role) => {
    // TODO
}

export const deleteRole = async (username, role) => {
    // TODO
}

export const changePassword = async (newPassword) => {
    // TODO
}

export const getUser = async (login) => UserAccount.findById(login).exec();