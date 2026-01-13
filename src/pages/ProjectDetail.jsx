import { useParams } from "react-router-dom";
import { useContext, useState, useMemo } from "react";
import { ProjectContext } from "../Context/ProjectContext";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import Board from "../components/Board";
import ProjectTask from "../components/ProjectTask";
import { Button, Modal, Input } from "antd";
import AddTask from "../components/AddTask";

const ProjectDetail = () => {
  const [tab, setTab] = useState(0);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { id } = useParams();
  const { projects } = useContext(ProjectContext);

  const project = projects.find((p) => p.id === id);

  if (!project) return <h2 className="text-center mt-10">Project not found</h2>;

  const handleTabChange = (event, newValue) => setTab(newValue);

  const filteredTasks = useMemo(() => {
    if (!searchQuery) return project.tasks || [];
    const query = searchQuery.toLowerCase();
    return (project.tasks || []).filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
    );
  }, [searchQuery, project.tasks]);

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Title: {project.name}</h1>
      <p className="text-gray-600 mb-4">Description: {project.description}</p>
      <p className="text-gray-600 mb-4">Created on: {project.createdAt}</p>
      <p className="text-gray-600 mb-4">Id: {project.id}</p>


      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
        {tab===1 &&<Input
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:max-w-sm"
        />}
        <Button type="primary" onClick={() => setIsTaskModalOpen(true)}>
          Add Task
        </Button>
      </div>

      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
        <Tabs value={tab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
          <Tab label="Board" />
          <Tab label="Tasks" />
        </Tabs>
      </Box>

      <div className="overflow-x-auto">
        {tab === 0 && <Board project={{ ...project, tasks: filteredTasks }} />}
        {tab === 1 && <ProjectTask project={{ ...project, tasks: filteredTasks }} />}
      </div>

      <Modal
        title="Add Task"
        open={isTaskModalOpen}
        onCancel={() => setIsTaskModalOpen(false)}
        footer={null}
      >
        <AddTask projectId={project.id} onClose={() => setIsTaskModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default ProjectDetail;
