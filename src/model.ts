// import { useReducer, useState } from "react";


export interface Todo {
    id: number;
    todo: string;
    isDone: boolean;
}

// type Action =
//     | {type: 'ADD', payload: string}
//     | {type: 'REMOVE', payload: number}
//     | {type: 'DONE', payload: number};

// const TodoReducer = (state: Todo[], action: Action): Todo[] => {
//     switch(action.type) {
//         case 'ADD':
//             const newTodo: Todo = {
//                 id: Date.now(),
//                 todo: action.payload,
//                 isDone: false
//             };
//             return [...state, newTodo];
//         case 'REMOVE':
//             return state.filter(todo => todo.id !== action.payload);
//         case 'DONE':
//             return state.map(todo => 
//                 todo.id === action.payload ? {...todo, isDone: !todo.isDone} : todo
//             );
//         default:
//             return state;
//     }
// }

// const ReducerExample = () => {

//     const [state, dispatch] = useReducer(TodoReducer, initialTodos);
//     const [input, setInput] = useState("");

//     const add

//     return <div/>

// };