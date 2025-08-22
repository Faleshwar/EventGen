package com.eventgen.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventgen.req.LoginRequest;
import com.eventgen.req.RegisterRequest;
import com.eventgen.res.AuthResponse;
import com.eventgen.service.UserService;

@RestController
@RequestMapping("/auth")
public class AuthController {

	private final UserService userService;
	
	public AuthController(UserService service) {
		this.userService = service;
	}
	
	
	@PostMapping("/register")
	public ResponseEntity<AuthResponse> signup(@RequestBody RegisterRequest request){
		AuthResponse response = userService.register(request);
		return new ResponseEntity<AuthResponse>(response, HttpStatus.CREATED);
	}
	
	@PostMapping("/login")
	public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request){
		AuthResponse response = userService.login(request);
		return ResponseEntity.ok(response);
	}

}
