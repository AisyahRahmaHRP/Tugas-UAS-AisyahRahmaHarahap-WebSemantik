const { randomUUID } = require("crypto");

const tasks = [
  {
    id: "1",
    title: "Belajar Express",
    done: false,
    createdAt: Date.now()
  },
  {
    id: "2",
    title: "Belajar NodeJS",
    done: false,
    createdAt: Date.now()
  },
  {
    id: "3",
    title: "Mengerjakan UAS",
    done: false,
    createdAt: Date.now()
  }
];

exports.list = ({
  page = 1,
  pageSize = 10,
  q = "",
  done
}) => {

  let result = [...tasks];

  if (q) {
    result = result.filter(task =>
      task.title.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (done !== undefined) {
    result = result.filter(task =>
      task.done === (done === "true")
    );
  }

  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return result.slice(start, end);
};

exports.findById = (id) =>
  tasks.find((t) => t.id === id);

exports.create = ({ title }) => {

  const task = {
    id: randomUUID(),
    title,
    done: false,
    createdAt: Date.now()
  };

  tasks.unshift(task);

  return task;
};

exports.update = (id, payload) => {

  const task = tasks.find(
    (item) => item.id === id
  );

  if (!task) return null;

  if (payload.title !== undefined) {
    task.title = payload.title;
  }

  if (payload.done !== undefined) {
    task.done = payload.done;
  }

  return task;
};

exports.remove = (id) => {

  const index = tasks.findIndex(
    (item) => item.id === id
  );

  if (index === -1) return null;

  return tasks.splice(index, 1)[0];
};