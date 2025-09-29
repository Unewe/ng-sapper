import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

type User = {
  firstName: string;
  lastName: string;
  address: {
    city: string;
    street: string;
  };
};

type UsersState = {
  users: Array<User>;
  isLoading: boolean;
};

const initialState: UsersState = {
  users: [],
  isLoading: false,
};

export const UsersStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    addUser(user: User) {
      patchState(store, (state) => ({
        ...state,
        users: [...state.users, user],
      }));
    },
  }))
);
