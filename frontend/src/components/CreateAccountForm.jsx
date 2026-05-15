import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import { UserApiStore } from '../api/ApiStore';
import AIChatBox from './AIChatBox';

const CreateAccountForm = () => {
    const { createNewAccount, loading, fetchMyAccounts } = UserApiStore();
    const [formData, setFormData] = useState({ accountname: '', credit: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createNewAccount(formData.accountname, formData.credit);
            setFormData({ accountname: '', credit: '' });
            fetchMyAccounts(); 
        } catch (error) {
            console.error("Failed to create account", error);
        }
    };

    return (
        <Paper sx={{ p: 2, mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Create New Account</Typography>
            <Box 
                component="form" 
                onSubmit={handleSubmit}
                sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}
            >
                <TextField
                    label="Account Name"
                    variant="outlined"
                    size="small"
                    value={formData.accountname}
                    onChange={(e) => setFormData({ ...formData, accountname: e.target.value })}
                    required
                />
                <TextField
                    label="Initial Credit"
                    type="number"
                    variant="outlined"
                    size="small"
                    value={formData.credit}
                    onChange={(e) => setFormData({ ...formData, credit: e.target.value })}
                    required
                />
                <Button 
                    type="submit" 
                    variant="contained" 
                    disabled={loading}
                    sx={{ height: '40px' }}
                >
                    {loading ? 'Adding...' : 'Add Account'}
                </Button>
            </Box>
            <AIChatBox/>
        </Paper>
    );
};

export default CreateAccountForm;