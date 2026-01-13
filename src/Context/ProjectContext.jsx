import { nanoid } from "nanoid";
import { createContext, useEffect, useState } from "react";

export const ProjectContext = createContext();

export const ProjectContextProvider = ({ children }) => {
  const [projects, setProjects] = useState(() => {
    const storedProjects = localStorage.getItem("projects");
    return storedProjects ? JSON.parse(storedProjects) : [];
  });

  const addProject = (projectData) => {
    const newProject = {
      id: nanoid(),
      name: projectData.name,
      description: projectData.description,
      createdAt: new Date().toDateString(),
      tasks: [],
      board: {
        todo: [],
        inProgress: [],
        inTesting: [],
        done: [],
      },
    };

    setProjects((prev) => [...prev, newProject]);
  };

  const deleteProject = (projectId) => {
    setProjects((prev) => prev.filter((project) => project.id !== projectId));
  }

  const addTask = (projectId, taskData) => {
    const newTask = {
      id: Date.now(),
      title: taskData.title,
      description: taskData.description,
      priority: taskData.priority,
      status: "todo",
      createdAt: new Date().toDateString(),
    };

    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? {
            ...project,
            tasks: [...project.tasks, newTask],
            board: {
              ...project.board,
              todo: [...project.board.todo, newTask],
            },
          }
          : project
      )
    );
  };

  const updateTaskPriority = (projectId, taskId, newPriority) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) return project;

        const updatedTasks = project.tasks.map((task) =>
          task.id === taskId ? { ...task, priority: newPriority } : task
        );

        return {
          ...project,
          tasks: updatedTasks,
        };
      })
    );
  };


  const updateTaskStatus = (projectId, taskId, newStatus) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) return project;

        const updatedTasks = project.tasks.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        );

        const board = {
          todo: [],
          inProgress: [],
          inTesting: [],
          done: [],
        };

        updatedTasks.forEach((task) => {
          board[task.status]?.push(task);
        });

        return {
          ...project,
          tasks: updatedTasks,
          board,
        };
      })
    );
  };


  const editTask = (projectId, taskId, updatedTitle, updatedDescription) => {
    setProjects((prevProjects) =>

      prevProjects.map((project) => {
        if (project.id !== projectId) return project;

        const updatedTasks = project.tasks.map((task) =>
          task.id === taskId
            ? { ...task, title: updatedTitle, description: updatedDescription }
            : task
        );

        const board = {
          todo: [],
          inProgress: [],
          inTesting: [],
          done: [],
        };

        updatedTasks.forEach((task) => {
          board[task.status]?.push(task);
        });

        return {
          ...project,
          tasks: updatedTasks,
          board,
        };
      })
    );
  };

  const deleteTask = (projectId, taskId) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) return project;

        const updatedTasks = project.tasks.filter((task) => task.id !== taskId);

        const board = {
          todo: [],
          inProgress: [],
          inTesting: [],
          done: [],
        };

        updatedTasks.forEach((task) => {
          board[task.status]?.push(task);
        });

        return {
          ...project,
          tasks: updatedTasks,
          board,
        };
      })
    );
  };


  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        addTask,
        updateTaskPriority,
        updateTaskStatus,
        editTask,
        deleteTask,
        deleteProject
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
