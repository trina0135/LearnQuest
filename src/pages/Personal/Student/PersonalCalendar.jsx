import TaskCalendarView from "../../../components/personal/student/calendar/TasksCalendarView";
import { v4 as uuidv4 } from "uuid";

// just to test -> connect to actual backend tasks later
const dummyTasks = {
  review: [
    { 
      id: uuidv4(), 
      title: "review C lectures", 
      date: "April 22, 2025", 
      done: true,
      xp: 50,
      priority: "chill",
      description: "Review all C programming lectures to prepare for the upcoming exam"
    },
    { 
      id: uuidv4(), 
      title: "catch up on cd lectures - flashcards for lec 7 forward", 
      date: "April 24, 2025", 
      done: true,
      xp: 75,
      priority: "urgent",
      description: "Create flashcards for CD lectures starting from lecture 7 to improve retention"
    },
  ],
  ihc: [
    { 
      id: uuidv4(), 
      title: "implement personal home", 
      date: "April 23, 2025", 
      done: true,
      xp: 100,
      priority: "urgent",
      description: "Design and implement the personal homepage interface for the IHC project"
    },
    { 
      id: uuidv4(), 
      title: "implement personal tasks interface", 
      date: "April 23, 2025", 
      done: true,
      xp: 120,
      priority: "urgent",
      description: "Create the task management interface with drag-and-drop functionality"
    },
    { 
      id: uuidv4(), 
      title: "implement personal calendar", 
      date: "April 23, 2025", 
      done: false,
      xp: 90,
      priority: "chill",
      description: "Develop the calendar component with event scheduling capabilities"
    },
    { 
      id: uuidv4(), 
      title: "implement personal clans interface", 
      date: "April 23, 2025", 
      done: true,
      xp: 80,
      priority: "chill",
      description: "Build the clans/groups management section of the application"
    },
    { 
      id: uuidv4(), 
      title: "implement clan chat", 
      date: "April 23, 2025", 
      done: false,
      xp: 110,
      priority: "urgent",
      description: "Develop real-time chat functionality for clan members"
    },
  ],
  bd: [
    { 
      id: uuidv4(), 
      title: "check out how to implement forms with flask + python", 
      date: "", 
      done: false,
      xp: 60,
      priority: "chill",
      description: "Research and practice form handling in Flask for the BD project"
    },
  ],
  cd: [
    { 
      id: uuidv4(), 
      title: "implement p2p network", 
      date: "April 21, 2025", 
      done: false,
      xp: 150,
      priority: "urgent",
      description: "Create the peer-to-peer network foundation for the CD final project"
    },
    { 
      id: uuidv4(), 
      title: "connect http server with p2p network", 
      date: "April 21, 2025", 
      done: false,
      xp: 130,
      priority: "urgent",
      description: "Integrate the HTTP server with the existing P2P network infrastructure"
    },
    { 
      id: uuidv4(), 
      title: "finish http server endpoint implementation (abstract)", 
      date: "April 21, 2025", 
      done: false,
      xp: 95,
      priority: "chill",
      description: "Complete the abstract endpoint implementation for the HTTP server"
    },
  ],
  labs: [
    { 
      id: uuidv4(), 
      title: "finish C lab", 
      date: "April 22, 2025", 
      done: true,
      xp: 70,
      priority: "urgent",
      description: "Complete all exercises and submit the C programming lab assignment"
    },
  ],
};

function PersonalCalendar() {
  return <TaskCalendarView tasks={dummyTasks} />;
}

export default PersonalCalendar