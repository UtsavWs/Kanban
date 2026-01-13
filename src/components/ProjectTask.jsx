import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Typography,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useContext, useState } from "react";
import { ProjectContext } from "../Context/ProjectContext";

const ProjectTask = ({ project }) => {
  const { updateTaskPriority, updateTaskStatus, editTask, deleteTask } = useContext(ProjectContext);

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editFormData, setEditFormData] = useState({ title: "", description: "" });

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditFormData({ title: task.title, description: task.description });
  };

  const saveEdit = (taskId) => {
    editTask(project.id, taskId, editFormData.title, editFormData.description);
    setEditingTaskId(null);
  };

  const tasks = project.tasks || [];
  const isMobile = useMediaQuery("(max-width:600px)");

  if (tasks.length === 0) {
    return <Typography variant="body1" color="text.secondary" sx={{ mt: 4 }}>No tasks added yet.</Typography>;
  }

  return (
    <TableContainer component={Paper} sx={{ mt: 4, overflowX: "auto" }}>
      <Table size={isMobile ? "small" : "medium"}>
        <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
          <TableRow>
            <TableCell><Typography fontWeight="bold">ID</Typography></TableCell>
            <TableCell><Typography fontWeight="bold">Title</Typography></TableCell>
            {!isMobile && <TableCell><Typography fontWeight="bold">Description</Typography></TableCell>}
            <TableCell><Typography fontWeight="bold">Priority</Typography></TableCell>
            <TableCell><Typography fontWeight="bold">Status</Typography></TableCell>
            {!isMobile && <TableCell><Typography fontWeight="bold">Created At</Typography></TableCell>}
            <TableCell><Typography fontWeight="bold">Actions</Typography></TableCell>
          </TableRow>
        </TableHead>
        
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id} hover>
              <TableCell>{task.id}</TableCell>
              <TableCell>
                {editingTaskId === task.id ? (
                  <input
                    type="text"
                    value={editFormData.title}
                    onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                    }}
                  />
                ) : (
                  <Typography>{task.title}</Typography>
                )}
              </TableCell>

              {!isMobile && (
                <TableCell>
                  {editingTaskId === task.id ? (
                    <input
                      type="text"
                      value={editFormData.description}
                      onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        border: "1px solid #ccc",
                      }}
                    />
                  ) : (
                    <Typography>{task.description}</Typography>
                  )}
                </TableCell>
              )}

              <TableCell>
                <Select
                  size="small"
                  value={task.priority}
                  onChange={(e) => updateTaskPriority(project.id, task.id, e.target.value)}
                  sx={{ minWidth: 100 }}
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </Select>
              </TableCell>

              <TableCell>
                <Select
                  size="small"
                  value={task.status}
                  onChange={(e) => updateTaskStatus(project.id, task.id, e.target.value)}
                  sx={{ minWidth: 120 }}
                >
                  <MenuItem value="todo">Todo</MenuItem>
                  <MenuItem value="inProgress">In Progress</MenuItem>
                  <MenuItem value="inTesting">In Testing</MenuItem>
                  <MenuItem value="done">Done</MenuItem>
                </Select>
              </TableCell>

              {!isMobile && <TableCell>{task.createdAt}</TableCell>}

              <TableCell>
                <Stack direction="row" spacing={1}>
                  {editingTaskId === task.id ? (
                    <Button size="small" variant="contained" color="primary" onClick={() => saveEdit(task.id)}>
                      Save
                    </Button>
                  ) : (
                    <Button size="small" variant="outlined" color="primary" onClick={() => startEditing(task)}>
                      Edit
                    </Button>
                  )}
                  <Button
                    size="small"
                    variant="outlined"
                    color="secondary"
                    onClick={() => deleteTask(project.id, task.id)}
                  >
                    Delete
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProjectTask;
