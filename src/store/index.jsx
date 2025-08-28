import { configureStore } from "@reduxjs/toolkit";
import userSlice from './slices/UserSlice'


 const store = configureStore({
    reducer:{
        users:userSlice
    }
})

export {store}

// import { configureStore } from "@reduxjs/toolkit";
// import userSlice from './slices/UserSlice'; // Default import

// const store = configureStore({
//   reducer: {
//     users: userSlice,
//   }
// });

// export { store };
