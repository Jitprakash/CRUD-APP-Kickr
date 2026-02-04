import React, {useContext} from "react";
import {toast} from "react-toastify";
import {GoalContext} from "../context/GoalContext.jsx";
import api from "../api/api";

const AddGoal = () => {
    const {
        goals,
        setGoals,
        title,
        setTitle,
        desc,
        setDesc,
        updateId,
        setUpdateId,
    } = useContext(GoalContext);

    const addGoal = async (e) => {
        e.preventDefault();

        if (!title || !desc) {
            toast.error("All fields are required");
            return;
        }

        try {
            const res = await api.post("/api/users/task", {
                title,
                desc,
            });

            setGoals(res.data);
            toast.success("Task added successfully!");
            setTitle("");
            setDesc("");
        } catch (err) {
            console.error(err);
            toast.error("Failed to add task");
        }
    };

    const updateGoal = async (e) => {
        e.preventDefault();

        try {
            const res = await api.put(`/api/users/task/${updateId}`, {
                title,
                desc,
            });

            setGoals(res.data);
            toast.success("Task updated successfully!");

            setTitle("");
            setDesc("");
            setUpdateId(null);
        } catch (err) {
            console.error(err);
            toast.error("Failed to update task");
        }
    };

    return (
        <div>
            <h1 className="text-5xl font-bold">
                {updateId ? "Update Task" : "Add New Task"}
            </h1>

            <form
                onSubmit={(e) => {
                    if (updateId) {
                        updateGoal(e);
                    } else {
                        addGoal(e);
                    }
                }}
                className="mt-5 px-3 py-2 flex flex-col bg-blue-100 gap-3 rounded-2xl"
            >
                <p className="font-semibold text-gray-700">Title</p>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border rounded px-2 py-1"
                />

                <p className="font-semibold text-gray-700">Description</p>
                <textarea
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    rows={4}
                    className="border rounded px-2 py-2 h-32"
                />

                <div className="flex gap-3">
                    <input
                        type="submit"
                        value={updateId ? "Update Task" : "Add Task"}
                        className="bg-blue-700 px-2 py-1 cursor-pointer rounded text-white"
                    />
                    {updateId && (
                        <button
                            type="button"
                            onClick={() => {
                                setUpdateId(null);
                                setTitle("");
                                setDesc("");
                            }}
                            className="bg-red-700 px-2 py-1 rounded text-white"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default AddGoal;
