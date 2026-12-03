
import { useState, useEffect } from 'react';

function Tasks() {

  // Store API data
  const [tasks, setTasks] = useState([]);

  // Store loading status
  const [loading, setLoading] = useState(true);

  // Fetch data when component loads
  useEffect(() => {

    async function fetchTasks() {

      try {

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos'
        );

        const data = await response.json();

        setTasks(data);

      } catch (error) {

        console.log("Error fetching tasks:", error);

      } finally {

        setLoading(false);

      }

    }

    fetchTasks();

  }, []);

  // Display loading message
  if (loading) {
    return <h2>Loading Tasks...</h2>;
  }

  return (
    <div>

      <h1>Tasks List</h1>

      <table border="1" cellPadding="10"
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          backgroundColor: 'white'
        }}
      >

        <thead>
          <tr>
            <th>ID</th>
            <th>Task Title</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {tasks.map((task) => (

            <tr key={task.id}>

              <td>{task.id}</td>

              <td>{task.title}</td>

              <td>
                {task.completed ? "Completed" : "Pending"}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Tasks;
