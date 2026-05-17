package com.example.financeTracker.Controllers;

import com.example.financeTracker.Repositors.UsersRepository;
import com.example.financeTracker.Service.AccountService;
import com.example.financeTracker.moduls.Account;
import com.example.financeTracker.moduls.Users;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v12/Accounts")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AccountController {

    private final AccountService accountService;
    private final UsersRepository usersRepository;

    public AccountController(AccountService accountService, UsersRepository usersRepository) {
        this.accountService = accountService;
        this.usersRepository = usersRepository;
    }

    @PostMapping("/add")
    public ResponseEntity<Account> CreateNewAccount(@RequestBody Account newAccount, Authentication authentication) {

        String userEmail =  authentication.getName();

        Users currentUser = usersRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found in database"));

        newAccount.setUser(currentUser);

        Account savedAccount = accountService.CreateAccount(newAccount);
        return new ResponseEntity<Account>(savedAccount, HttpStatus.CREATED);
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

    @ResponseStatus(HttpStatus.OK)
    @DeleteMapping("/delete/{account_id}")
    public void deleteById(@PathVariable("account_id") Integer accountId) {
        accountService.deleteAccount(accountId);
    }

    @GetMapping("/my-accounts")
    public ResponseEntity<List<Account>> getMyAccounts(Authentication authentication) {

        String userEmail = authentication.getName();

        Users currentUser = usersRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Account> accounts = accountService.findAccountsByAuthenticatedUser(currentUser);

        return new ResponseEntity<>(accounts, HttpStatus.OK);
    }

    @GetMapping("/AccountById/{account_id}")
    public ResponseEntity<Optional<Account>> findById(@PathVariable Integer account_id) {
        return new ResponseEntity<>(accountService.findAccountById(account_id), HttpStatus.OK);
    }

}
