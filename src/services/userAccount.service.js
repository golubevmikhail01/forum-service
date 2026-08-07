import * as userAccountRepository from '../repositories/userAccount.repository.js';

export const register = async (user) => {
    try {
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

export const changeRole = async (login, role, isAddRole) => {
    // TODO
}

export const changePassword = async (login, newPassword) => {
    // TODO
}

export const getUser = async (login) => {
    const userAccount = await userAccountRepository.getUser(login);
    if (!userAccount) {
        throw new Error(`User with login ${login} not found`);
    }
    return userAccount;
}