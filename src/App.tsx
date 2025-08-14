import './App.css'
import axios from "axios";
import {useEffect, useState} from "react";
import type {ToDo, ToDoStatus} from "./Data.ts";
import ToDoBox from "./ToDoBox.tsx";

function App() {
    const [toDos, setToDos] = useState<ToDo[]>([])
    const [newTicketText, setNewTicketText] = useState<string>("Enter new ticket here...")

    function getAllToDos() {
        console.log("getAllToDos");
        axios.get("api/todo").then(
            (response) => {
                console.log(response.data);
                setToDos(response.data)
            }
        )
    }

    function advanceToDo(t:ToDo):void {
        const next:ToDoStatus = t.status=="OPEN"?"IN_PROGRESS":t.status=="IN_PROGRESS"?"DONE":"OPEN"
        t.status = next;
        axios.put("api/todo/" + t.id, t).then(getAllToDos)
    }

    function deleteToDo(t:ToDo):void {
        axios.delete("api/todo/" + t.id).then(getAllToDos)
    }

    function addNewTicket() {
        const t:ToDo = {
            id:"-1",
            description:newTicketText,
            status:"OPEN"
        };
        axios.post("api/todo", t).then(getAllToDos)
    }

    function undo():void {axios.post("api/todo/undo").then(getAllToDos)}
    function redo():void {axios.post("api/todo/redo").then(getAllToDos)}

    useEffect(() => {
        getAllToDos()
    },[])

    return (
        <>
            <p>
                Es gibt {toDos.length} To-Dos. Davon sind {toDos.filter((t) => t.status=="DONE").length} erledigt.
            </p>
            <table>
                <thead>
                    <tr>
                        <td>OPEN</td>
                        <td>IN PROGRESS</td>
                        <td>DONE</td>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><table><tbody>
                                {
                                    toDos
                                        .filter((t) => t.status=="OPEN")
                                        .map((t)=> {return(
                                            <tr><td><ToDoBox value={t} onAdvanceButtonClicked={advanceToDo}/></td></tr>
                                        )})
                                }
                        </tbody></table></td>
                        <td><table><tbody>
                        {
                            toDos
                                .filter((t) => t.status=="IN_PROGRESS")
                                .map((t)=> {return(
                                    <tr><td><ToDoBox value={t} onAdvanceButtonClicked={advanceToDo}/></td></tr>
                                )})
                        }
                        </tbody></table></td>
                        <td><table><tbody>
                        {
                            toDos
                                .filter((t) => t.status=="DONE")
                                .map((t)=> {return(
                                    <tr><td><ToDoBox value={t} onAdvanceButtonClicked={deleteToDo}/></td></tr>
                                )})
                        }
                        </tbody></table></td>
                    </tr>
                    <tr>
                        <td colSpan={3}>
                            <textarea id={"newTicketArea"} value={newTicketText} onChange={(e) => setNewTicketText(e.target.value)}/>
                            &nbsp;<button onClick={addNewTicket}>Submit</button>
                            &nbsp;<button onClick={undo}>Undo</button>
                            &nbsp;<button onClick={redo}>Redo</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    )
}

export default App
