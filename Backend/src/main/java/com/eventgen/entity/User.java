package com.eventgen.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import org.hibernate.annotations.CreationTimestamp;

import com.eventgen.constant.Role;
import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	private String name;
	
	private String email;
	
	@JsonIgnore
	private String password;
	
	@JsonIgnore
	@Enumerated(EnumType.STRING)
	private Role role;
	
	@CreationTimestamp
	private LocalDateTime createdAt;
	
	// This is only for an organizer
	@JsonIgnore
	@OneToMany(mappedBy = "organizer", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<Event> myEventsList;
	
	@JsonIgnore
	@ManyToMany(mappedBy = "bookedUsers", fetch = FetchType.LAZY)
	private List<Booking> myBookings;
	
	@OneToOne(mappedBy = "user", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
	private UserDetails userDetails;

	public User( String name, String email, String password, Role role, LocalDateTime createdAt) {
		this.name = name;
		this.email = email;
		this.password = password;
		this.role = role;
		this.createdAt = createdAt;
	}

	public User() {
		if(this.myEventsList ==null)
		this.myEventsList = new ArrayList<>();
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public Role getRole() {
		return role;
	}

	public void setRole(Role role) {
		this.role = role;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public List<Event> getMyEventsList() {
		return myEventsList;
	}

	public void setMyEventsList(List<Event> myEventsList) {
		this.myEventsList = myEventsList;
	}

	public List<Booking> getMyBookings() {
		return myBookings;
	}

	public void setMyBookings(List<Booking> myBookings) {
		this.myBookings = myBookings;
	}

	@Override
	public int hashCode() {
		return Objects.hash(createdAt, email, id, myBookings, myEventsList, name, password, role);
	}

	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		User other = (User) obj;
		return Objects.equals(createdAt, other.createdAt) && Objects.equals(email, other.email)
				&& Objects.equals(id, other.id) && Objects.equals(myBookings, other.myBookings)
				&& Objects.equals(myEventsList, other.myEventsList) && Objects.equals(name, other.name)
				&& Objects.equals(password, other.password) && role == other.role;
	}

	public UserDetails getUserDetails() {
		return userDetails;
	}

	public void setUserDetails(UserDetails userDetails) {
		this.userDetails = userDetails;
	}


	
}
