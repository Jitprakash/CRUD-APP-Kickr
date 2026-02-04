import React, {useContext} from "react";
import {GoalContext} from "../context/GoalContext.jsx";
import Swal from "sweetalert2";
import api from "../api/api";

const GoalCard = ({goal}) => {
    const {goals, setGoals, setTitle, setDesc, setUpdateId} =
        useContext(GoalContext);

    const initiateFormValues = () => {
        setTitle(goal.title);
        setDesc(goal.desc);
        setUpdateId(goal.id);
    };

    const deleteGoal = async () => {
        const result = await Swal.fire({
            title: "Are you sure you want to delete?",
            showDenyButton: true,
            confirmButtonText: "Delete",
            denyButtonText: `Don't delete`,
        });

        if (result.isConfirmed) {
            try {
                const res = await api.delete(`/api/users/task/${goal.id}`);

                setGoals(res.data);

                Swal.fire("Task deleted!", "", "success");
            } catch (err) {
                console.error(err);
                Swal.fire("Failed to delete task", "", "error");
            }
        }
    };

    return (
        <div className="bg-blue-200 px-2 py-1 border border-blue-400 rounded-lg flex flex-col gap-1">
            <p className="font-semibold text-xl">{goal.title}</p>
            <p className="text-gray-600">{goal.desc}</p>
            <div className="flex gap-2">
                <button onClick={initiateFormValues}>🖋️</button>
                <button onClick={deleteGoal}>🗑️</button>
            </div>
        </div>
    );
};

export default GoalCard;
