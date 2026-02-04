import React, {createContext, useEffect, useState} from "react";
import api from "../api/api";

export const GoalContext = createContext();

export const GoalProvider = ({children}) => {
    const [goals, setGoals] = useState([]);
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [updateId, setUpdateId] = useState(null);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await api.get("/api/users/tasks");
                setGoals(res.data);
            } catch (err) {
                console.error("Failed to fetch tasks", err);
            }
        };

        fetchTasks();
    }, []);

    const value = {
        goals,
        setGoals,
        title,
        setTitle,
        desc,
        setDesc,
        updateId,
        setUpdateId,
    };

    return (
        <GoalContext.Provider value={value}>
            {children}
        </GoalContext.Provider>
    );
};

export default GoalProvider;
