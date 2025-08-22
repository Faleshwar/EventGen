package com.eventgen.service.impl;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.eventgen.constant.Role;
import com.eventgen.entity.User;
import com.eventgen.exception.InvalidCredientialsException;
import com.eventgen.repository.UserRepository;
import com.eventgen.req.LoginRequest;
import com.eventgen.req.RegisterRequest;
import com.eventgen.res.AuthResponse;
import com.eventgen.security.JwtProvider;
import com.eventgen.service.UserService;

@Service
public class UserServiceImpl implements UserService{
	
	private final UserRepository userRepository;
	
	private final PasswordEncoder encoder;
	private final JwtProvider jwtProvider;
	

	

	public UserServiceImpl(UserRepository userRepository, PasswordEncoder encoder, JwtProvider jwtProvider) {
		
		this.userRepository = userRepository;
		this.encoder = encoder;
		this.jwtProvider = jwtProvider;
	}

	@Override
	public AuthResponse register(RegisterRequest request) {
		User user = new User();
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		user.setPassword(encoder.encode(request.getPassword()));
		user.setRole(Role.ROLE_USER);
		String token = jwtProvider.generateToken(request.getEmail(), user.getRole().toString());
		userRepository.save(user);
		
		return new AuthResponse("Signup completed successfully", "success", token);
	}

	@Override
	public AuthResponse login(LoginRequest request) {
		User user = userRepository.findByEmail(request.getUsername()).orElseThrow(()->new InvalidCredientialsException("Wrong username or password"));
		if(!encoder.matches(request.getPassword(), user.getPassword())) {
			throw new InvalidCredientialsException("Wrong email or password");
		}
		
		String token = jwtProvider.generateToken(request.getUsername(), user.getRole().toString());
		AuthResponse response= new AuthResponse("Login success", "success", token);
		return response;
	}

}
