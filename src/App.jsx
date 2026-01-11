import UserCard from "./components/UserCard"
import delete_icon from '../src/assets/delete.png'
import tick from '../src/assets/tick.png';
import todo_icon from '../src/assets/todo_icon.png';

function App() {

  return (
    <div className="flex gap-20">
      <UserCard name="Shivam choudhary" image={delete_icon} desc="shivam"/>
      <UserCard name="Balram choudhary" image={tick} desc="balram"/>
      <UserCard name="ishika choudhary" image={tick} desc="ishika"/>
    </div>
  );
}

export default App
