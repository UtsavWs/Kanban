import { useState, useContext } from "react";
import { ProjectContext } from "../Context/ProjectContext";
import { Input, Button, Select } from "antd";

const AddTask = ({ projectId, onClose }) => {
  const { addTask } = useContext(ProjectContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleAddTask = () => {
    if (!title.trim() || !description.trim()) return;

    addTask(projectId, {
      title,
      description,
      priority,
    });

    onClose();
    setTitle("");
    setDescription("");
    setPriority("medium");
  };

  return (
    <div className="flex flex-col gap-3">
      <Input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Input.TextArea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Select
        value={priority}
        onChange={setPriority}
        options={[
          { value: "low", label: "Low" },
          { value: "medium", label: "Medium" },
          { value: "high", label: "High" },
        ]}
      />

      <Button type="primary" onClick={handleAddTask}>
        Add Task
      </Button>
    </div>
  );
};

export default AddTask;

