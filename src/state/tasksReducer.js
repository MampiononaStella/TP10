export function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [
        {
          id: action.id,
          title: action.title,
          priority: action.priority,
          done: false,
        },
        ...tasks,
      ];
    case "toggled":
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done } : t,
      );
    case "edited":
      return tasks.map((t) =>
        t.id === action.id ? { ...t, title: action.title } : t,
      );
    case "deleted":
      return tasks.filter((t) => t.id !== action.id);
    case "clearedDone":
      return tasks.filter((t) => !t.done);
    case "restored": {
      const copy = [...tasks];
      copy.splice(action.index, 0, action.task);
      return copy;
    }
    default:
      throw new Error(`Action inconnue : ${action.type}`);
  }
}
