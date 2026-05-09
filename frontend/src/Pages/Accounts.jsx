import { 
  Table, TableBody, TableCell, TableContainer, TableHead, 
  TableRow, Paper, Typography, Box, CircularProgress, 
  Button,
} from '@mui/material';
import { UserApiStore } from '../api/ApiStore';
import { useEffect } from 'react';

const Accounts = () => {

    const { fetchMyAccounts ,accounts ,loading } = UserApiStore();

    useEffect(() => {
        fetchMyAccounts();
    }, [fetchMyAccounts])

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5}}><CircularProgress sx={{color:"black"}} /></Box> 
    }


  return (
    <Box sx={{ p: 4 }} >
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Accounts</Typography>

              <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'white' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>accountId</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>accountname Plate</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>credit</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}><Button>Charts</Button></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {accounts.map((account) => (
              <TableRow key={account.accountId} hover>
                <TableCell>
                  <Typography variant="subtitle2">{account.accountId}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="grey">{account.accountname}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="grey">{account.credit}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="grey">{account.credit}</Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default Accounts
