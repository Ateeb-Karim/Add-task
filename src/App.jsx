import React from "react";

export default function App() {
  const [title, setTitle] = React.useState("");
  const [detail, setDetail] = React.useState("");

  const [task, setTask] = React.useState([]);

  const handleSubmit = () => {
    const copyTask = [...task];
    copyTask.push({ title, detail });

    setTask(copyTask);
    setTitle("");
    setDetail("");
  };

  const handleDelete = (id) => {
    const taskPad = [...task];
    taskPad.splice(id, 1);
    setTask(taskPad);
  };

  return (
    <div className="h-screen w-full bg-gray-950 flex items-center justify-between p-4">
      <div className="h-screen w-1/2 bg-gray-950 flex items-center justify-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="flex flex-col bg-amber-300 p-4 rounded-2xl shadow-2xl"
        >
          <h2 className="text-center font-extrabold text-3xl uppercase mb-1">
            add task
          </h2>
          <input
            type="text"
            placeholder="enter text"
            className="border-2 rounded-3xl p-2 text-2xl outline-none m-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            type="text"
            placeholder="enter details"
            className="border-2 rounded-3xl p-2 text-2xl outline-none min-h-10"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          ></textarea>
          <button
            type="submit"
            className="bg-black text-white m-4 font-bold py-4 uppercase rounded-3xl active:scale-95 outlinep-none shadow-2xl"
          >
            add task
          </button>
        </form>
      </div>

      <div className="flex flex-col flex-wrap items-start justify-center h-screen w-1/2">
        <div className="bg-amber-300 p-4 rounded-2xl">
          <h2 className="uppercase font-bold text-4xl">task added recently</h2>
          <div className="flex flex-wrap items-center justify-center p-2 m-1">
            {task.map((item, idx) => {
              if (item === "") {
                return null;
              } else {
                return (
                  <div className="bg-black text-white w-fit rounded-3xl m-1 p-2 flex flex-wrap items-center justify-center">
                    <div
                      key={idx}
                      className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] m-1"
                    >
                      <div>
                        <h3 className="leading-tight text-lg font-bold">
                          {item.title}
                        </h3>
                        <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                          {item.detail}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          handleDelete(idx);
                        }}
                        className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white"
                      >
                        delete
                      </button>
                    </div>
                  </div>
                );
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
