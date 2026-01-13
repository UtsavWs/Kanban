import React, { useContext } from "react";
import {
  DndContext,
  closestCenter,
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ProjectContext } from "../Context/ProjectContext";

const columns = [
  { id: "todo", title: "Todo" },
  { id: "inProgress", title: "In Progress" },
  { id: "inTesting", title: "In Testing" },
  { id: "done", title: "Done" },
];

const TaskCard = ({ task }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "task",
      columnId: task.status,
    },
  });



  const Taskstyle = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={Taskstyle}
      {...attributes}
      {...listeners}
      className="p-3 rounded h-fit flex flex-col bg-gray-100 shadow-sm border-gray-300 border"
    >
      <h5 className="font-medium">{task.title}</h5>
      <p className="text-sm text-gray-600">{task.description}</p>
      <div className="flex justify-between">
        <p className="text-sm text-gray-400">ID: {task.id}</p>
        <p className="text-sm text-gray-400">Created On: {task.createdAt}</p>
      </div>
    </div>

  );
};

const Column = ({ column, tasks }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: {
      type: "column",
      columnId: column.id,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={`p-3 rounded min-h-[200px] flex flex-col bg-gray-100 shadow-md ${isOver ? "bg-blue-100" : "bg-gray-100"
        }`}
    >
      <h4 className="font-semibold mb-3 text-center flex items-center justify-between">
        <span>{column.title}</span>
        <span className="text-sm bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </h4>

      <div className="flex-1 overflow-y-auto max-h-[420px] space-y-2">
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
};

const Board = ({ project }) => {
  const { updateTaskStatus } = useContext(ProjectContext);

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeTaskId = active.id;
    const sourceColumn = active.data.current.columnId;
    const destinationColumn = over.data.current?.columnId || over.id;

    if (sourceColumn !== destinationColumn) {
      updateTaskStatus(project.id, Number(activeTaskId), destinationColumn);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-4">Kanban Board</h3>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto">
          {columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              tasks={
                project.board[column.id]?.map((task) => ({
                  ...task,
                  status: column.id,
                })) || []
              }
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
};

export default Board;
