package com.example.financeTracker.Service;

import com.example.financeTracker.Repositors.AccountRepository;
import com.example.financeTracker.Repositors.ChartsRepository;
import com.example.financeTracker.moduls.Charts;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChartsService {

    @Autowired
    private final ChartsRepository chartsRepository;

    public ChartsService(ChartsRepository chartsRepository) {
        this.chartsRepository = chartsRepository;
    }

    @Transactional
    public Charts CreateChart(Charts newChart) {
        return chartsRepository.save(newChart);
    }

    public List<Charts> AllCharts() {
        return chartsRepository.findAll();
    }

    public Charts updateChart(Charts newChart,Integer id) {
        newChart.setChartId(id);
        return chartsRepository.save(newChart);
    }
}
