import Nav from "../component/Nav.jsx";
import AddGoal from "../component/AddGoal.jsx";
import GoalList from "../component/GoalList.jsx";

const Home = () => {
    return (
        <div>
            <Nav/>
            <div className="h-screen w-screen flex gap-2 p-4">
                <div className="w-2/5 border-4 border-gray-500 p-4">
                    <AddGoal/>
                </div>
                <div className="w-3/5 border-4 border-gray-500 p-4">
                    <GoalList/>
                </div>
            </div>
        </div>
    );
};

export default Home;
