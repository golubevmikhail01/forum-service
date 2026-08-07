import * as userAccountRepository from '../repositories/userAccount.repository.js';

export const register = async (user) => {
    try {
        return await userAccountRepository.addUser(user);
    } catch (e) {
        console.log(e);
        throw new Error('User already exists');
    }
}

export const loginUser = async (data) => {
    //TODO
}

export const deleteUser = async (login) => {
    // TODO
}

export const updateUser = async (login, updatedData) => {
    // TODO
}

export const changeRole = async (login, role, isAddRole) => {
    // TODO
}

export const changePassword = async (login, newPassword) => {
    // TODO
}

export const getUser = async (login) => {
    // TODO
}