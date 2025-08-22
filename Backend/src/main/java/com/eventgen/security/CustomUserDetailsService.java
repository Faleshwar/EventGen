package com.eventgen.security;
import java.util.Collections;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.eventgen.entity.User;
import com.eventgen.repository.UserRepository;

@Component
public class CustomUserDetailsService implements UserDetailsService{

	private final UserRepository userRepository;
	private final PasswordEncoder encoder;
	
	
	
	public CustomUserDetailsService(UserRepository userRepository, PasswordEncoder encoder) {
	
		this.encoder = encoder;
		this.userRepository = userRepository;
	}



	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		User user = userRepository.findByEmail(username).orElseThrow(()->new UsernameNotFoundException("user not found wih email "+username));
		return new org.springframework.security.core.userdetails.User(username, encoder.encode(user.getPassword()), Collections.singletonList(new SimpleGrantedAuthority(user.getRole().toString())));
	}

}
