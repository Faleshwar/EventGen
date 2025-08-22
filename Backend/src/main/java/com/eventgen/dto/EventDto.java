package com.eventgen.dto;

import java.time.LocalDateTime;

public class EventDto {

	private long id;
	
	private String title;
	
	private String description;
	
	private String location;
	
	private String date;
	
	private String time;
	
	private int totalSeats;
	
	private Double price;
	
	private LocalDateTime createdAt;
	
	private String imageUrl;
	
	private UserDto organizer;
	
	private int availableSeats;

	public EventDto(long id, String title, String description, String location, String date, String time,
			int totalSeats, Double price, LocalDateTime createdAt, UserDto organizer) {
		this.id = id;
		this.title = title;
		this.description = description;
		this.location = location;
		this.date = date;
		this.time = time;
		this.totalSeats = totalSeats;
		this.price = price;
		this.createdAt = createdAt;
		this.organizer = organizer;
	}

	public EventDto() {
		
	}

	public long getId() {
		return id;
	}

	public void setId(long id) {
		this.id = id;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public String getDate() {
		return date;
	}

	public void setDate(String date) {
		this.date = date;
	}

	public String getTime() {
		return time;
	}

	public void setTime(String time) {
		this.time = time;
	}

	public int getTotalSeats() {
		return totalSeats;
	}

	public void setTotalSeats(int totalSeats) {
		this.totalSeats = totalSeats;
	}

	public Double getPrice() {
		return price;
	}

	public void setPrice(Double price) {
		this.price = price;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public UserDto getOrganizer() {
		return organizer;
	}

	public void setOrganizer(UserDto organizer) {
		this.organizer = organizer;
	}

	public int getAvailableSeats() {
		return availableSeats;
	}

	public void setAvailableSeats(int availableSeats) {
		this.availableSeats = availableSeats;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
	
	
}
