package com.eventgen.controller;



import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.eventgen.dto.EventDto;
import com.eventgen.res.EventResponse;
import com.eventgen.service.EventService;

@RestController
@RequestMapping("/organizer")
public class EventController {
	
	private final EventService eventService;
	
	

	public EventController(EventService eventService) {
		this.eventService = eventService;
	}

	// add event
	@PostMapping(path = "/event", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<EventResponse> addEvent(@RequestPart("event") EventDto eventDto, @RequestPart("file") MultipartFile file){
		EventResponse res = eventService.addEvent(eventDto, file);
		return new ResponseEntity<EventResponse>(res, HttpStatus.CREATED);
	}
	
	// update event
	@PutMapping(path = "/event/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<EventResponse> update(@RequestPart("updatedEvent") EventDto eventDto, @RequestPart("file") MultipartFile file, @PathVariable Long id){
		eventService.updateEvent(eventDto, file, id);
		EventResponse response = new EventResponse();
		response.setMessage("Event updated successfully");
		response.setStatus("Success");
		return new ResponseEntity<EventResponse>(response, HttpStatus.OK);
	}
	
	// delete event
	@DeleteMapping("/event/{id}")
	public ResponseEntity<EventResponse> delete(@PathVariable Long id){
		eventService.deleteEvent(id);
		EventResponse response = new EventResponse();
		response.setMessage("Event deleted successfully");
		response.setStatus("success");
		return new ResponseEntity<EventResponse>(response, HttpStatus.OK);
	}
	
	// get all events
	@GetMapping("/event")
	public ResponseEntity<Page<EventDto>> getAllEvents(@RequestParam int currentPage, @RequestParam int pageSize){
		Page<EventDto> eventDtos = eventService.getAllEvents(currentPage, pageSize);
		return ResponseEntity.ok(eventDtos);
	}
	
	// get an event details
	@GetMapping("/event/{id}")
	public ResponseEntity<EventDto> getEvent(@PathVariable Long id){
		EventDto eventDto = eventService.getEvent(id);
		return ResponseEntity.ok(eventDto);
	}
}
