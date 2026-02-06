import React, { useState } from "react";
import './Todo.css'

const Todo = () => {

    const [allData, setallData] = useState([]);
    const [inputData, setIputData] = useState("");
    const [editData, setEditData] = useState("")
    const [updateIndex, setupdateIndex] = useState(null)
    const [Tempalldata, setTempalldata] = useState("")

    let onsubmit = (index) => {
        let res = [...allData, { text: inputData, isCom: false }]
        setTempalldata(res)
        setallData(res)
        setIputData("")

    }
    let onupdate = () => {
        let res = [...allData]
        res[updateIndex].text = editData
        setallData(res)
        setEditData("")
        setupdateIndex(null)
    }
    let All = () => {
        setallData(Tempalldata)
    }
    let Pending = () => {
        let res = Tempalldata.filter(value => value.isCom == false)
        setallData(res);

    }
    let Complete = () => {
        let res = Tempalldata.filter(value => value.isCom == true)
        setallData(res);

    }

    let onComplete = () => {
        let res =[...allData]
       res[index] =! res[index]
       setallData(res)
  
    }
    let onedit = (index) => {
        let res = allData[index]
        setEditData(res.text)
        setupdateIndex(index)
    }
    let onremove = (index) => {
        let res = allData.filter((value, ind) => index != ind)
        setallData(res)
    }



    return (
        <>
            <div className="background">
                
                <div className="main">
                  
                   <div className="bg">
                            <input type="text" value={inputData} onChange={(e) => setIputData(e.target.value)} />
                            <button onClick={() => onsubmit()}>Add</button>
                            <br />

                            <input type="text" value={editData} onChange={(e) => setEditData(e.target.value)} />
                            <button onClick={() => onupdate()}>update</button>

                            <div className="show">
                                <button onClick={() => All()}>All</button>
                                <button onClick={() => Pending()}>Pending</button>
                                <button onClick={() => Complete()}>Complete</button>


                            </div>


                            {
                                allData?.map((value, ind) => (
                                    <div key={ind}>
                                        {value.isCom == true ? <p><del>{value.text}</del></p> : <p>{value.text}</p>}

                                        <button onClick={() => onedit(ind)}>edit</button>
                                        <button onClick={() => onremove(ind)}>delete</button>
                                        {value.isCom == true ? <button onClick={() => onComplete()}>Completed</button>
                                            : <button onClick={() => onComplete()}>complete</button>}
                                    </div>
                                ))
                            }
                        </div>
                    
                </div>
            </div>
        </>
    )


}
export default Todo;