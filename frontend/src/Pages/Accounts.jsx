import { 
  Table, TableBody, TableCell, TableContainer, TableHead, 
  TableRow, Paper, Typography, Box, CircularProgress, 
  Button,
  IconButton,
} from '@mui/material';
import { UserApiStore } from '../api/ApiStore';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CreateAccountForm from '../components/CreateAccountForm';
import Navbar from '../components/Navbar';
import { Trash2 } from 'lucide-react';
import AIChatBox from '../components/AIChatBox';

const Accounts = () => {

    const { fetchMyAccounts,deleteAccount ,accounts ,loading } = UserApiStore();
    const navigate = useNavigate();

    useEffect(() => {
        fetchMyAccounts();
    }, [fetchMyAccounts])

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5}}><CircularProgress sx={{color:"black"}} /></Box> 
    }

    const handleDeleteAccount = async (e) => {
        await deleteAccount(e)
        navigate(0);
    } 


  return (
<Box sx={{ p: 10 }} >
    <Box>
        <Navbar/>
    </Box>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Accounts</Typography>
            <CreateAccountForm/>
            <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <Table>
                    <TableHead sx={{ bgcolor: 'white' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>accountId</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Account Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Credit</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }} align="center">Delete</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }} align="center">Charts</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {accounts.map((account) => (
                            <TableRow key={account.accountId} hover>
                                <TableCell>{account.accountId}</TableCell>
                                <TableCell>{account.accountname}</TableCell>
                                <TableCell>{account.credit}</TableCell>
                                <TableCell>
                                    <IconButton sx={{ left: 90 }}  onClick={() => handleDeleteAccount(account.accountId)} >
                                        <Trash2 color='rgb(207, 35, 22)' />
                                    </IconButton>
                                </TableCell>
                                <TableCell align="center">
                                    <Button 
                                        variant="contained" 
                                        size="small"
                                        onClick={() => navigate(`/charts/${account.accountId}`)} // Navigate on click
                                    >
                                        View Charts
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <AIChatBox/>
        </Box>
  )
}

export default Accounts