import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    todos: [],
};

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos.push({
                id: Date.now(),
                text: action.payload,
            });
        },
        editTodo: (state, action) => {
            const { id, newText } = action.payload;
            const todo = state.todos.find((t) =>t.id === id);
            if (todo) todo.text = newText;
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter((t) => t.id !== action.payload);
        },
    },
});

export const { addTodo, editTodo, deleteTodo} = todoSlice.actions;
export default todoSlice.reducer;