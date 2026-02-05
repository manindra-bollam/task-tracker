import { TaskHistory } from "../data/mockData";

export const TaskHistoryService = {
  // Get all history for a task
  getTaskHistory: (taskId: number): TaskHistory[] => {
    try {
      const history = localStorage.getItem(`task_history_${taskId}`);
      return history ? JSON.parse(history) : [];
    } catch {
      return [];
    }
  },

  // Add a history entry
  addHistoryEntry: (
    taskId: number,
    userId: string,
    userName: string,
    userAvatar: string,
    action: string,
    field?: string,
    oldValue?: string,
    newValue?: string,
  ) => {
    try {
      const history = TaskHistoryService.getTaskHistory(taskId);
      const entry: TaskHistory = {
        id: `history_${Date.now()}`,
        taskId,
        userId,
        userName,
        userAvatar,
        action,
        field,
        oldValue,
        newValue,
        timestamp: new Date().toISOString(),
      };
      history.unshift(entry); // Add to beginning (newest first)
      localStorage.setItem(`task_history_${taskId}`, JSON.stringify(history));
      return entry;
    } catch (err) {
      console.error("Failed to add history entry:", err);
      return null;
    }
  },

  // Get formatted history for display
  getFormattedHistory: (taskId: number) => {
    const history = TaskHistoryService.getTaskHistory(taskId);
    return history.map((entry) => ({
      ...entry,
      date: new Date(entry.timestamp).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      time: new Date(entry.timestamp).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      displayText: formatHistoryText(entry),
    }));
  },
};

// Format history entry into readable text
function formatHistoryText(entry: TaskHistory): string {
  if (entry.field === "assignee") {
    return `assigned to ${entry.newValue}`;
  } else if (entry.field === "status") {
    return `changed status from ${entry.oldValue} to ${entry.newValue}`;
  } else if (entry.field === "priority") {
    return `changed priority from ${entry.oldValue} to ${entry.newValue}`;
  } else if (entry.field === "title") {
    return `changed title`;
  } else if (entry.field === "description") {
    return `updated description`;
  } else if (entry.action === "created") {
    return "created the task";
  } else if (entry.action === "updated") {
    return "updated the task";
  }
  return entry.action;
}
