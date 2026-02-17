
import { User, EssaySubmission } from '../types';

const USERS_KEY = 'ie_users';
const ESSAYS_KEY = 'ie_essays';

export const db = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveUsers: (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
  getEssays: (): EssaySubmission[] => {
    const data = localStorage.getItem(ESSAYS_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveEssays: (essays: EssaySubmission[]) => {
    localStorage.setItem(ESSAYS_KEY, JSON.stringify(essays));
  },
  addUser: (user: User) => {
    const users = db.getUsers();
    users.push(user);
    db.saveUsers(users);
  },
  updateUser: (updatedUser: User) => {
    const users = db.getUsers();
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = updatedUser;
      db.saveUsers(users);
    }
  },
  deleteUser: (userId: string) => {
    const users = db.getUsers().filter(u => u.id !== userId);
    db.saveUsers(users);
  },
  addEssay: (essay: EssaySubmission) => {
    const essays = db.getEssays();
    essays.push(essay);
    db.saveEssays(essays);
  }
};
