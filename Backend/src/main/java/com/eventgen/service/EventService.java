package com.eventgen.service;



import org.springframework.data.domain.Page;
import org.springframework.web.multipart.MultipartFile;

import com.eventgen.dto.EventDto;
import com.eventgen.exception.EventNotFoundException;
import com.eventgen.res.EventResponse;

public interface EventService {

	EventResponse addEvent(EventDto eventDto, MultipartFile file);
	
	void updateEvent(EventDto eventDto, MultipartFile file, Long eventId) throws EventNotFoundException;
	
	void deleteEvent(Long eventId) throws EventNotFoundException;
	
	EventDto getEvent(Long eventId) throws EventNotFoundException;
	
	Page<EventDto> getAllEvents(int from, int pageSize);

	Page<EventDto> findAllEvents(Integer from, Integer pageSize);

	EventDto getEventDetails(Long eventId);
}
