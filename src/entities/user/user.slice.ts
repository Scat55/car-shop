import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type User = { _id: string; phone: string };

type UserState = { user: User | null };

function readUser(): User | null {
  try {
    const raw = localStorage.getItem('user');
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

const initialState: UserState = { user: readUser() };

export const userSlice = createSlice({
  name: 'user',
  initialState: initialState,
  selectors: {
    selectUser: (state) => state.user,
  },
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    clearUser(state) {
      state.user = null;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
  },
});

export const { selectUser } = userSlice.selectors;
export const { setUser, clearUser } = userSlice.actions;
