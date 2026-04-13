package com.example.financeTracker.Controllers;

import com.example.financeTracker.Service.AccountService;
import com.example.financeTracker.moduls.Account;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v12/Accounts")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping("/add")
    public ResponseEntity<Account> CreateNewAccount(@RequestBody Account newAccount) {
        return new ResponseEntity<Account>(accountService.CreateAccount(newAccount), HttpStatus.CREATED);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Account>> AllAccounts() {
        return new ResponseEntity<List<Account>>(accountService.AllAccounts(), HttpStatus.FOUND);
    }

    @PutMapping("/update/{account_id}")
    public ResponseEntity<Account> UpdateAccount(@RequestBody Account account,@PathVariable("account_id") Integer id) {
        return new ResponseEntity<Account>(accountService.updateAccount(account,id), HttpStatus.CREATED);
    }

    @GetMapping("/byUser/{user_id}")
    public ResponseEntity<List<Account>> findAccountByUser(@PathVariable("user_id") Integer userId) {
        List<Account> accounts = accountService.findAllAccountsByUser(userId);

        return new ResponseEntity<>(accounts, HttpStatus.OK);
    }

}
