package com.eventgen.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.hibernate.annotations.CreationTimestamp;

import com.eventgen.constant.BookingStatus;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "bookings")
public class Booking {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;
	
	@Column(name = "num_tickets")
	private int tickets;
	
	@CreationTimestamp
	private LocalDateTime bookingTime;
	
	@Enumerated(EnumType.STRING)
	private BookingStatus status;
	
	@ManyToMany(fetch = FetchType.LAZY, cascade = {CascadeType.MERGE, CascadeType.DETACH, CascadeType.PERSIST, CascadeType.REFRESH})
	@JoinTable(name = "booked_user" ,joinColumns = @JoinColumn(name="booking_id"), inverseJoinColumns = @JoinColumn(name="user_id"))
	private List<User> bookedUsers;
	
	@ManyToOne
	private Event event;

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

	public List<User> getBookedUsers() {
		return bookedUsers;
	}

	public void setBookedUsers(List<User> bookedUsers) {
		this.bookedUsers = bookedUsers;
	}

	public Booking( int tickets, LocalDateTime bookingTime, BookingStatus status, List<User> bookedUsers) {
		this.tickets = tickets;
		this.bookingTime = bookingTime;
		this.status = status;
		this.bookedUsers = bookedUsers;
	}

	public Booking() {
		if(bookedUsers == null)bookedUsers = new ArrayList<>();
	}

	public Event getEvent() {
		return event;
	}

	public void setEvent(Event event) {
		this.event = event;
	}
	
	
	
	
}
