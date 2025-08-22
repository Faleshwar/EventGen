package com.eventgen.controller;



import org.springframework.data.domain.Page;
import org.springframework.data.web.config.EnableSpringDataWebSupport;
import org.springframework.data.web.config.EnableSpringDataWebSupport.PageSerializationMode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.eventgen.dto.EventDto;
import com.eventgen.dto.UserDetailsDto;
import com.eventgen.res.Response;
import com.eventgen.service.EventService;
import com.eventgen.service.UserDetailsService;

@RestController
@RequestMapping("/user")
@EnableSpringDataWebSupport(pageSerializationMode = PageSerializationMode.VIA_DTO)
public class UserController {
	
	private final EventService eventService;
	private final UserDetailsService userDetailsService;

	public UserController(EventService eventService, UserDetailsService userDetailsService) {
		this.eventService = eventService;
		this.userDetailsService = userDetailsService;
		
	}
	

	// Get the Event List
	
	@GetMapping("/event")
	public ResponseEntity<Page<EventDto>> getAllEvents(@RequestParam Integer currentPage, @RequestParam Integer pageSize){
		Page<EventDto> page = eventService.findAllEvents(currentPage, pageSize);
		return ResponseEntity.ok(page);
	}
	
	// Get an Event details
	@GetMapping("/event/{eventId}")
	public ResponseEntity<EventDto> getEvent(@PathVariable Long eventId){
		return ResponseEntity.ok(eventService.getEventDetails(eventId));
	}
	
	
	// User details endpoints
	@GetMapping("/details")
	public ResponseEntity<UserDetailsDto> getUserDetailsByEmail(@RequestParam String email){
		return ResponseEntity.ok(userDetailsService.getUserDetailsByEmail(email));
	}
	
	@GetMapping("/details/{id}")
	public ResponseEntity<UserDetailsDto> getUserDetailsById(@PathVariable Long id){
		return ResponseEntity.ok(userDetailsService.getUserDetailsDto(id));
	}
	
	@PutMapping("/details/{id}")
	public ResponseEntity<Response> updateUserDetails(@RequestBody UserDetailsDto userDetailsDto, @PathVariable("id") Long userDetailsId){
		return ResponseEntity.ok(userDetailsService.updateDetails(userDetailsDto, userDetailsId));
	}
	
	@PostMapping("/details")
	public ResponseEntity<Response> addUserDetails(@RequestBody UserDetailsDto userDetailsDto){
		return ResponseEntity.ok(userDetailsService.addUserDetails(userDetailsDto));
	}
}
