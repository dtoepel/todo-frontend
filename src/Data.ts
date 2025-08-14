export type ToDo = {
    id:string,
    description:string,
    status:ToDoStatus
};

export type ToDoStatus = "OPEN" | "IN_PROGRESS"| "DONE";