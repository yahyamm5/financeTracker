package com.example.financeTracker.Controllers;

import com.example.financeTracker.Service.UsersService;
import com.example.financeTracker.moduls.Users;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v12/Users")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class UsersController {

    private final UsersService usersService;

    public UsersController(UsersService usersService) {
        this.usersService = usersService;
    }

    @PostMapping("/add")
    public ResponseEntity<Users> CreateNewUser(@RequestBody Users newUser) {
        return new ResponseEntity<Users>(usersService.CreateUser(newUser), HttpStatus.CREATED);
    }

    @GetMapping("all")
    public ResponseEntity<List<Users>> FindAllUsers() {
        return new ResponseEntity<List<Users>>(usersService.findAllUsers(), HttpStatus.FOUND);
    }

    @PutMapping("/update/{user_id}")
    public ResponseEntity<Users> updateUser(@RequestBody Users user,@PathVariable("user_id") Integer id) {
        return new ResponseEntity<Users>(usersService.updateUser(user,id), HttpStatus.CREATED);
    }

}
