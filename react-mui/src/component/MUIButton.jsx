import {createRoot} from 'react-dom/client';
import {Stack,Button} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

 function MUIButton() {
  return (
    <Stack spacing={2} >
    
        <Stack spacing={2} direction="row" sx={{m:2}}>
        <Button variant="contained" color="primary">
            Primary Button
        </Button>
        <Button variant="contained" color="secondary">
            Secondary Button
        </Button>
        <Button variant="outlined" color="error">
            Error Button
        </Button>
        <Button variant="text" color="info">
            Info Button
        </Button>
        </Stack>

        <Stack display="block" spacing={2} direction="row" sx={{m:2}}>
            <Button variant="contained" color="primary" size='small'>
                Primary Button
            </Button>
            <Button variant="contained" color="secondary" size='medium'>
                Secondary Button
            </Button>
            <Button variant="outlined" color="error" size='large'>
                Error Button
            </Button>
            <Button variant="text" color="info">
                Info Button
            </Button>
        </Stack>

        <Stack direction="row" spacing={2} sx={{m:2}}>
            <Button variant="contained" color="primary" endIcon={<SendIcon />} size='small'>
                Primary Button
            </Button>
            <Button variant="contained" color="secondary" endIcon={<SendIcon />} size='medium'>
                Secondary Button
            </Button>
            <Button variant="outlined" color="error" startIcon={<SendIcon />} size='large'>
                Error Button
            </Button>
            <Button variant="text" color="info">
                Info Button
            </Button>
        </Stack>
    </Stack>
  );
}

createRoot(document.getElementById("root")).render(<MUIButton />);
