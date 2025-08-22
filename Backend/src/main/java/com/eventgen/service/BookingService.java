package com.eventgen.service;

import java.util.List;
import com.eventgen.dto.BookingDto;
import com.eventgen.res.BookingResponse;

public interface BookingService {

	BookingResponse bookEvent( Long eventId, BookingDto bookingDto);
	
	BookingResponse cancelBook( Long eventId);
	
	BookingDto getBooking(Long bookingId);
	
	List<BookingDto> findAllBookings();
}
