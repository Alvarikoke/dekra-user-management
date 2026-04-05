import { User } from '../../app/core/models/user';

export type MockUser = Omit<User, 'lastLogging' | 'creationDate'> & {
  lastLogging: string | null;
  creationDate: string;
};

export const createMockUsers = (): MockUser[] => {
  const now = new Date().toISOString();

  return [
    {
      id: '1',
      username: 'admin',
      name: 'Admin',
      surnames: 'User',
      email: 'admin@dekra.com',
      password: '123',
      age: 30,
      active: true,
      lastLogging: now,
      creationDate: now,
    },
    {
      id: '2',
      username: 'josemaria.gonzalez',
      name: 'Jose Maria',
      surnames: 'Gonzalez Bonillo',
      email: 'josemaria.gonzalez@dekra.com',
      password: 'password123',
      age: 35,
      active: true,
      lastLogging: now,
      creationDate: now,
    },
    {
      id: '3',
      username: 'daniel.hugo.grauers',
      name: 'Daniel Hugo',
      surnames: 'Grauers Jimenez',
      email: 'daniel.hugo.grauers@dekra.com',
      password: 'password123',
      age: 40,
      active: true,
      lastLogging: now,
      creationDate: now,
    },
    {
      id: '4',
      username: 'francisco.codes',
      name: 'Francisco',
      surnames: 'Codes Gomez',
      email: 'francisco.codes@dekra.com',
      password: 'password123',
      age: 32,
      active: true,
      lastLogging: now,
      creationDate: now,
    },
    {
      id: '5',
      username: 'alvaro.gonzalez',
      name: 'Alvaro',
      surnames: 'Gonzalez Rando',
      email: 'alvaro95114@gmail.com',
      password: 'password123',
      age: 30,
      active: false,
      lastLogging: now,
      creationDate: now,
    },
  ];
};