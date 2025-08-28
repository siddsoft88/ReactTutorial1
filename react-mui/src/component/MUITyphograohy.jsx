import {Typography} from '@mui/material';
import {createRoot } from 'react-dom/client';

 export default function MUITypography() {
  return (
    <div>
      <Typography variant="h1">Heading 1</Typography>
      <Typography variant="h2">Heading 2</Typography>
      <Typography variant="h3">Heading 3</Typography>
      <Typography variant="h4">Heading 4</Typography>
      <Typography variant="h5">Heading 5</Typography>
      <Typography variant="h6">Heading 6</Typography>
     <Typography variant="subtitle1">subtitle1 6</Typography>

      <Typography variant="subtitle2">subtitle2 6</Typography>
          <Typography variant="body1">Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum, minima.</Typography>
                <Typography variant="body2">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Totam, delectus.</Typography>

    </div>
  );
}

createRoot(document.getElementById("root")).render(<MUITypography />);
