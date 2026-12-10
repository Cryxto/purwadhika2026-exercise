export type TodoStatus = 'complete'|'active'
export type TodoItem =  { id: string; text: string; status : TodoStatus }
export type TodoFilter = 'all' | 'active' | 'completed'
export type TodoTheme = 'light' | 'dark'
