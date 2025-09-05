export interface Todo {
  id: number;
  title: string;
  expiration: Date;
  isCompleted: boolean;
}

export const todos: Todo[] = [
  {
    id: 1,
    title: "SEXOOOO",
    expiration: new Date(),
    isCompleted: false,
  },
  {
    id: 2,
    title: "SEXOOOO",
    expiration: new Date(),
    isCompleted: false,
  },
  {
    id: 3,
    title: "Tener sexo",
    expiration: new Date(),
    isCompleted: true,
  },
  {
    id: 4,
    title: "SEXOOOO",
    expiration: new Date(),
    isCompleted: false,
  },
];
