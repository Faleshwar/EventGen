package com.eventgen.service.impl;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.eventgen.dto.UserDetailsDto;
import com.eventgen.entity.User;
import com.eventgen.entity.UserDetails;
import com.eventgen.exception.UserDetailsException;
import com.eventgen.exception.UserNotFoundException;
import com.eventgen.repository.UserDetailsRepository;
import com.eventgen.repository.UserRepository;
import com.eventgen.res.Response;
import com.eventgen.service.UserDetailsService;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    

	
	private final UserDetailsRepository userDetailsRepository;
	private final UserRepository userRepository;

	public UserDetailsServiceImpl(UserDetailsRepository repository, UserRepository userRepository) {
		this.userDetailsRepository = repository;
		this.userRepository = userRepository;
	}
	
	public User getCurrentUser(){
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		return userRepository.findByEmail(email).orElseThrow(()->new UserNotFoundException("User not found"));
	}
	
	public UserDetails convertToEntity(UserDetailsDto userDetails) {
		UserDetails details = new UserDetails(userDetails.getGender().trim(), userDetails.getPhone().trim(), userDetails.getAddress().trim());
		details.setName(userDetails.getName());
		return details;
	}
	
	public UserDetailsDto convertToDto(UserDetails userDetails) {
		UserDetailsDto dto= new UserDetailsDto(userDetails.getId(), userDetails.getGender(), userDetails.getPhone(), userDetails.getAddress());
		dto.setName(userDetails.getName());
		return dto;
	}

	@Override
	public Response addUserDetails(UserDetailsDto userDetails) {
		User user = getCurrentUser();
		// Check user has details if has then throw error
		if(user.getUserDetails() != null) {
			throw new UserDetailsException("You have already created your details");
		}
		UserDetails userd = convertToEntity(userDetails);
		userd.setName(getCurrentUser().getName());
		userd.setUser(user);
		user.setUserDetails(userd);
		userDetailsRepository.save(userd);
		return new Response("User details added successfully", "success");
	}

	@Override
	public Response updateDetails(UserDetailsDto userDetails, Long userDetailsId) {
		UserDetails uDetails = userDetailsRepository.findById(userDetailsId).orElseThrow(()->new UserNotFoundException("User details not found with id "+userDetailsId));
		
		if(userDetails.getAddress() != null) {
			uDetails.setAddress(userDetails.getAddress().trim());
		}
		
		if(userDetails.getPhone() != null) {
			uDetails.setPhone(userDetails.getPhone().trim());
		}
		
		if(userDetails.getGender() != null) {
			uDetails.setGender(userDetails.getGender().trim());
		}
		userDetailsRepository.save(uDetails);
		return new Response("User details updated successfully", "success");
	}

	@Override
	public UserDetailsDto getUserDetailsDto(Long userDetailsId) {
		UserDetails uDetails = userDetailsRepository.findById(userDetailsId).orElseThrow(()->new UserNotFoundException("User details not found with id "+userDetailsId));
		return convertToDto(uDetails);
	}

	@Override
	public UserDetailsDto getUserDetailsByEmail(String email) {
		UserDetails uDetails = userDetailsRepository.findByEmail(email).orElseThrow(()->new UserNotFoundException("User details not found with email "+email));
		return convertToDto(uDetails);
	}
	
	

}
