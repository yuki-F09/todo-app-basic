
export type Todo = {
id: string;
title: string;
body?: string;
status: boolean ;
created_at?: Date;
updated_at?: Date;
deadline?: Date;
}

export type TodoContextType = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

export type TodoFormParameters = Partial<Todo>

export type TodoFormData = {
  title:string;
  body?:string
}

