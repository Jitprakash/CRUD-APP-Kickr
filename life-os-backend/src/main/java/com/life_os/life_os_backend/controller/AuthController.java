package com.life_os.life_os_backend.controller;

import com.life_os.life_os_backend.dto.LoginRequest;
import com.life_os.life_os_backend.dto.RegisterRequest;
import com.life_os.life_os_backend.dto.RegisterResponse;
import com.life_os.life_os_backend.entity.User;
import com.life_os.life_os_backend.repository.UserRepository;
import com.life_os.life_os_backend.security.JwtUtil;
import com.life_os.life_os_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Autowired
    public AuthController(UserService userService,
                          PasswordEncoder passwordEncoder,
                          UserRepository userRepository,
                          AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    // User registration
    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> registerUser(@RequestBody RegisterRequest registerUserRequest) {

        Optional<User> existingUser = userRepository.findByEmail(registerUserRequest.getEmail());
        if (existingUser.isPresent()) {
            throw new RuntimeException("User with this email already exists");
        }

        User newUser = User.builder()
                .name(registerUserRequest.getName())
                .email(registerUserRequest.getEmail())
                .password(passwordEncoder.encode(registerUserRequest.getPassword()))
                .build();

        User savedUser = userRepository.save(newUser);

        RegisterResponse res = RegisterResponse.builder()
                .message("User Successfully Registered")
                .userId(savedUser.getId())
                .name(savedUser.getName())
                .token("")
                .build();

        return ResponseEntity.ok(res);
    }

    @PostMapping("/login")
    public ResponseEntity<RegisterResponse> loginUser(@RequestBody LoginRequest loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
        );


        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));


        String token = jwtUtil.generateToken(user.getId());

        RegisterResponse res = RegisterResponse.builder()
                .message("Successfully logged in")
                .userId(user.getId())
                .name(user.getName())
                .token(token)
                .build();

        return ResponseEntity.ok(res);
    }
}
