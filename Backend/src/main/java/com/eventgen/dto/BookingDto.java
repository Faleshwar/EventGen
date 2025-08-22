package com.eventgen.dto;

import java.time.LocalDateTime;

import com.eventgen.constant.BookingStatus;


public class BookingDto {

	
	private Long id;
	
	
	private int tickets;
	

	private LocalDateTime bookingTime;
	

	private BookingStatus status;
	

	private EventDto event;


	public Long getId() {
		return id;
	}


	public void setId(Long id) {
		this.id = id;
	}


	public int getTickets() {
		return tickets;
	}


	public void setTickets(int tickets) {
		this.tickets = tickets;
	}


	public LocalDateTime getBookingTime() {
		return bookingTime;
	}


	public void setBookingTime(LocalDateTime bookingTime) {
		this.bookingTime = bookingTime;
	}


	public BookingStatus getStatus() {
		return status;
	}


	public void setStatus(BookingStatus status) {
		this.status = status;
	}


	public EventDto getEvent() {
		return event;
	}


	public void setEvent(EventDto event) {
		this.event = event;
	}


	public BookingDto(Long id, int tickets, LocalDateTime bookingTime, BookingStatus status, EventDto event) {
		this.id = id;
		this.tickets = tickets;
		this.bookingTime = bookingTime;
		this.status = status;
		this.event = event;
	}


	public BookingDto() {
		
	}
	
	
	
}
