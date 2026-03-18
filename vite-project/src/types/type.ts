
export type Todo = {
id: string;
title: string;
body?: string;
status: "完了" | "未完了" ;
created_at?: Date;
updated_at?: Date;
deadline?: Date;
}

export type TodoContextType = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

export type TodoFormParameters = Partial<Todo>
