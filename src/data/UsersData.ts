export interface User {
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    gender: string,
    age: number,
    birthDate: string
}

export const getUsers = async (): Promise<User[]> => {
    const res = await fetch('https://dummyjson.com/users')
    const data = await res.json();
    return data.users;
}

export const getUser = async (id: number): Promise<User> => {
    const res = await fetch('https://dummyjson.com/users/' + id)
    return await res.json();

}