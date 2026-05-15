import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import { UserApiStore } from '../api/ApiStore';
import { useParams } from 'react-router-dom';
import AIChatBox from './AIChatBox';

const CreateChartForm = () => {
    const { accountId } = useParams();
    const { addChart, loading, fetchChartsByAccount } = UserApiStore();
    const [formData, setFormData] = useState({ tname: '', amount: '', description: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addChart(accountId, formData.amount, formData.description, formData.tname);
            setFormData({ tname: '', amount: '', description: '' });
            fetchChartsByAccount(accountId);
        } catch (error) {
            console.error("Failed to add chart", error);
        }
    };

    return (
        <Paper sx={{ p: 2, mb: 4, bgcolor: '#f9f9f9' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Add Transaction (Chart)</Typography>
            <Box 
                component="form" 
                onSubmit={handleSubmit}
                sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}
            >
                <TextField
                    label="Title"
                    variant="outlined"
                    size="small"
                    value={formData.tname}
                    onChange={(e) => setFormData({ ...formData, tname: e.target.value })}
                    required
                />
                <TextField
                    label="Amount"
                    type="number"
                    variant="outlined"
                    size="small"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    required
                />
                <TextField
                    label="Description"
                    variant="outlined"
                    size="small"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                <Button 
                    type="submit" 
                    variant="contained" 
                    color="secondary"
                    disabled={loading}
                    sx={{ height: '40px' }}
                >
                    {loading ? 'Saving...' : 'Add Chart'}
                </Button>
            </Box>
            <AIChatBox/>
        </Paper>
    );
};

export default CreateChartForm;