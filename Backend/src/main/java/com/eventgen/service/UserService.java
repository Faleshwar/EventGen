package com.eventgen.service;

import com.eventgen.req.LoginRequest;
import com.eventgen.req.RegisterRequest;
import com.eventgen.res.AuthResponse;

public interface UserService {

	
	AuthResponse register(RegisterRequest request);
	
	AuthResponse login(LoginRequest request);
}
