package com.example.financeTracker.Service;

import com.example.financeTracker.Repositors.AccountRepository;
import com.example.financeTracker.Repositors.UsersRepository;
import com.example.financeTracker.moduls.Account;
import com.example.financeTracker.moduls.Users;
import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AccountService {


    private AccountRepository accountRepository;
    private UsersRepository usersRepository;

    @Autowired
    public AccountService(AccountRepository accountRepository, UsersRepository usersRepository) {
        this.accountRepository = accountRepository;
        this.usersRepository = usersRepository;
    }

    @Transactional
    public Account CreateAccount(Account newAccount) {
        return accountRepository.save(newAccount);
    }

    public List<Account> AllAccounts() {
        return accountRepository.findAll();
    }

    public Account updateAccount(Account newAccount,Integer id) {
        newAccount.setAccountId(id);
        return accountRepository.save(newAccount);
    }

    public List<Account> findAllAccountsByUser(Integer userId) {
        Users user = usersRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        return accountRepository.findAccountByUser(user);
    }

    public void deleteAccount(Integer id) {
        accountRepository.deleteById(id);
    }

    public List<Account> findAccountsByAuthenticatedUser(Users user) {
        return accountRepository.findAccountByUser(user);
    }

    public Optional<Account> findAccountById(Integer id) {
        return accountRepository.findById(id);
    }

}
