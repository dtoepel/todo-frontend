import type {ToDo} from "./Data.ts";

export type ToDoBoxProps= {
    value: ToDo
    onAdvanceButtonClicked: (t:ToDo)=>void
}

export default function ToDoBox(props:Readonly<ToDoBoxProps>) {
    const text =
        props.value.status=="OPEN"?"Proceed":
        props.value.status=="IN_PROGRESS"?"Finish":"Close"

    function buttonClicked():void {
        props.onAdvanceButtonClicked(props.value);
    }

    return(
        <div className={"toDoBox"}>
            <p>{props.value.description}</p>
            <button onClick={() => buttonClicked()}>{text}</button>
        </div>
    )
}