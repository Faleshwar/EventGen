package com.eventgen.service.impl;

import java.time.LocalDate;
import java.time.LocalTime;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.eventgen.dto.EventDto;
import com.eventgen.dto.UserDto;
import com.eventgen.entity.Event;
import com.eventgen.entity.User;
import com.eventgen.exception.EventNotFoundException;
import com.eventgen.exception.UserNotFoundException;
import com.eventgen.repository.EventRepository;
import com.eventgen.repository.UserRepository;
import com.eventgen.res.EventResponse;
import com.eventgen.service.EventService;

@Service
public class EventServiceImpl implements EventService {

	private final UserRepository userRepository;
	private final EventRepository eventRepository;
	private final CloudinaryService cloudinaryService;

	public UserDto convertToDtoUser(User user) {
		return new UserDto(user.getId(), user.getName(), user.getEmail());
	}

	public EventServiceImpl(UserRepository userRepository, EventRepository eventRepository, CloudinaryService cloudinaryService) {

		this.userRepository = userRepository;
		this.eventRepository = eventRepository;
		this.cloudinaryService = cloudinaryService;
	}

	@Override
	@Transactional
	public EventResponse addEvent(EventDto eventDto, MultipartFile file) {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		Event event = new Event();
		event.setTitle(eventDto.getTitle());
		event.setDescription(eventDto.getDescription());
		event.setDate(LocalDate.parse(eventDto.getDate()));
		event.setTime(LocalTime.parse(eventDto.getTime()));
		event.setTotalSeats(eventDto.getTotalSeats());
		event.setLocation(eventDto.getLocation());
		event.setPrice(eventDto.getPrice());
		User user = userRepository.findByEmail(authentication.getName())
				.orElseThrow(() -> new UserNotFoundException("User not found"));

		// Upload image to cloudinary

		String url = cloudinaryService.uploadImage(file);

		event.setImageUrl(url);
		event.setOrganizer(user);
		eventRepository.save(event);
		EventResponse response = new EventResponse();
		response.setMessage("Event created successfully");
		response.setStatus("success");
		return response;

	}

	

	@Override
	@Transactional
	public void updateEvent(EventDto eventDto, MultipartFile file, Long eventId) throws EventNotFoundException {

		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new UserNotFoundException("User not found with email " + email));
		Event event = eventRepository.findByOrganizerAndEvent(user.getId(), eventId)
				.orElseThrow(() -> new EventNotFoundException("Event not found with id " + eventId));
		event.setTitle(eventDto.getTitle());
		event.setDescription(eventDto.getDescription());
		event.setDate(LocalDate.parse(eventDto.getDate()));
		event.setTime(LocalTime.parse(eventDto.getTime()));
		event.setTotalSeats(eventDto.getTotalSeats());
		event.setLocation(eventDto.getLocation());
		event.setPrice(eventDto.getPrice());

		String img = event.getImageUrl();
		if (img != null) {
			// Delete image
			String publicId = getPublicId(img);
			cloudinaryService.deleteImage(publicId);

		}

		String url = cloudinaryService.uploadImage(file);
		event.setImageUrl(url);
		eventRepository.save(event);
	}

	public String getPublicId(String imageUrl) {
		String[] arr = imageUrl.split("/");
		String fileName = arr[arr.length - 1];
		return fileName.substring(0, fileName.indexOf("."));
	}

	@Override
	@Transactional
	public void deleteEvent(Long eventId) throws EventNotFoundException {

		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new UserNotFoundException("User not found with email " + email));
		Event event = eventRepository.findByOrganizerAndEvent(user.getId(), eventId)
				.orElseThrow(() -> new EventNotFoundException("Event not found with id " + eventId));
		String imageUrl = event.getImageUrl();
		if (imageUrl != null) {

			// Delete image
			String publicId = getPublicId(imageUrl);
			cloudinaryService.deleteImage(publicId);

		}
		eventRepository.delete(event);
	}

	@Override
	public EventDto getEvent(Long eventId) throws EventNotFoundException {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new UserNotFoundException("User not found with email " + email));
		Event event = eventRepository.findByOrganizerAndEvent(user.getId(), eventId)
				.orElseThrow(() -> new EventNotFoundException("Event not found with id " + eventId));
		return convertToDto(event);
	}

	public EventDto convertToDto(Event event) {
		User user = event.getOrganizer();
		EventDto eventDto = new EventDto(event.getId(), event.getTitle(), event.getDescription(), event.getLocation(),
				event.getDate().toString(), event.getTime().toString(), event.getTotalSeats(), event.getPrice(),
				event.getCreatedAt(), new UserDto(user.getId(), user.getName(), user.getEmail()));
		eventDto.setAvailableSeats(event.getAvailableSeat());
		eventDto.setImageUrl(event.getImageUrl());
		return eventDto;
	}

	@Override
	public Page<EventDto> getAllEvents(int currentPage, int pageSize) {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new UserNotFoundException("User not found with email " + email));
		Pageable pageable = PageRequest.of(currentPage, pageSize);
		Page<Event> page = eventRepository.findByOrganizerId(user.getId(), pageable);
		return page.map(this::convertToDto);
	}

	@Override
	public Page<EventDto> findAllEvents(Integer pageNumber, Integer pageSize) {
		Pageable pageable = PageRequest.of(pageNumber, pageSize);
		Page<Event> evPage = eventRepository.findAll(pageable);
		return evPage.map(this::convertToDto);
	}

	@Override
	public EventDto getEventDetails(Long eventId) {
		Event event = eventRepository.findById(eventId)
				.orElseThrow(() -> new EventNotFoundException("Event not found with id " + eventId));
		return convertToDto(event);
	}

}
