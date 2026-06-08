async function loadTasks() {

    const keyword =
        document.getElementById("keyword").value;

    const response = await fetch(
        `http://localhost:4000/api/tasks?page=1&pageSize=10&q=${keyword}&done=false`
    );

    const result = await response.json();

    const table =
        document.getElementById("taskTable");

    table.innerHTML = "";

    result.data.forEach(task => {

        table.innerHTML += `
            <tr>
                <td>${task.id}</td>
                <td>${task.title}</td>
                <td>
                    ${task.done ? "Selesai" : "Belum Selesai"}
                </td>
            </tr>
        `;
    });
}

loadTasks();