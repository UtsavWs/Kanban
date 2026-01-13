import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { ProjectContext } from '../Context/ProjectContext';


const ProjecrCard = ({projectdata}) => {
    const navigate = useNavigate();

    const {deleteProject} = useContext(ProjectContext);

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {projectdata.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {projectdata.description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => navigate(`/project/${projectdata.id}`)}>Visit</Button>
        <Button size="small" onClick={() => deleteProject(projectdata.id)}>Delete</Button>
      </CardActions>
    </Card>
  );
}
export default ProjecrCard;