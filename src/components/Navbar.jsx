import React, { useContext, useState } from "react";
import { Button, Drawer, Space } from "antd";
import CreateProject from "./CreateProject";
import { ProjectContext } from "../Context/ProjectContext";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { PanelLeftClose, PanelLeftOpen, Plus } from "lucide-react";
import ProfileMenu from "./ProfileMenu";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const { projects } = useContext(ProjectContext);
  const navigate = useNavigate();

  return (
    <>
      <nav className="w-full bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <Button
                onClick={() => setOpen(true)}
                className="sm:hidden"
                type="text"
              >
                {open ? <PanelLeftOpen /> : <PanelLeftClose />}
              </Button>

              <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
                <svg
                  width="120"
                  height="35"
                  viewBox="0 0 340 100"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon
                    points="10,10 30,50 10,90 40,90 60,50 40,10"
                    className="fill-blue-400"
                  />
                  <rect x="60" y="10" className="h-20 w-2.5 fill-blue-400" />
                  <text
                    x="90"
                    y="65"
                    fill="#1F2937"
                    className="text-2xl sm:text-3xl font-bold font-mono"
                  >
                    Kanaban
                  </text>
                </svg>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                className="flex items-center space-x-1 text-sm sm:text-base"
                type="primary"
                onClick={() => setDialogOpen(true)}
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline ">Create Project</span>
              </Button>
              <CreateProject
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
              />

              <div className="relative">
                <button
                  className="w-9 h-9 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center focus:outline-none"
                  onClick={() => setProfileOpen((prev) => !prev)}
                >
                  U
                </button>
                <ProfileMenu open={profileOpen} setOpen={setProfileOpen} />
              </div>
            </div>
          </div>
        </div>

        <Drawer
          placement="left"
          onClose={() => setOpen(false)}
          open={open}
          size={240}
        >
          <div>
            <Accordion defaultExpanded>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1-content"
                id="panel1-header"
              >
                <Typography>Projects</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                  {projects && projects.length > 0 ? (
                    projects.map((project) => (
                      <Button
                        key={project.id}
                        type="text"
                        style={{ textAlign: "left" }}
                        block
                        onClick={() => {
                          navigate(`/project/${project.id}`);
                          setOpen(false);
                        }}
                      >
                        {project.name}
                      </Button>
                    ))
                  ) : (
                    <p>No projects yet</p>
                  )}
                </Typography>
              </AccordionDetails>
            </Accordion>
          </div>
        </Drawer>
      </nav>
    </>
  );
};

export default Navbar;
