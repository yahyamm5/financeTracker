package com.example.financeTracker.Controllers;

import com.example.financeTracker.Service.AccountService;
import com.example.financeTracker.Service.ChartsService;
import com.example.financeTracker.moduls.Account;
import com.example.financeTracker.moduls.Charts;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

    @PostMapping("/add")
    public ResponseEntity<Charts> CreateNewCharts(@RequestBody Charts newChart) {
        return new ResponseEntity<Charts>(chartsService.CreateChart(newChart), HttpStatus.CREATED);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Charts>> AllCharts() {
        return new ResponseEntity<List<Charts>>(chartsService.AllCharts(), HttpStatus.FOUND);
    }

    @PutMapping("/update/{chart_id}")
    public ResponseEntity<Charts> UpdateChart(@RequestBody Charts chart,@PathVariable("chart_id") Integer id) {
        return new ResponseEntity<Charts>(chartsService.updateChart(chart,id), HttpStatus.CREATED);
    }
}
