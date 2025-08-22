package com.eventgen.service;

import com.eventgen.dto.UserDetailsDto;
import com.eventgen.res.Response;

public interface UserDetailsService {
	
	

	Response addUserDetails(UserDetailsDto userDetails);
	
	Response updateDetails(UserDetailsDto userDetails, Long userDetailsId);
	
	UserDetailsDto getUserDetailsDto(Long userDetailsId);
	
	UserDetailsDto getUserDetailsByEmail(String email);

}
