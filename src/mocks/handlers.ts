import { delay, http, HttpResponse } from 'msw';
import { createMockUsers, MockUser } from './data/users';
import { H } from '@angular/cdk/keycodes';

type LoginRequest = {
  username: string;
  password: string;
};

type UserUpsertRequest = Omit<MockUser, 'id' | 'lastLogging' | 'creationDate'>;

let users = createMockUsers();

const findUser = (userId: string) => users.find((user) => user.id === userId);

const buildUserId = () => crypto.randomUUID().slice(0, 8);

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(1500);

    const { username, password } = (await request.json()) as LoginRequest;
    const user = users.find((entry) => entry.username === username && entry.password === password);

    if (!user) {
      return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const updatedUser: MockUser = {
      ...user,
      lastLogging: new Date().toISOString(),
    };

    users = users.map((entry) => (entry.id === user.id ? updatedUser : entry));

    return HttpResponse.json(updatedUser);
  }),

  http.get('/api/users', async () => {
    await delay(1500);

    // return HttpResponse.json({ message: 'No users found' }, { status: 400 });
    return HttpResponse.json(users);
  }),

  http.get('/api/users/:id', async ({ params }) => {
    await delay(1500);

    const user = findUser(String(params['id']));

    // return HttpResponse.json({ message: 'User not found' }, { status: 400 });
    return HttpResponse.json(user);
  }),

  http.post('/api/users', async ({ request }) => {
    await delay(1500);

    const payload = (await request.json()) as UserUpsertRequest;
    const now = new Date().toISOString();
    const newUser: MockUser = {
      ...payload,
      id: buildUserId(),
      lastLogging: null,
      creationDate: now,
    };

    users = [...users, newUser];

    // return HttpResponse.json({ message: 'Could not create user' }, { status: 400 });
    return HttpResponse.json(newUser, { status: 201 });
  }),

  http.put('/api/users/:id', async ({ params, request }) => {
    await delay(1500);

    const userId = String(params['id']);
    const currentUser = findUser(userId);

    if (!currentUser) {
      return HttpResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const payload = (await request.json()) as Partial<UserUpsertRequest>;
    const updatedUser: MockUser = {
      ...currentUser,
      ...payload,
      id: currentUser.id,
      creationDate: currentUser.creationDate,
      lastLogging: currentUser.lastLogging,
    };

    users = users.map((entry) => (entry.id === userId ? updatedUser : entry));

    // return HttpResponse.json({ message: 'Could not update user' }, { status: 400 });
    return HttpResponse.json(updatedUser);
  }),

  http.delete('/api/users/:id', async ({ params }) => {
    await delay(1500);

    const userId = String(params['id']);
    const currentUser = findUser(userId);

    if (!currentUser) {
      return HttpResponse.json({ message: 'User not found' }, { status: 404 });
    }

    users = users.filter((entry) => entry.id !== userId);

    // return HttpResponse.json({ message: 'Could not delete user' }, { status: 400 });
    return new HttpResponse(null, { status: 204 });
  }),
];