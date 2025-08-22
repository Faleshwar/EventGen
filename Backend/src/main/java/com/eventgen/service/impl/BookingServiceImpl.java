package com.eventgen.service.impl;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.eventgen.constant.BookingStatus;
import com.eventgen.dto.BookingDto;
import com.eventgen.dto.EventDto;
import com.eventgen.dto.UserDto;
import com.eventgen.entity.Booking;
import com.eventgen.entity.Event;
import com.eventgen.entity.User;
import com.eventgen.exception.BookingException;
import com.eventgen.exception.EventCompletedException;
import com.eventgen.exception.EventNotFoundException;
import com.eventgen.exception.UserNotFoundException;
import com.eventgen.repository.BookingRepository;
import com.eventgen.repository.EventRepository;
import com.eventgen.repository.UserRepository;
import com.eventgen.res.BookingResponse;
import com.eventgen.service.BookingService;

@Service
public class BookingServiceImpl implements BookingService{
	
	private final BookingRepository bookingRepository;
	private final EventRepository eventRepository;
	private final UserRepository userRepository;
	
	

	public BookingServiceImpl(BookingRepository bookingRepository, UserRepository userRepository, EventRepository eventRepository) {
		this.userRepository = userRepository;
		this.eventRepository = eventRepository;
		this.bookingRepository = bookingRepository;
		
	}

	
	public User getCurrentUser() {
		return userRepository.findByEmail(SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow(()->new UserNotFoundException("User not found"));
	}
	


	@Override
	public BookingResponse bookEvent(Long eventId, BookingDto bookingDto) {
		Event event = eventRepository.findById(eventId).orElseThrow(()->new EventNotFoundException("Event not found with id "+eventId));
		
		boolean isEventInFuture= isEventInFutore(event.getDate(), event.getTime());
		boolean isSeatAvailable = isValidated(event.getAvailableSeat(), bookingDto.getTickets());
		boolean isAlreadyBooked = isAlreadyBooked(event);
		if(!isEventInFuture) {
			throw new BookingException("Event is already completed.");
		}
		if(!isSeatAvailable) {
			throw new BookingException("Event is full.");
		}
		if(isAlreadyBooked) {
			throw new BookingException("You have already booked this event");
		}
		
		Booking booking = new Booking();
		booking.setTickets(bookingDto.getTickets());
		event.setAvailableSeat(event.getAvailableSeat()-bookingDto.getTickets());
		booking.setStatus(BookingStatus.PENDING);
		
		
		booking.setEvent(event);
		event.getBookings().add(booking);
		List<User> bookedUsers = booking.getBookedUsers();
		bookedUsers.add(getCurrentUser());
		BookingResponse response = new BookingResponse();
		response.setMessage("Event booked successfully");
		response.setStatus("success");
		bookingRepository.save(booking);
		return response;
	}



	private boolean isAlreadyBooked(Event event) {
		List<Booking> bookings= getCurrentUser().getMyBookings();
		for(Booking b: bookings) {
			if(b.getEvent().getId() == event.getId())return true;
		}
		return false;
	}


	private boolean isValidated(int totalSeats, int tickets) {
		return tickets>0 && tickets <= totalSeats;
	}


	private boolean isEventInFutore(LocalDate date, LocalTime time) {
		return LocalDateTime.of(date, time).isAfter(LocalDateTime.now());
	}


	@Override
	public BookingResponse cancelBook(Long bookingId) {
	
		
		Booking booking = bookingRepository.findByBookingIdAndUserId(bookingId, getCurrentUser().getId()).orElseThrow(()->new BookingException("Booking not found with id "+bookingId));
		boolean isBookingConfirmed = isBookingConfirmed(booking.getStatus());
		boolean isEventCompleted = isEventCompleted(booking.getEvent());
		
		
		if(isBookingConfirmed) {
			throw new BookingException("Confirmed Booking cannot be cancel.");
		}
		if(isEventCompleted) {
			throw new EventCompletedException();
		}
		int previousBookedTickets = booking.getTickets();
		Event event = booking.getEvent();
		int currentAvailableTickets = event.getAvailableSeat();
		event.setAvailableSeat(currentAvailableTickets+previousBookedTickets);
		bookingRepository.delete(booking);
		eventRepository.save(event);
		BookingResponse bookingResponse = new BookingResponse();
		bookingResponse.setMessage("Booking cancelled successfully");
		bookingResponse.setStatus("success");
		return bookingResponse;
	}



	private boolean isEventCompleted(Event event) {
		return LocalDateTime.of(event.getDate(), event.getTime()).isBefore(LocalDateTime.now());
	}


	private boolean isBookingConfirmed(BookingStatus status) {
		
		return BookingStatus.CONFIRMED == status;
	}


	@Override
	public BookingDto getBooking(Long bookingId) {
		Booking booking = bookingRepository.findByBookingIdAndUserId(bookingId, getCurrentUser().getId()).orElseThrow(()->new BookingException("Booking not found with id "+bookingId));
		return convertToDto(booking);
	}

	
	public BookingDto convertToDto(Booking booking) {
		Event event = booking.getEvent();
		User organizer = event.getOrganizer();
		UserDto organizerDto = new UserDto(organizer.getId(), organizer.getName(), organizer.getEmail());
		EventDto eventDto = new EventDto(event.getId(), event.getTitle(), event.getDescription(), event.getLocation(), event.getDate().toString(), event.getTime().toString(), event.getAvailableSeat(), event.getPrice(), event.getCreatedAt(), organizerDto);
		eventDto.setImageUrl(event.getImageUrl());
		return new BookingDto(booking.getId(), booking.getTickets(), booking.getBookingTime(), booking.getStatus(), eventDto);
	}


	@Override
	public List<BookingDto> findAllBookings() {
		Pageable pageable = PageRequest.of(0, 10);
		List<Booking> list = bookingRepository.findAllBookings(pageable, getCurrentUser().getId()).toList();
		return list.stream().map(this::convertToDto).collect(Collectors.toList());
	}

	
}
