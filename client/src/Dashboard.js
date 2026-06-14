 import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/task/tasks"
      );

      setTasks(res.data);

    }

    catch (err) {

      console.log("FETCH ERROR:", err);

    }

  };


  const addTask = async () => {

    try {

      const userId =
        localStorage.getItem("userId") || 1;
console.log(userId);
console.log(typeof userId);
      await axios.post(
        "http://localhost:5000/api/task/addtask",
        {
          title,
          description,
          status,
          userId
        }
      );

      alert("Task Added");

      setTitle("");
      setDescription("");
      setStatus("Pending");

      fetchTasks();

    }

    catch (err) {

      console.log(err);

      alert("Error Adding Task");

    }

  };


  const completeTask = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/task/update/${id}`
      );

      alert("Task Completed");

      fetchTasks();

    }

    catch (err) {

      console.log(err);

    }

  };


  const deleteTask = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/task/delete/${id}`
      );

      alert("Task Deleted");

      fetchTasks();

    }

    catch (err) {

      console.log(err);

    }

  };



  return (

    <div>

      <div className="header">

        <h1 className="dashboard-title">

          My New Dashboard

        </h1>


        <button

          className="logout"

          onClick={() => {

            localStorage.removeItem("login");

            localStorage.removeItem("userId");

            window.location.reload();

          }}

        >

          Logout

        </button>

      </div>



      <div className="dashboard-container">


        <div className="task-form">

          <h2 className="task-heading">

            Create New Task

          </h2>


          <input

            className="task-input"

            type="text"

            placeholder="Enter Title"

            value={title}

            onChange={(e) =>

              setTitle(e.target.value)

            }

          />


          <input

            className="task-input"

            type="text"

            placeholder="Enter Description"

            value={description}

            onChange={(e) =>

              setDescription(e.target.value)

            }

          />


          <select

            className="task-select"

            value={status}

            onChange={(e) =>

              setStatus(e.target.value)

            }

          >

            <option>

              Pending

            </option>


            <option>

              Completed

            </option>

          </select>


          <button

            className="add-btn"

            onClick={addTask}

          >

            Add Task

          </button>


        </div>

      </div>



      <table>

        <thead>

          <tr>

            <th>Title</th>

            <th>Description</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>


        <tbody>

          {

            tasks.map((task) => (

              <tr key={task.TaskID}>


                <td>

                  {task.Title}

                </td>


                <td>

                  {task.Description}

                </td>


                <td>

                  {task.Status}

                </td>


                <td>

                  <button

                    onClick={() =>

                      completeTask(task.TaskID)

                    }

                  >

                    Complete

                  </button>


                  &nbsp;


                  <button

                    onClick={() =>

                      deleteTask(task.TaskID)

                    }

                  >

                    Delete

                  </button>


                </td>


              </tr>

            ))

          }

        </tbody>


      </table>


    </div>

  );

}

export default Dashboard;