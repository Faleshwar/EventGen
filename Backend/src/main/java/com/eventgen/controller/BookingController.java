package com.eventgen.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventgen.dto.BookingDto;
import com.eventgen.res.BookingResponse;
import com.eventgen.service.BookingService;

@RestController
@RequestMapping("/user")
public class BookingController {
	
	private final BookingService bookingService;
	

	
	public BookingController(BookingService bookingService) {
		
		this.bookingService = bookingService;
	}

	// book an event

	@PostMapping("/booking/{eventId}")
	public ResponseEntity<BookingResponse> bookEvent(@RequestBody BookingDto bookingDto, @PathVariable Long eventId){
		
		BookingResponse response = bookingService.bookEvent(eventId, bookingDto);
		return ResponseEntity.ok(response);
	}
	
	// get a booking details
	@GetMapping("/booking/{bookingId}")
	public ResponseEntity<BookingDto> getBooking(@PathVariable Long bookingId){
		BookingDto bookingDto = bookingService.getBooking(bookingId);
		return ResponseEntity.ok(bookingDto);
	}
	
	// cancel a booking
	@DeleteMapping("/booking/{bookingId}")
	public ResponseEntity<BookingResponse> cancelBooking(@PathVariable Long bookingId){
		BookingResponse response = bookingService.cancelBook(bookingId);
		return ResponseEntity.ok(response);
	}
	
	// get all bookings
	@GetMapping("/booking")
	public ResponseEntity<List<BookingDto>> getAllBookings(){
		List<BookingDto> bookings = bookingService.findAllBookings();
		return ResponseEntity.ok(bookings);
	}
}
