import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { UserApiStore } from '../api/ApiStore';
import { Box, Typography, CircularProgress, Paper, ListItem, ListItemText, IconButton } from '@mui/material';
import CreateChartForm from './CreateChartForm';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import AIChatBox from './AIChatBox';

const ChartsView = () => {
    const { accountId } = useParams();
    const { fetchChartsByAccount ,deleteChart , charts, loading } = UserApiStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (accountId) {
            fetchChartsByAccount(accountId);
        }
    }, [accountId, fetchChartsByAccount]);

    const handleDeleteChart = async (chartId) => {
        await deleteChart(chartId);
        navigate(0)
    }

    if (loading) {
        return <CircularProgress />;
    }


    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h5">Charts for Account {accountId}</Typography>
            <CreateChartForm />
            <Paper sx={{ mt: 2 }}>
                {charts.length > 0 ? (
                    charts.map((chart) => (
                        <ListItem key={chart.chartId} divider>
                            <ListItemText 
                                primary={chart.tname} 
                                secondary={`${chart.description} - Amount: ${chart.amount}`} 
                            />
                            <ListItemText>
                                <IconButton onClick={() => handleDeleteChart(chart.chartId)} >
                                    <Trash2 color='rgb(207, 35, 22)' />
                                </IconButton>
                            </ListItemText>
                        </ListItem>
                    ))
                ) : (
                    <Typography sx={{ p: 2 }}>No charts found for this account.</Typography>
                )}
            </Paper>
            <AIChatBox/>
        </Box>
    );
};

export default ChartsView;