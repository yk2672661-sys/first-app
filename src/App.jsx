import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();

    if (!title.trim() && !details.trim()) return;

    setTask((prev) => [...prev, { title, details }]);

    // Inputs reset karna
    setTitle("");
    setDetails("");
  };

  const deletenote = (idx) => {
    setTask((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <form
          onSubmit={submithandler}
          className="flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Create a Note
            </h1>
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
              Draft Mode
            </span>
          </div>

          <input
            type="text"
            placeholder="Enter your heading..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-5 py-4 text-lg text-white outline-none transition duration-200 placeholder:text-zinc-600 focus:border-blue-500 focus:bg-zinc-950 focus:ring-4 focus:ring-blue-500/10"
            value={title}
            onChange={(e) => setTitle(e.target.value)}/>

          <textarea
            placeholder="Enter your details..."
            className="h-40 w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950/60 px-5 py-4 text-lg text-white outline-none transition duration-200 placeholder:text-zinc-600 focus:border-blue-500 focus:bg-zinc-950 focus:ring-4 focus:ring-blue-500/10"
            value={details}
            onChange={(e) => setDetails(e.target.value)}/>
          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-5 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:bg-blue-500 hover:shadow-blue-500/30 active:scale-[0.99]">+ Add Note</button>
        </form>
        <div className="mt-10">
          <h2 className="text-3xl font-bold text-white">Recent Notes</h2>
          {task.length === 0 ? (
            <p className="mt-4 text-zinc-500">Abhi koi note nahi hai.</p>
          ) : (
            <div
              className="mt-6 flex w-full flex-nowrap gap-5 overflow-x-auto pb-4 
                         [&::-webkit-scrollbar]:h-2 
                         [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-zinc-900 
                         [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-zinc-700 
                         hover:[&::-webkit-scrollbar-thumb]:bg-zinc-500">
              {task.map((elem, idx) => (
                <div
                  key={idx}
                  className="flex h-64 w-52 shrink-0 flex-col justify-between rounded-xl bg-white p-4 text-black shadow-lg">
                  <div className="overflow-y-auto pr-1">
                    <h3 className="break-words text-lg font-bold leading-tight">
                      {elem.title || "Untitled"}
                    </h3>
                    <p className="mt-2 break-words text-sm font-medium text-gray-700">
                      {elem.details}
                    </p>
                  </div>
                  <button
                    onClick={() => deletenote(idx)}
                    className="mt-3 w-full cursor-pointer rounded bg-red-600 py-1.5 text-xs font-bold text-white transition duration-150 hover:bg-red-700 active:scale-95">Delete</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;