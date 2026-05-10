package com.example.financeTracker.Controllers;

import com.example.financeTracker.DTO.ChartsDTO;
import com.example.financeTracker.Service.AccountService;
import com.example.financeTracker.Service.ChartsService;
import com.example.financeTracker.moduls.Account;
import com.example.financeTracker.moduls.Charts;
import com.example.financeTracker.moduls.Users;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v12/Charts")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class ChartsController {

    private final ChartsService chartsService;

    public ChartsController(ChartsService chartsService) {
        this.chartsService = chartsService;
    }

    @PostMapping("/add/{accountId}")
    public ResponseEntity<Charts> CreateNewCharts(@RequestBody Charts newChart,@PathVariable Integer accountId, Authentication authentication) {

        Users currentUser = (Users) authentication.getPrincipal();

        Charts createdChart = chartsService.CreateChart(newChart,accountId,currentUser);

        return new ResponseEntity<Charts>(createdChart, HttpStatus.CREATED);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Charts>> AllCharts() {
        return new ResponseEntity<List<Charts>>(chartsService.AllCharts(), HttpStatus.FOUND);
    }

    @GetMapping("/account-charts/{accountId}")
    public ResponseEntity<List<ChartsDTO>> AllAccountCharts(@PathVariable Integer accountId, Authentication authentication) {

        Users currentUser = (Users) authentication.getPrincipal();

        List<ChartsDTO> AllChartsByAccount = chartsService.AllAccountCharts(accountId,currentUser);

        return new ResponseEntity<>(AllChartsByAccount, HttpStatus.OK);
    }

    @PutMapping("/update/{chart_id}")
    public ResponseEntity<Charts> UpdateChart(@RequestBody Charts chart,@PathVariable("chart_id") Integer id) {
        return new ResponseEntity<Charts>(chartsService.updateChart(chart,id), HttpStatus.CREATED);
    }

    @ResponseStatus(HttpStatus.OK)
    @DeleteMapping("/delete/{chart_id}")
    public void deleteChart(@PathVariable("chart_id") Integer id) {
        chartsService.deleteChart(id);
    }

}
