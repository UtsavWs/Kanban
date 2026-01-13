import React, { useContext, useState } from "react";
import { Modal, Input, Button } from "antd";
import { ProjectContext } from "../Context/ProjectContext";

const CreateProject = ({ open, onClose }) => {
  const { addProject } = useContext(ProjectContext);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = () => {
    if (!name.trim() || !description.trim()) {
      alert("All fields are required");
      return;
    }
    
    addProject({
      name,
      description,
    });

    setName("");
    setDescription("");

    onClose();
  };

  return (
    <Modal
      title="Create Project"
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        
        <label>Project Name</label>
        <Input
          placeholder="Enter project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Description</label>
        <Input.TextArea
          rows={3}
          placeholder="Enter project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <Button type="primary" onClick={handleCreate}>
          Create Project
        </Button>
      </div>
    </Modal>
  );
};

export default CreateProject;
