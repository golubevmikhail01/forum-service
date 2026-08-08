import * as userAccountRepository from '../repositories/userAccount.repository.js';
import bcrypt from 'bcrypt';

export const register = async (user) => {
    try {
        const salt = await bcrypt.genSalt(12);
        user.password = await bcrypt.hash(user.password, salt);
        return await userAccountRepository.addUser(user);
    } catch (e) {
        throw new Error('User already exists');
    }
}

export const deleteUser = async (login) => {
    const userAccount = await userAccountRepository.deleteUser(login);
    if (!userAccount) {
        throw new Error(`User with login ${login} not found`);
    }
    return userAccount;
}

export const updateUser = async (login, updatedData) => {
    const userAccount = await userAccountRepository.updateUser(login, updatedData);
    if (!userAccount) {
        throw new Error(`User with login ${login} not found`);
    }
    return userAccount;
}

export const changeRoles = async (login, role, isAddRole) => {
    role = role.toUpperCase();
    let userAccount;
    if (isAddRole) {
        userAccount = await userAccountRepository.addRole(login, role);
    } else {
        userAccount = await userAccountRepository.deleteRole(login, role);
    }
    if (!userAccount) {
        throw new Error(`User with login ${login} not found`);
    }
    return userAccount;
}

export const changePassword = async (login, newPassword) => {
    const salt = await bcrypt.genSalt(12);
    newPassword = await bcrypt.hash(newPassword, salt);
    const userAccount = await userAccountRepository.changePassword(login, newPassword);
    if (!userAccount) {
        throw new Error(`User with login ${login} not found`);
    }
    return userAccount;
}

export const getUser = async (login) => {
    const userAccount = await userAccountRepository.getUser(login);
    if (!userAccount) {
        throw new Error(`User with login ${login} not found`);
    }
    return userAccount;
}