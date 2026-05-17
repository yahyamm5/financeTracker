import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { UserApiStore } from '../api/ApiStore';
import { Box, Typography, CircularProgress, Paper, ListItem, ListItemText, IconButton } from '@mui/material';
import CreateChartForm from './CreateChartForm';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react'; 
import { PieChart } from '@mui/x-charts/PieChart';
import Navbar from './Navbar';

const ChartsView = () => {
    const { accountId } = useParams();
    const { fetchChartsByAccount, deleteChart, charts, loading } = UserApiStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (accountId) {
            fetchChartsByAccount(accountId);
        }
    }, [accountId, fetchChartsByAccount]);

    const handleDeleteChart = async (chartId) => {
        await deleteChart(chartId);
        navigate(0);
    };

    if (loading) {
        return <CircularProgress />;
    }

    const totalChartAmount = charts.reduce((sum, chart) => sum + (chart.amount || 0), 0);

    const chartData = charts.map((chart) => ({
        id: chart.chartId,
        value: chart.amount || 0,
        label: chart.tname,
    }));

    return (
        <Box sx={{ p: 4 }}>
            <Box sx={{ mb: 4 }} >
                <Navbar/>
            </Box>
            <Typography variant="h5">Charts for Account {accountId}</Typography>
            <CreateChartForm />
            
            <Paper sx={{ mt: 2 }}>
                {charts.length > 0 ? (
                    charts.map((chart) => (
                        <ListItem key={chart.chartId} divider sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            py: 1.5
                            }}>
                            <ListItemText 
                                primary={chart.tname} 
                                secondary={`${chart.description} - Amount: ${chart.amount}`}
                                sx={{ m: 0 }} 
                            />
                            <Box>
                                <IconButton onClick={() => handleDeleteChart(chart.chartId)} >
                                    <Trash2 color='rgb(207, 35, 22)' />
                                </IconButton>
                            </Box>
                        </ListItem>
                    ))
                ) : (
                    <Typography sx={{ p: 2 }}>No charts found for this account.</Typography>
                )}
            </Paper>

            <Box
             sx={{ 
                mt: 4, 
                p: 2, 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                bgcolor: '#1976d2', 
                borderRadius: 2,
                boxShadow: '0px 2px 8px rgba(0,0,0,0.05)'
                }}>
                    <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 500 }}>
                        Totale:
                    </Typography>
                    <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                        ${totalChartAmount}
                    </Typography>
            </Box>

            {charts.length > 0 && (
                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', bgcolor: 'background.paper', p: 2, borderRadius: 1 }}>
                    <PieChart
                        series={[
                            {
                                data: chartData,
                            },
                        ]}
                        width={400}
                        height={200}
                    />
                </Box>
            )}
        </Box>
    );
};

export default ChartsView;