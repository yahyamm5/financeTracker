package com.example.financeTracker.Service;

import com.example.financeTracker.DTO.ChartsDTO;
import com.example.financeTracker.Repositors.AccountRepository;
import com.example.financeTracker.Repositors.ChartsRepository;
import com.example.financeTracker.moduls.Account;
import com.example.financeTracker.moduls.Charts;
import com.example.financeTracker.moduls.Users;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ChartsService {

    private final ChartsRepository chartsRepository;
    private final AccountRepository accountRepository;

    public ChartsService(ChartsRepository chartsRepository,AccountRepository accountRepository) {
        this.chartsRepository = chartsRepository;
        this.accountRepository = accountRepository;
    }

    @Transactional
    public Charts CreateChart(Charts newChart, Integer accountId, Users user) {

        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (!account.getUser().getUserId().equals(user.getUserId())) {
            throw new RuntimeException("Unauthorized: This account does not belong to you.");
        }

        
        newChart.setAccount(account);
        return chartsRepository.save(newChart);

    }

    public List<Charts> AllCharts() {
        return chartsRepository.findAll();
    }

    public List<ChartsDTO> AllAccountCharts(Integer accountId, Users user) {

        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (!account.getUser().getUserId().equals(user.getUserId())) {
            throw new RuntimeException("Unauthorized: This account does not belong to you.");
        }

        return chartsRepository.findAllChartsByAccount(account)
                .stream()
                .map(chart -> ChartsDTO.builder()
                        .chartId(chart.getChartId())
                        .tname(chart.getTName())
                        .description(chart.getDescription())
                        .amount(chart.getAmount())
                        .accountId(chart.getAccount().getAccountId())
                        .build())
                .toList();

    }

    public Charts updateChart(Charts newChart,Integer id) {
        newChart.setChartId(id);
        return chartsRepository.save(newChart);
    }

    public void deleteChart(Integer id) {
        chartsRepository.deleteById(id);
    }


}
