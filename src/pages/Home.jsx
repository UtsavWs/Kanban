import ProjecrCard from '../components/ProjectCard';
import { useContext } from 'react';
import { ProjectContext } from '../Context/ProjectContext';

const Home = () => {
  const { projects } = useContext(ProjectContext);
  return (
    <>
      <div className='w-full h-screen'>
        <div className='container mx-auto'>
          <div className='m-8 w-full grid grid-cols-4 gap-7 p-7'>
            {projects.length > 0 ? (
              projects.map((project) => (
                <ProjecrCard key={project.id} projectdata={project} />
              ))
            ) : (
              <h2 style={{ color: "white" }}>No movies found</h2>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;