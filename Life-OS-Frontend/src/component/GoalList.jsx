import React, {useContext} from "react";
import GoalCard from "./GoalCard.jsx";
import {GoalContext} from "../context/GoalContext.jsx";

const GoalList = () => {
    const {goals} = useContext(GoalContext);
    return (
        <div>
            <h1 className={"text-5xl font-bold mb-5"}>All Goals</h1>
            <div className={"flex flex-col h-screen overflow-auto gap-2"}>
                {goals.map((goal) => (
                    <GoalCard goal={goal} key={goal.id}/>
                ))}
            </div>
        </div>
    );
};
export default GoalList;
