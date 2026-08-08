import UserAccount from "../models/userAccount.model.js";

export const addUser = async (user) => UserAccount.create(user);

export const deleteUser = async (login) => UserAccount.findByIdAndDelete(login).exec();

export const updateUser = async (login, updatedData) => UserAccount.findByIdAndUpdate(login, updatedData, {returnDocument: 'after'}).exec();

export const addRole = async (login, role) =>
    UserAccount.findByIdAndUpdate(login, {$addToSet: {roles: role}}, {returnDocument: 'after'})
        .select({roles: 1, login: 1}).exec();

export const deleteRole = async (login, role) =>
    UserAccount.findByIdAndUpdate(login, {$pull: {roles: role}}, {returnDocument: 'after'})
        .select('-firstName -lastName').exec();

export const changePassword = async (login, newPassword) => {
    const userAccount = await UserAccount.findById(login).exec();
    userAccount.password = newPassword;
    return userAccount.save();
}


export const getUser = async (login) => UserAccount.findById(login).exec();