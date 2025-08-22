package com.eventgen.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.eventgen.entity.Event;
import java.util.Optional;





public interface EventRepository extends JpaRepository<Event, Long>{
	
	@Query("SELECT e FROM Event e WHERE e.organizer.id=:id")
	Page<Event> findByOrganizerId(@Param("id") Long id, Pageable pageable);
	
	@Query("SELECT e FROM Event e WHERE e.id=:eventId AND e.organizer.id=:oid")
	Optional<Event> findByOrganizerAndEvent(@Param("oid") Long organizerId, @Param("eventId") Long eventId);

}
