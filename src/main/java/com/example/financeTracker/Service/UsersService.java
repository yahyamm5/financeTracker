package com.example.financeTracker.Service;

import com.example.financeTracker.Repositors.UsersRepository;
import com.example.financeTracker.moduls.Users;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsersService {


    @Autowired
    private final UsersRepository usersRepository;
    private final PasswordEncoder passwordEncoder;

    public UsersService(UsersRepository usersRepository, PasswordEncoder passwordEncoder) {
        this.usersRepository = usersRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public Users CreateUser(Users newUser) {
        newUser.setPassword(passwordEncoder.encode(newUser.getPassword()));
        return usersRepository.save(newUser);
    }

    public List<Users> findAllUsers() {
        return usersRepository.findAll();
    }

    public Users updateUser(Users newUser, Integer id) {
        newUser.setUserId(id);
        return usersRepository.save(newUser);
    }

}
