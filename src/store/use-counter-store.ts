import { create } from "zustand";

/*
  This defines the shape of our global store.

  The store will contain:
  - count (the state)
  - increment (the action that updates the state)
*/
interface CounterStore {
  count: number;
  increment: () => void;
}

/*
  create() creates a global store.

  Zustand gives us a "set" function.

  We use "set" whenever we want to update the store.

  "set" is just a name we set, not built-in in zustand
*/
export const useCounterStore = create<CounterStore>((set) => ({
  /*
    Initial state

    Think of it like:

    {
      count: 0
    }
  */
  count: 0,

  /*
    Action

    This function updates the state.
  */
  increment: () =>
    set((state) => ({
      /*
        state is the CURRENT store state.

        If count is currently 0:

        state = {
          count: 0
        }

        Then we return:

        {
          count: 1
        }

        Zustand updates the store and notifies
        all subscribed components.
      */
      count: state.count + 1,
    })),
}));

// ==== global state ====

// {
//   count: 0,
//   increment: Function
// }

// ==== Mental Model ====

// Imagine Zustand as a shared box.

//           ZUSTAND STORE
//         ┌──────────────┐
//         │ count = 0    │
//         └──────────────┘

// CounterDisplay looks inside:

//           ZUSTAND STORE
//         ┌──────────────┐
//         │ count = 0    │
//         └──────────────┘
//                ▲
//                │
//          CounterDisplay

//      IncrementButton updates it:

//          IncrementButton
//                 │
//                 ▼
//          count = count + 1
//                 │
//                 ▼
//           ZUSTAND STORE
//         ┌──────────────┐
//         │ count = 1    │
//         └──────────────┘

// Then Zustand tells everyone watching:

// "Hey, count changed!"

// and only the components that care about count update.
