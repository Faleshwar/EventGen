package com.eventgen.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.eventgen.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long>{


	@Query("SELECT b FROM Booking b JOIN b.bookedUsers u WHERE b.id=:bookingId AND u.id=:userId")
	Optional<Booking> findByBookingIdAndUserId(Long bookingId, Long userId);
	
	@Query("SELECT b FROM Booking b JOIN b.bookedUsers u WHERE u.id=:userId")
	Page<Booking> findAllBookings(Pageable pageable, @Param("userId") Long userId);
}
