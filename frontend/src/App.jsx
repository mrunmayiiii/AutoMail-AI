import  React from 'react'
import  { Container, Typography, TextField, Button, Box, CircularProgress } from '@mui/material'  
import {useState} from 'react'
import  axios from 'axios'
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
function App() {

const [emailContent,setEmailContent] = React.useState('')
const [tone,setTone] = React.useState('')
const [GeneratedReply ,setGeneratedReply] = React.useState('')
const [loading,setLoading] = React.useState(false)

const handleSubmit = async () => {
  setLoading(true)
  try {
    const response = await axios.post("http://localhost:8080/api/email/generate",{
      emailContent,
      tone
    });
    setGeneratedReply(response.data.reply==='string' 
      ? response.data.reply : JSON.stringify(response.data));
     
  
  } catch (error) {
    console.error('Error generating reply:', error);
  } 
  finally{
    setLoading(false);
  }
};


return (
   <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom >
        Email Reply Generator
      </Typography>

      <Box sx={{mx:3}}>
        <TextField
        fullWidth
        multiline
        rows={6}
        label="Original Email Content"
        variant="outlined"
        value={emailContent || ''}
        onChange={(e)=> setEmailContent(e.target.value)}
      sx={{mb:2}}
      />
            <FormControl fullWidth>
                <InputLabel>tone(Optional)</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  value={tone || ''}
                  sx={{mb:2}}
                  label="tone (Optional)"
                  onChange={(e) => setTone(e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="Professional">Professional</MenuItem>
                  <MenuItem value="Casual">Casual</MenuItem>
                  <MenuItem value="Friendly">Friendly</MenuItem>

                </Select>
              </FormControl>
      
      <Button sx={{mb:2}} variant="contained" onClick={handleSubmit} disabled={!emailContent || loading}>
        {loading ? <CircularProgress size ={24}/> :"Generate Reply"}
       
      </Button>
      </Box>
      <Box sx={{mx:3}}>
        <TextField
        fullWidth
        multiline
        rows={6}
        variant="outlined"
        value={GeneratedReply || ''}
          InputProps={{ readOnly: true, }}
        sx={{mb:2}}
      />
          <Button 
          sx={{mb:2}}
          variant="outlined"
          onClick={() => navigator.clipboard.writeText(GeneratedReply)}
          >
            Copy Reply
          </Button>
      </Box>
   </Container>
  )
}

export default App
