package com.example.financeTracker.auth;

import com.example.financeTracker.Repositors.UsersRepository;
import com.example.financeTracker.moduls.Users;
import com.example.financeTracker.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final UsersRepository usersRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthenticationResponse register(Users request) {
        request.setPassword(passwordEncoder.encode(request.getPassword()));
        usersRepository.save(request);

        var jwtToken = jwtService.generateToken(request);
        return new AuthenticationResponse(jwtToken, request.getUserId());
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        var user = usersRepository.findByEmail(request.getEmail()).orElseThrow();
        var user_id = user.getUserId();
        var jwtToken = jwtService.generateToken(user);
        return new AuthenticationResponse(jwtToken,user_id);
    }

    public AuthenticationResponse refreshToken(String token) {

        String userEmail = jwtService.extractUsername(token);
        var user = usersRepository.findByEmail(userEmail).orElseThrow();

        if (jwtService.isTokenValid(token, user)) {
            var newToken = jwtService.generateToken(user);
            return new AuthenticationResponse(newToken, user.getUserId());
        }
        throw new RuntimeException("Invalid Refresh Token");
    }



}
